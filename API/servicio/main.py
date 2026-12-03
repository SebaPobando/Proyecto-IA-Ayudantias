"""Conecta el contrato HTTP de FastAPI con la lógica del proyecto."""

from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import FastAPI, HTTPException, Path, Request

from . import logica
from .errores import registrar
from .esquemas import Consulta, ErrorRespuesta, Producto, Respuesta


@asynccontextmanager
async def cargar_tienda(app: FastAPI):
    """Prepara el índice al arrancar y lo comparte entre peticiones."""
    app.state.tienda = logica.Tienda()
    yield


app = FastAPI(title="Asistente de tienda ProyectoIA", version="1.0.0", lifespan=cargar_tienda)
registrar(app)

ENTRADA_INVALIDA = {"model": ErrorRespuesta, "description": "Entrada inválida."}
NO_ENCONTRADO = {"model": ErrorRespuesta, "description": "El producto no existe."}
ERROR_INTERNO = {"model": ErrorRespuesta, "description": "Error interno."}


@app.get("/salud", summary="Comprobar el estado del servicio")
def salud() -> dict[str, str]:
    return {"estado": "ok"}


@app.post(
    "/consultas",
    response_model=Respuesta,
    summary="Consultar precios, existencias y reglas de despacho",
    responses={422: ENTRADA_INVALIDA, 500: ERROR_INTERNO},
)
def consultar(consulta: Consulta, request: Request) -> Respuesta:
    """FastAPI valida el cuerpo antes de entregar la pregunta al flujo RAG."""
    return request.app.state.tienda.responder(consulta.pregunta)

@app.get(
    "/productos",
    response_model=list[Producto],
    summary="Listar el catálogo de la tienda",
    responses={500: ERROR_INTERNO},
)
def listar_productos(request: Request) -> list[Producto]:
    """Entrega todas las fichas para que el frontend arme la vitrina."""
    return request.app.state.tienda.listar_productos()

@app.get(
    "/productos/{codigo}",
    response_model=Producto,
    summary="Consultar la ficha de un producto del catálogo",
    responses={404: NO_ENCONTRADO, 422: ENTRADA_INVALIDA, 500: ERROR_INTERNO},
)
def consultar_producto(
    codigo: Annotated[
        str,
        Path(
            pattern=r"^[A-Z][0-9]{2}$",
            description="Código con una letra mayúscula y dos dígitos.",
            examples=["T01"],
        ),
    ],
    request: Request,
) -> Producto:
    """Un código bien formado puede corresponder a un producto inexistente."""
    producto = request.app.state.tienda.buscar_producto(codigo)
    if producto is None:
        raise HTTPException(status_code=404, detail=f"No existe el producto {codigo}.")
    return producto
