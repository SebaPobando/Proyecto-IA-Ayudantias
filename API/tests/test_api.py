"""Ejecuta la misma tabla que usa el cliente de red, con FastAPI TestClient."""

import pytest
from fastapi.testclient import TestClient

from API.casos import CASOS, ejecutar_caso
from API.servicio import logica
from API.servicio.main import app


@pytest.fixture(scope="module")
def cliente(tmp_path_factory):
    # El contexto arranca la API una vez con su propio índice y logs de prueba.
    with pytest.MonkeyPatch.context() as cambios:
        cambios.setattr(logica, "CARPETA_LOCAL", tmp_path_factory.mktemp("api_tienda"))
        with TestClient(app, raise_server_exceptions=False) as cliente:
            yield cliente


@pytest.mark.parametrize("caso", CASOS, ids=[caso["id"] for caso in CASOS])
def test_caso(caso, cliente):
    ok, estado, cuerpo = ejecutar_caso(cliente, caso)
    assert ok, (
        f"{caso['id']}: esperado {caso['estado']} con {caso['contiene']!r}; "
        f"obtenido {estado}: {cuerpo[:180]}"
    )


def test_error_interno_es_generico(cliente, monkeypatch):
    """Una falla de la lógica produce 500 con un mensaje apto para el cliente."""
    def fallar(_pregunta):
        raise RuntimeError("Detalle interno de prueba")

    monkeypatch.setattr(app.state.tienda, "responder", fallar)
    respuesta = cliente.post("/consultas", json={"pregunta": "Precio del teclado T01"})
    assert respuesta.status_code == 500
    assert respuesta.json() == {
        "codigo": "error_interno",
        "mensaje": "Ocurrió un error inesperado.",
    }
