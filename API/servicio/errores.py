"""Convierte validaciones y excepciones al formato JSON común del servicio."""

import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

logger = logging.getLogger(__name__)

CODIGOS = {
    404: "no_encontrado",
    405: "metodo_no_permitido",
}


async def entrada_invalida(_request: Request, exc: RequestValidationError):
    # El cliente ve el campo y la regla que falló sin recibir su valor de entrada.
    campos = []
    for error in exc.errors():
        partes = [parte for parte in error["loc"][1:] if isinstance(parte, str)]
        campos.append(
            {"campo": ".".join(partes) or "cuerpo", "problema": error["msg"]}
        )
    return JSONResponse(
        status_code=422,
        content={
            "codigo": "entrada_invalida",
            "mensaje": "La petición no cumple el formato esperado.",
            "campos": campos,
        },
    )


async def error_http(_request: Request, exc: StarletteHTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        headers=exc.headers,
        content={
            "codigo": CODIGOS.get(exc.status_code, f"http_{exc.status_code}"),
            "mensaje": str(exc.detail),
        },
    )


async def error_interno(request: Request, exc: Exception):
    # Se registra el tipo de falla y la operación sin exponer la excepción al cliente.
    logger.error(
        "Error interno en %s %s (%s)",
        request.method,
        request.url.path,
        type(exc).__name__,
    )
    return JSONResponse(
        status_code=500,
        content={
            "codigo": "error_interno",
            "mensaje": "Ocurrió un error inesperado.",
        },
    )


def registrar(app: FastAPI) -> None:
    app.add_exception_handler(RequestValidationError, entrada_invalida)
    app.add_exception_handler(StarletteHTTPException, error_http)
    app.add_exception_handler(Exception, error_interno)
