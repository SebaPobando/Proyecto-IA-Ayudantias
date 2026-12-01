"""Envía los casos al servidor Uvicorn por HTTP y muestra el resultado."""

import sys

import httpx2

from .casos import CASOS, ejecutar_caso

BASE_URL = "http://127.0.0.1:8000"


def main(base_url: str) -> int:
    cumplidos = 0
    with httpx2.Client(base_url=base_url, timeout=10) as cliente:
        for caso in CASOS:
            ok, estado, cuerpo = ejecutar_caso(cliente, caso)
            resultado = "PASA" if ok else "FALLA"
            print(
                f"{resultado} {caso['id']} {caso['metodo']} {caso['ruta']} "
                f"-> esperado {caso['estado']}, obtenido {estado}"
            )
            if not ok:
                print(f"  Se esperaba {caso['contiene']!r}. Respuesta: {cuerpo[:180]}")
            cumplidos += int(ok)

    print(f"\n{cumplidos} de {len(CASOS)} casos cumplidos")
    return 0 if cumplidos == len(CASOS) else 1


if __name__ == "__main__":
    base = sys.argv[1] if len(sys.argv) > 1 else BASE_URL
    try:
        resultado = main(base)
    except httpx2.RequestError as exc:
        sys.exit(f"No se completó la conexión a {base} ({type(exc).__name__}).")
    sys.exit(resultado)
