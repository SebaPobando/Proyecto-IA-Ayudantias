# Registro de pruebas de la API

- Fecha: 2026-12-02
- Servicio probado: http://127.0.0.1:8000 (cliente HTTP: httpx2)
- Resultado: 19 de 19 casos cumplidos

| Caso | Descripción | Petición | Esperado | Obtenido | Resultado |
|---|---|---|---:|---:|---|
| V-01 | RF-02: consulta de precio respaldada por el catálogo | POST /consultas {"pregunta": "¿Cuál es el precio del teclado T01?"} | 200 | 200 | PASA |
| V-02 | RF-03: el corpus no cubre la garantía del teclado | POST /consultas {"pregunta": "¿Cuál es la garantía del teclado T01?"} | 200 | 200 | PASA |
| V-03 | Ficha del mouse M02 en el catálogo | GET /productos/M02 | 200 | 200 | PASA |
| V-04 | Servicio disponible | GET /salud | 200 | 200 | PASA |
| V-05 | RF-01: costo de despacho según el corpus | POST /consultas {"pregunta": "¿Cuánto cuesta el despacho si mi subtotal es de $25.000?"} | 200 | 200 | PASA |
| V-06 | RF-02: fuente de las reglas de despacho | POST /consultas {"pregunta": "¿Desde qué subtotal el despacho es gratis?"} | 200 | 200 | PASA |
| V-07 | Listado completo del catálogo | GET /productos | 200 | 200 | PASA |
| V-08 | Un producto agotado existe y se informa con stock 0 | GET /productos/S06 | 200 | 200 | PASA |
| V-09 | RF-02: precio de un producto nuevo nombrado sin código | POST /consultas {"pregunta": "¿Qué precio tiene el monitor?"} | 200 | 200 | PASA |
| I-01 | Falta la pregunta obligatoria | POST /consultas {} | 422 | 422 | PASA |
| I-02 | Pregunta vacía | POST /consultas {"pregunta": ""} | 422 | 422 | PASA |
| I-03 | Pregunta con solo espacios | POST /consultas {"pregunta": "   "} | 422 | 422 | PASA |
| I-04 | Pregunta de 600 caracteres | POST /consultas {"pregunta": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa... | 422 | 422 | PASA |
| I-05 | Pregunta numérica | POST /consultas {"pregunta": 123} | 422 | 422 | PASA |
| I-06 | JSON incompleto | POST /consultas {"pregunta": | 422 | 422 | PASA |
| I-07 | Código de producto con formato incorrecto | GET /productos/ABC | 422 | 422 | PASA |
| I-08 | Código válido que no existe en el catálogo | GET /productos/Z99 | 404 | 404 | PASA |
| I-09 | Método no permitido en una ruta existente | GET /consultas | 405 | 405 | PASA |
| I-10 | Ruta inexistente | GET /ruta-inexistente | 404 | 404 | PASA |
