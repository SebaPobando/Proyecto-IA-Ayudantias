"""Define y documenta el JSON que recibe y devuelve el servicio."""

from pydantic import BaseModel, ConfigDict, Field


class Consulta(BaseModel):
    # La longitud se comprueba después de quitar espacios en los extremos.
    model_config = ConfigDict(str_strip_whitespace=True)

    pregunta: str = Field(
        min_length=3,
        max_length=500,
        description="Pregunta de 3 a 500 caracteres después de recortar espacios.",
        examples=["¿Cuál es el precio del teclado T01?"],
    )


class Respuesta(BaseModel):
    respuesta: str = Field(description="Respuesta del asistente o motivo de abstención.")
    fuentes: list[str] = Field(description="Identificadores de las fuentes citadas.")
    trace_id: str = Field(description="Identificador para buscar la consulta en los logs.")


class Producto(BaseModel):
    codigo: str = Field(description="Código del producto del catálogo.")
    nombre: str = Field(description="Nombre comercial del producto.")
    categoria: str | None = Field(default=None, description="Categoría para agrupar el catálogo.")
    precio: int = Field(ge=0, description="Precio unitario en CLP.")
    stock: int = Field(ge=0, description="Unidades disponibles; 0 significa agotado.")
    descripcion: str = Field(description="Texto de la ficha con el precio y las existencias.")
    fuente: str = Field(description="Identificador de la fuente del catálogo.")


class CampoInvalido(BaseModel):
    campo: str = Field(description="Nombre del campo que falló.")
    problema: str = Field(description="Restricción que incumplió.")


class ErrorRespuesta(BaseModel):
    codigo: str = Field(description="Código estable que identifica el error.")
    mensaje: str = Field(description="Explicación para quien usa la API.")
    campos: list[CampoInvalido] | None = Field(
        default=None, description="Detalle por campo cuando existe."
    )
