# Adapta esta lista al servicio y a los criterios de tu ficha.
CASOS = [
    {
        "id": "V-01", "descripcion": "RF-02: consulta de precio respaldada por el catálogo",
        "metodo": "POST", "ruta": "/consultas",
        "json": {"pregunta": "¿Cuál es el precio del teclado T01?"},
        "estado": 200, "contiene": '"fuentes":["catalogo_practica"]',
    },
    {
        "id": "V-02", "descripcion": "RF-03: el corpus no cubre la garantía del teclado",
        "metodo": "POST", "ruta": "/consultas",
        "json": {"pregunta": "¿Cuál es la garantía del teclado T01?"},
        "estado": 200, "contiene": '"fuentes":[]',
    },
    {
        "id": "V-03", "descripcion": "Ficha del mouse M02 en el catálogo",
        "metodo": "GET", "ruta": "/productos/M02",
        "estado": 200, "contiene": "6000 CLP",
    },
    {
        "id": "V-04", "descripcion": "Servicio disponible",
        "metodo": "GET", "ruta": "/salud",
        "estado": 200, "contiene": '"estado":"ok"',
    },
    {
        "id": "V-05", "descripcion": "RF-01: costo de despacho según el corpus",
        "metodo": "POST", "ruta": "/consultas",
        "json": {"pregunta": "¿Cuánto cuesta el despacho si mi subtotal es de $25.000?"},
        "estado": 200, "contiene": "2500 CLP",
    },
    {
        "id": "V-06", "descripcion": "RF-02: fuente de las reglas de despacho",
        "metodo": "POST", "ruta": "/consultas",
        "json": {"pregunta": "¿Desde qué subtotal el despacho es gratis?"},
        "estado": 200, "contiene": '"fuentes":["reglas_despacho"]',
    },
    {
        "id": "V-07", "descripcion": "Listado completo del catálogo",
        "metodo": "GET", "ruta": "/productos",
        "estado": 200, "contiene": '"codigo":"R10"',
    },
    {
        "id": "V-08", "descripcion": "Un producto agotado existe y se informa con stock 0",
        "metodo": "GET", "ruta": "/productos/S06",
        "estado": 200, "contiene": '"stock":0',
    },
    {
        "id": "V-09", "descripcion": "RF-02: precio de un producto nuevo nombrado sin código",
        "metodo": "POST", "ruta": "/consultas",
        "json": {"pregunta": "¿Qué precio tiene el monitor?"},
        "estado": 200, "contiene": "189990 CLP",
    },
    {
        "id": "I-01", "descripcion": "Falta la pregunta obligatoria",
        "metodo": "POST", "ruta": "/consultas", "json": {},
        "estado": 422, "contiene": "Field required",
    },
    {
        "id": "I-02", "descripcion": "Pregunta vacía",
        "metodo": "POST", "ruta": "/consultas", "json": {"pregunta": ""},
        "estado": 422, "contiene": "at least 3 characters",
    },
    {
        "id": "I-03", "descripcion": "Pregunta con solo espacios",
        "metodo": "POST", "ruta": "/consultas", "json": {"pregunta": "   "},
        "estado": 422, "contiene": "at least 3 characters",
    },
    {
        "id": "I-04", "descripcion": "Pregunta de 600 caracteres",
        "metodo": "POST", "ruta": "/consultas", "json": {"pregunta": "a" * 600},
        "estado": 422, "contiene": "at most 500 characters",
    },
    {
        "id": "I-05", "descripcion": "Pregunta numérica",
        "metodo": "POST", "ruta": "/consultas", "json": {"pregunta": 123},
        "estado": 422, "contiene": "valid string",
    },
    {
        "id": "I-06", "descripcion": "JSON incompleto",
        "metodo": "POST", "ruta": "/consultas", "contenido": '{"pregunta":',
        "estado": 422, "contiene": "JSON decode error",
    },
    {
        "id": "I-07", "descripcion": "Código de producto con formato incorrecto",
        "metodo": "GET", "ruta": "/productos/ABC",
        "estado": 422, "contiene": '"campo":"codigo"',
    },
    {
        "id": "I-08", "descripcion": "Código válido que no existe en el catálogo",
        "metodo": "GET", "ruta": "/productos/Z99",
        "estado": 404, "contiene": "no_encontrado",
    },
    {
        "id": "I-09", "descripcion": "Método no permitido en una ruta existente",
        "metodo": "GET", "ruta": "/consultas",
        "estado": 405, "contiene": "metodo_no_permitido",
    },
    {
        "id": "I-10", "descripcion": "Ruta inexistente",
        "metodo": "GET", "ruta": "/ruta-inexistente",
        "estado": 404, "contiene": "no_encontrado",
    },
]


def ejecutar_caso(cliente, caso):
    """Envía el caso con cualquier cliente que tenga .request()."""
    if "contenido" in caso:
        r = cliente.request(
            caso["metodo"],
            caso["ruta"],
            content=caso["contenido"],
            headers={"Content-Type": "application/json"},
        )
    else:
        r = cliente.request(
            caso["metodo"], caso["ruta"], json=caso.get("json")
        )
    ok = r.status_code == caso["estado"] and caso["contiene"] in r.text
    return ok, r.status_code, r.text
