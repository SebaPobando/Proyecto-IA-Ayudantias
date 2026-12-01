"""Comprueba la cobertura y guarda el resultado real de las peticiones."""

import json
import sys
from datetime import date
from pathlib import Path

import httpx2

from .casos import CASOS, ejecutar_caso
from .cliente_externo import BASE_URL

RUTA = Path(__file__).resolve().parent / "docs" / "registro_pruebas.md"


def verificar_cobertura(casos):
    validos = [caso for caso in casos if caso["id"].startswith("V-")]
    invalidos = [caso for caso in casos if caso["id"].startswith("I-")]
    errores = []
    if len(validos) < 3:
        errores.append(f"Hay {len(validos)} casos válidos y se piden al menos 3.")
    if len(invalidos) < 5:
        errores.append(f"Hay {len(invalidos)} casos inválidos y se piden al menos 5.")
    for estado in sorted({404, 405, 422} - {caso["estado"] for caso in invalidos}):
        errores.append(f"Ningún caso inválido espera el estado {estado}.")
    return errores


def describir(caso):
    cuerpo = caso.get("contenido")
    if "json" in caso:
        cuerpo = json.dumps(caso["json"], ensure_ascii=False)
    peticion = f"{caso['metodo']} {caso['ruta']}"
    if cuerpo is not None:
        resumen = cuerpo if len(cuerpo) <= 90 else cuerpo[:87] + "..."
        peticion += f" {resumen}"
    return peticion


def registrar(base_url: str) -> tuple[int, int]:
    filas = []
    cumplidos = 0
    with httpx2.Client(base_url=base_url, timeout=10) as cliente:
        for caso in CASOS:
            ok, estado, _ = ejecutar_caso(cliente, caso)
            cumplidos += int(ok)
            filas.append(
                (
                    caso["id"], caso["descripcion"], describir(caso),
                    caso["estado"], estado, "PASA" if ok else "FALLA",
                )
            )

    lineas = [
        "# Registro de pruebas de la API",
        "",
        f"- Fecha: {date.today().isoformat()}",
        f"- Servicio probado: {base_url} (cliente HTTP: httpx2)",
        f"- Resultado: {cumplidos} de {len(filas)} casos cumplidos",
        "",
        "| Caso | Descripción | Petición | Esperado | Obtenido | Resultado |",
        "|---|---|---|---:|---:|---|",
    ]
    for fila in filas:
        celdas = [str(celda).replace("|", r"\|").replace("\n", " ") for celda in fila]
        lineas.append("| " + " | ".join(celdas) + " |")

    RUTA.parent.mkdir(parents=True, exist_ok=True)
    RUTA.write_text("\n".join(lineas) + "\n", encoding="utf-8")
    return cumplidos, len(filas)


if __name__ == "__main__":
    base = sys.argv[1] if len(sys.argv) > 1 else BASE_URL
    errores = verificar_cobertura(CASOS)
    if errores:
        for error in errores:
            print(f"ERROR: {error}")
        sys.exit(1)
    try:
        cumplidos, total = registrar(base)
    except httpx2.RequestError as exc:
        sys.exit(f"No se completó la conexión a {base} ({type(exc).__name__}).")
    print(f"Registro escrito en API/docs/registro_pruebas.md: {cumplidos} de {total} casos")
    sys.exit(0 if cumplidos == total else 1)
