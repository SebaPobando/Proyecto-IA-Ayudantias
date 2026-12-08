# Guía de prompts: frontend del asistente con RAG

**Curso:** Especialización en IA · Ayudantías
**Proyecto:** Asistente de tienda con RAG + API en FastAPI · Frontend en React (Jengismart)
**Objetivo:** construir paso a paso el frontend del proyecto final usando la IA como apoyo.

> **Cómo usar esta guía**
> - Cada prompt tiene un número, una explicación de para qué sirve y el texto listo para copiar.
> - Úsalos en orden. Cada uno parte de lo que se hizo en el anterior y conviene usarlos en la misma conversación.
> - Antes de pegar un prompt, cambia lo que está entre `[corchetes]` por los datos de tu proyecto.
> - No avances al siguiente prompt hasta revisar la respuesta y probar que lo construido funciona.
> - Los prompts están agrupados por ayudantía. Cada bloque indica el nombre de su grabación, por si quieres ver cómo se usó en clases.

---

## Bloque 38 · Frontend Jengismart (1): contexto del proyecto y roadmap

**Grabación:** `Bloque 38 · Frontend Jengismart (1) - Contexto del proyecto y roadmap`

### 1. Revisar el proyecto y entender el contexto

**Para qué sirve:** antes de pedir código, la IA tiene que conocer tu proyecto: estructura, tecnologías, endpoints de la API y lo que está pendiente. Si se salta este paso, la IA inventa nombres de archivos, rutas o campos que no existen en tu código.

**Antes de usarlo:** comparte con la IA la carpeta del proyecto (o súbele los archivos principales: README, `API/servicio/` y `docs/`).

```text
Te compartí la carpeta de mi proyecto [NombreProyecto]. Antes de escribir cualquier código, necesito que conozcas el contexto.

1. Revisa la estructura de carpetas (ignora venv/, .venv/, node_modules/, __pycache__/ y .git/).
2. Lee los README, la documentación de docs/ y el código de la API (API/servicio/).
3. Revisa el historial reciente de git y si hay cambios sin commit.

Luego entrégame un resumen con:
- Qué es el proyecto y qué tecnologías usa.
- Cómo está organizado (para qué sirve cada carpeta principal).
- Qué endpoints expone la API y qué datos devuelve cada uno.
- Qué está pendiente o conviene revisar antes de construir el frontend.

Indica qué archivos leíste completos y cuáles solo revisaste por encima. No modifiques nada todavía.
```

---

### 2. Pedir el roadmap del frontend

**Para qué sirve:** obtener un plan completo antes de escribir código: qué se va a construir, en qué orden, qué archivos se crean y cómo se prueba cada paso. Los mapas en ASCII sirven para ver la arquitectura y el árbol de carpetas de un vistazo. Como el plan llega antes que el código, puedes corregirlo sin haber perdido trabajo.

**Antes de usarlo:** la IA ya debe haber respondido el prompt 1.

```text
Quiero implementar el frontend de este proyecto con React. El estilo visual debe ser el de una [tienda de electrónica].

Antes de escribir código, propón un roadmap paso a paso. Para cada paso indica:
- Qué vas a hacer y por qué.
- Qué carpetas y archivos se crean o modifican, con su ruta dentro del proyecto.
- Cómo vamos a probar que el paso funciona antes de pasar al siguiente.

Incluye también:
- Un mapa en ASCII de la arquitectura (navegador, frontend, API y datos).
- Un mapa en ASCII del árbol de carpetas y archivos que planeas crear o modificar.
- Un mapa en ASCII con la secuencia de pasos del roadmap.
- Los problemas de la API actual que afecten al frontend (endpoints que falten, datos mal estructurados, CORS, etc.).
- Las decisiones que necesitas que yo tome antes de partir, con tu recomendación para cada una.

Cuando empecemos a implementar, en cada paso:
- Indícame qué carpeta o archivo crear y en qué ubicación.
- Entrégame el código completo de cada archivo (no fragmentos sueltos).
- Explica cada parte del código.
- Dame una prueba concreta para verificar que funciona.

No escribas código todavía: espera a que revise y ajuste el roadmap.
```

---

### 3. Confirmar las decisiones y partir

**Para qué sirve:** responder las decisiones que la IA dejó abiertas en el roadmap (lenguaje, estilos, cambios en el backend, funcionalidades opcionales y nombre de la tienda) para que empiece a implementar con reglas claras. Responder todo en un solo mensaje y numerado evita que la IA tenga que adivinar.

**Antes de usarlo:** revisa la lista de decisiones que te dio la IA en el prompt 2. Si te preguntó otras cosas, agrégalas a la lista.

```text
Estas son mis decisiones para el roadmap:

1. Lenguaje: [JavaScript / TypeScript].
2. Estilos: [CSS propio / Tailwind / otra librería].
3. Cambios en el backend: [Sí / No]. Además, agrega más productos al catálogo, porque con [cantidad actual] productos se ve muy vacío. Que sean coherentes con una [tienda de electrónica] y respeten el formato actual del corpus.
4. [Funcionalidad opcional, por ejemplo el carrito]: [incluirla ahora / dejarla para el final / descartarla].
5. Nombre de la tienda: [NombreTienda].

Con esto, actualiza el roadmap si alguna decisión lo cambia y comienza con el primer paso. En cada paso entrégame la ubicación de cada archivo, el código completo, la explicación y la prueba.
```

> **Ejemplo usado en la ayudantía:** JavaScript, CSS propio, sí a los cambios en el backend (con más productos que el teclado y el mouse), carrito para el final y tienda "Jengismart".

---

## Bloque 39 · Frontend Jengismart (2): Vite, proxy y diseño de la tienda

**Grabación:** `Bloque 39 · Frontend Jengismart (2) - Vite, proxy y diseño de la tienda`

> En esta ayudantía aplicamos el paso 1 (backend: más productos y `GET /productos`), creamos el proyecto de React con Vite (paso 2) y armamos el sistema de diseño y el encabezado (paso 3). Los prompts de hoy son cortos porque el roadmap ya está acordado: su trabajo es **informar qué resultó** y pedir el siguiente paso.

### 4. Informar el resultado del paso anterior y pedir la estructura base con Vite

**Para qué sirve:** cerrar el paso 1 y avanzar al paso 2 (crear `frontend/` con Vite y configurar el proxy hacia FastAPI). Un "sigamos" a secas funciona, pero si le das a la IA los resultados de tus pruebas y la versión de Node, puede detectar problemas antes de entregarte el código nuevo. Además, pedirle que revise el estado del repo evita que construya sobre algo que no aplicaste.

**Antes de usarlo:** aplica los cambios del paso 1, ejecuta las pruebas que te indicó la IA y anota la salida de `node -v`.

```text
Apliqué el paso 1. Estos son los resultados:
- pytest -q API/tests: [N passed / pega aquí el error si falló]
- pytest -q tests: [N passed / pega aquí el error si falló]
- GET /productos en el navegador: [funciona y muestra N productos / qué viste]
- node -v: [tu versión]

Antes de seguir, revisa el estado de mi repositorio (rama, último commit y cambios pendientes) y confirma que el paso 1 quedó bien aplicado.

Luego continúa con el paso 2 del roadmap: crear el proyecto de React con Vite dentro de frontend/ y configurar el proxy hacia la API. Mantén el mismo formato de los pasos anteriores:
- Un mapa en ASCII con los archivos que se crean, se modifican y se borran.
- Los comandos exactos para generar el proyecto, explicando cada opción.
- El código completo de cada archivo que haya que cambiar, con su ruta y su explicación.
- Las pruebas para verificar que funciona, incluida una prueba con el backend apagado.
- El commit para guardar el paso.
```

### 5. Confirmar que todo funcionó y pedir el sistema de diseño

**Para qué sirve:** avanzar al paso 3, donde se define la identidad visual de la tienda: variables CSS (colores, fuentes y espaciados), estilos globales, el encabezado y el indicador de estado de la API. Aquí conviene recordarle a la IA el estilo que buscas y las reglas de diseño, porque es el paso que más se nota en la entrega.

**Antes de usarlo:** prueba todo lo que pidió el paso 2 (página en `localhost:5173`, proxy, prueba con el backend apagado y `npm run lint`) y haz el commit.

```text
El paso 2 funcionó: [resume lo que verificaste, por ejemplo: la página muestra "API en línea", /api/productos responde por el proxy, con el backend apagado aparece el error 502 y npm run lint termina sin errores]. Ya hice el commit.

Sigamos con el paso 3: el sistema de diseño y el encabezado de [NombreTienda].
- Estilo: [tienda de electrónica, tema oscuro, con un color de acento].
- Usa CSS propio con variables en un archivo de tokens: ningún componente debe escribir colores ni medidas a mano.
- El encabezado lleva la marca, la navegación y un indicador de estado que consulte /salud y muestre si la API está en línea.
- Ningún componente debe llamar a fetch directamente: las llamadas a la API van en un archivo cliente.
- Cuida la accesibilidad: contraste suficiente, foco visible con teclado y textos para lectores de pantalla.

Como siempre, entrégame el mapa en ASCII, la ruta y el código completo de cada archivo, su explicación, cómo probarlo (incluido cómo se ve con la API apagada) y el commit.
```

---

## Bloque 40 · Frontend Jengismart (3): cliente de la API y catálogo

**Grabación:** `Bloque 40 · Frontend Jengismart (3) - Cliente de la API y catálogo`

> En esta ayudantía completamos la capa de acceso a la API (paso 4: una función por endpoint, manejo de errores, tiempo máximo de espera y cancelación) y armamos el catálogo (paso 5: tarjetas de producto, filtros por categoría, formato de precios y estados de carga, error y vacío).

### 6. Pedir la capa de acceso a la API

**Para qué sirve:** centralizar en un solo archivo (`api/cliente.js`) todas las llamadas al backend, con una función por endpoint y un único lugar que traduce los errores. Así ningún componente usa `fetch` directamente, y si la API cambia, se corrige en un solo archivo. Es la base que usarán el catálogo, la ficha por código y el chat.

**Antes de usarlo:** el paso 3 debe estar funcionando y con su commit. Ten a mano cómo responde tu API cuando hay un error (en este proyecto: `codigo`, `mensaje` y `campos`).

```text
Sigamos con el paso 4: la capa de acceso a la API. Antes de empezar, revisa el estado de mi repositorio y confirma que el paso 3 quedó guardado.

Amplía src/api/cliente.js con estas reglas:
- Una función por endpoint de la API: [GET /salud, GET /productos, GET /productos/{codigo}, POST /consultas].
- Un solo lugar que convierta las respuestas de error de la API (formato [codigo / mensaje / campos]) en errores de JavaScript con un mensaje claro para el usuario.
- Distinguir los tres tipos de falla: la API respondió con error, la API no responde (sin conexión) y la petición tardó demasiado.
- Un tiempo máximo de espera por petición y la posibilidad de cancelar una petición cuando el componente ya no la necesita.
- Ningún componente debe llamar a fetch directamente.

Entrégame el código completo del archivo, la explicación de cada función y una forma de probar cada endpoint desde la consola del navegador, incluyendo un caso válido y casos inválidos (por ejemplo [T01, ABC y Z99]). Termina con el commit.
```

### 7. Pedir el catálogo de productos

**Para qué sirve:** construir la vitrina de la tienda: la grilla de tarjetas con nombre, código, precio y stock, más los filtros por categoría. El prompt insiste en los **estados de la interfaz** (cargando, error y vacío) porque son lo que distingue un frontend sólido de uno que muestra una pantalla en blanco cuando algo falla.

**Antes de usarlo:** prueba en la consola del navegador las funciones del paso 4 y haz el commit.

```text
El paso 4 funcionó: [resume lo que probaste, por ejemplo: listarProductos devuelve los N productos, obtenerProducto('Z99') muestra el error 404 con su mensaje y con la API apagada aparece el error de conexión]. Ya hice el commit.

Sigamos con el paso 5: el catálogo de productos de [NombreTienda].
- Una grilla de tarjetas. Cada tarjeta muestra el nombre, el código, la categoría, el precio y una etiqueta de stock.
- Precios en formato chileno (por ejemplo $10.000) y la lógica de formato en un archivo de utilidades, no dentro de los componentes.
- Tres niveles de stock con su color del sistema de diseño: disponible, pocas unidades ([umbral, por ejemplo 3 o menos]) y agotado.
- Filtros por categoría.
- Estados de la interfaz: cargando, error (con opción de reintentar) y vacío.
- Usa las funciones de src/api/cliente.js y los tokens CSS del paso 3, y que se vea bien en el celular.

Entrégame el mapa en ASCII, la ruta y el código completo de cada archivo, su explicación, cómo probarlo (incluido qué se ve con la API apagada) y el commit.
```

---

## Bloque 41 · Frontend Jengismart (4): buscador por código y asistente RAG

**Grabación:** `Bloque 41 · Frontend Jengismart (4) - Buscador por código y asistente RAG`

> En esta ayudantía construimos el buscador por código con la ficha del producto (paso 6) y el panel del asistente que conversa con el RAG (paso 7). Además, sacamos piezas repetidas a componentes compartidos, como la etiqueta de stock que ahora usan la tarjeta y la ficha.

### 8. Pedir el buscador por código y la ficha del producto

**Para qué sirve:** que el usuario escriba un código (por ejemplo `T01`) y vea la ficha completa del producto. El foco está en la **validación en dos capas**: el frontend revisa el formato antes de llamar a la API (misma regla que el backend), y la API responde si el producto existe. También pide reutilizar componentes en vez de copiar código del catálogo.

**Antes de usarlo:** el catálogo del paso 5 debe funcionar y tener su commit. Revisa en tu backend qué formato de código acepta (en este proyecto: una letra mayúscula y dos dígitos) y qué responde ante un código inválido (422) o inexistente (404).

```text
El paso 5 funcionó: [resume lo que probaste, por ejemplo: se ven los N productos, los filtros funcionan, el SSD aparece agotado y con la API apagada se muestra el error con el botón para reintentar]. Ya hice el commit.

Sigamos con el paso 6: el buscador por código y la ficha del producto.
- Un campo para escribir el código, que valide el formato antes de llamar a la API con la misma regla del backend ([una letra mayúscula y dos dígitos, por ejemplo T01]).
- Si el formato es inválido, mostrar el mensaje junto al campo sin llamar a la API.
- Mostrar de forma amigable los errores de la API: [404 si el producto no existe y 422 si el formato no es válido].
- Una ficha con los datos del producto: nombre, código, categoría, precio y stock.
- Si la ficha repite algo que ya existe en el catálogo (por ejemplo la etiqueta de stock), sácalo a un componente compartido en vez de copiar el código.
- Accesible con teclado y con mensajes que lean los lectores de pantalla.

Entrégame el mapa en ASCII, la ruta y el código completo de cada archivo nuevo o modificado, su explicación y cómo probarlo con los casos de mi registro de pruebas ([T01, ABC y Z99]). Termina con el commit.
```

### 9. Pedir el panel del asistente (chat con RAG)

**Para qué sirve:** es la pieza central del proyecto, porque muestra en la interfaz lo que hace el RAG. El prompt pide tres cosas que suelen olvidarse: **mostrar las fuentes** que respaldan cada respuesta, tratar la **abstención** ("no tengo información respaldada") como una respuesta válida y no como un error, y mostrar el **`trace_id`** para buscar la consulta en los logs del backend.

**Antes de usarlo:** prueba el buscador del paso 6 con los tres casos y haz el commit. Revisa qué devuelve tu endpoint de consultas (en este proyecto: `respuesta`, `fuentes` y `trace_id`) y qué largo de pregunta acepta.

```text
El paso 6 funcionó: [resume lo que probaste, por ejemplo: T01 muestra la ficha, ABC muestra el error de formato sin llamar a la API y Z99 muestra que el producto no existe]. Ya hice el commit.

Sigamos con el paso 7: el panel del asistente que conversa con el RAG mediante [POST /consultas].
- Validar la pregunta antes de enviarla: [entre 3 y 500 caracteres], con un contador visible.
- Mostrar la conversación como burbujas: las preguntas del usuario y las respuestas del asistente.
- Mostrar las fuentes de cada respuesta como etiquetas.
- Si la respuesta no trae fuentes, mostrarla como abstención ("no tengo información respaldada") y no como un error.
- Mostrar el trace_id de cada respuesta con un botón para copiarlo.
- Mientras se espera la respuesta: un indicador de carga, el botón de enviar deshabilitado y la opción de cancelar.
- Algunas preguntas de ejemplo para que el usuario sepa qué preguntar.
- Usar las funciones de src/api/cliente.js y los tokens CSS del sistema de diseño.

Entrégame el mapa en ASCII, la ruta y el código completo de cada archivo, su explicación, cómo probarlo con los casos de mi registro de pruebas ([una pregunta con respuesta, una que el asistente deba rechazar y una demasiado corta]) y qué se ve con la API apagada. Termina con el commit.
```

---

<!-- Los siguientes prompts se agregan debajo, en orden de ayudantía -->
