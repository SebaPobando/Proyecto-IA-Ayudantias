# Core del bloque 36 del asistente de tienda

ProyectoIA expone su catálogo y su flujo RAG con FastAPI. La actividad comprueba que el servicio acepta entradas válidas, rechaza las inválidas y deja un registro que se puede reproducir. Los datos provienen de [corpus_tienda.json](../data/corpus_tienda.json). El bloque funciona en modo local con datos de práctica, sin claves ni llamadas a Gemini.

## Ejecutar desde ProyectoIA

Abre PowerShell en la raíz de `ProyectoIA`, donde están `src/` y `API/`. Usa Python 3.12 para reproducir el entorno de verificación. Los dos pasos de instalación preparan las dependencias del proyecto y aplican después las cinco versiones fijas de la lección al entorno de este bloque.

```powershell
py -3.12 -m venv API/.venv
.\API\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\API\.venv\Scripts\python.exe -m pip install -r API/requirements.txt
.\API\.venv\Scripts\python.exe -m pytest -q API/tests
```

Si `py -3.12` no encuentra Python, ejecuta el primer comando con la ruta a una instalación de Python 3.12. Si usas un entorno ya activado con todas las dependencias, reemplaza la ruta al intérprete por `python`. En los siguientes comandos, los nombres de módulo empiezan por `API` porque la actividad vive en esa carpeta y reutiliza `src/` desde la raíz del proyecto.

En la **terminal A**, deja Uvicorn en ejecución.

```powershell
.\API\.venv\Scripts\python.exe -m uvicorn API.servicio.main:app --reload
```

En la **terminal B**, ejecuta el cliente externo y el generador de evidencia.

```powershell
.\API\.venv\Scripts\python.exe -m API.cliente_externo
.\API\.venv\Scripts\python.exe -m API.registrar_pruebas
```

Ambos scripts aceptan una URL como argumento. El valor predeterminado es `http://127.0.0.1:8000`. Si arrancas Uvicorn con otro puerto, pasa la URL correspondiente a ambos.

## Qué hace cada archivo

| Archivo | Qué leer |
|---|---|
| [servicio/main.py](servicio/main.py) | Arranque de la tienda, rutas HTTP, formato del código del producto y respuestas declaradas en OpenAPI. |
| [servicio/esquemas.py](servicio/esquemas.py) | Modelos Pydantic para el cuerpo del POST y para los JSON de salida y error. |
| [servicio/logica.py](servicio/logica.py) | Carga el catálogo e indexa el corpus con las funciones de los bloques anteriores. Delimita qué fragmento respalda la consulta y devuelve las fuentes citadas y el `trace_id`. |
| [servicio/errores.py](servicio/errores.py) | Convierte errores de validación y excepciones en un JSON común. El 500 devuelve un mensaje genérico. |
| [casos.py](casos.py) | Declara cada petición, su código esperado y un fragmento que debe aparecer en la respuesta. `ejecutar_caso` exige que coincidan ambos. |
| [tests/test_api.py](tests/test_api.py) | Parametriza cada fila con pytest y `TestClient`. Usa un índice y logs temporales. Incluye una prueba adicional del 500. |
| [cliente_externo.py](cliente_externo.py) | Envía la misma tabla por HTTP con `httpx2` al servidor en marcha. |
| [registrar_pruebas.py](registrar_pruebas.py) | Comprueba al menos 3 válidos, 5 inválidos y la cobertura de 404, 405 y 422. Después ejecuta la tabla y guarda el resultado. |

El flujo de `POST /consultas` es FastAPI → Pydantic → recuperación en Chroma → filtro y respuesta extractiva de `src.registro_rag` → JSON con fuentes y traza. La comprobación de cobertura usa términos de precio, stock o despacho y el código o nombre del producto cuando corresponde. Ante una pregunta sin un tema respaldado, como la garantía del teclado, el flujo devuelve `fuentes: []`. El índice y los registros de la API se generan bajo `.local/api_bloque36/` en la raíz. Las trazas registran metadatos, incluido el identificador, sin guardar la pregunta ni los fragmentos completos.

## Probar los endpoints

| Petición | Comportamiento |
|---|---|
| `GET /salud` | `200` con `{"estado":"ok"}`. |
| `POST /consultas` | Pregunta obligatoria de 3 a 500 caracteres después de recortar espacios. Devuelve `respuesta`, `fuentes` y `trace_id`. Una entrada inválida devuelve `422`. |
| `GET /productos/M02` | `200` con la ficha del mouse, que incluye precio y stock en su descripción. `ABC` devuelve `422` por el formato y `Z99` devuelve `404` porque el código está bien formado y el producto falta. |
| `GET /consultas` | `405` porque la ruta recibe `POST`. |

Los errores traen `codigo` y `mensaje`. El `422` agrega `campos` con el nombre del campo y la restricción incumplida. Abre [Swagger UI](http://127.0.0.1:8000/docs) y despliega `GET /productos/{codigo}` para revisar el esquema del parámetro y sus respuestas `404` y `422`.

```powershell
'{"pregunta":"Cual es el precio del teclado T01?"}' | curl.exe -s -i http://127.0.0.1:8000/consultas -H "Content-Type: application/json" --data-binary '@-'
'{"pregunta":"   "}' | curl.exe -s -i http://127.0.0.1:8000/consultas -H "Content-Type: application/json" --data-binary '@-'
curl.exe -s -i http://127.0.0.1:8000/productos/ABC
curl.exe -s -i http://127.0.0.1:8000/productos/Z99
curl.exe -s -i http://127.0.0.1:8000/consultas
```

## Evidencia de la actividad

El [registro de pruebas](docs/registro_pruebas.md) contiene 6 casos válidos y 10 inválidos ejecutados por HTTP. Un `PASA` en una fila que espera `422` significa que el servicio rechazó la petición como se había definido.

Como pide el Core, se retiró temporalmente el patrón del código de producto en una copia de trabajo. El caso `I-07` falló en pytest y por HTTP porque `ABC` obtuvo `404` en vez de `422`. Tras restaurar el patrón, se repitieron las pruebas y se regeneró el registro con todas las filas en `PASA`.
