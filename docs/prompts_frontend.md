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

<!-- Los siguientes prompts se agregan debajo, en orden de ayudantía -->
