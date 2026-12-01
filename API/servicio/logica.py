"""Adapta el corpus y el RAG del proyecto al contrato de la API."""

import re

from src.configuracion import LOCAL
from src.embeddings_locales import palabras
from src.indexar_corpus import abrir_indice, cargar_corpus, indexar
from src.logging_rag import Auditor
from src.registro_rag import registrar_consulta
from src.seguridad_rag import numeros_citados

from .esquemas import Producto, Respuesta

CARPETA_LOCAL = LOCAL / "api_bloque36"
CODIGO_PRODUCTO = re.compile(r"\b[A-Z][0-9]{2}\b")
PREGUNTAS_CATALOGO = {"precio", "costo", "cuesta", "vale", "stock", "existencias", "unidades"}
PREGUNTAS_DESPACHO = {"precio", "costo", "cuesta", "gratis", "gratuito", "subtotal", "tarifa"}


class Tienda:
    """Reutiliza los datos, el índice y las trazas del proyecto en modo local."""

    def __init__(self):
        corpus = cargar_corpus()
        self.productos = {}
        for documento in corpus:
            if documento["fuente"] == "catalogo_practica":
                # Los códigos (T01, M02) ya existen en los textos del catálogo.
                codigo = CODIGO_PRODUCTO.search(documento["texto"])
                if codigo:
                    self.productos[codigo.group()] = documento

        directorio = CARPETA_LOCAL / "indice"
        indexar(directorio=directorio, corpus=corpus)
        self.indice = abrir_indice(directorio=directorio)
        self.auditor = Auditor(CARPETA_LOCAL / "trazas_rag.jsonl")

    def buscar_producto(self, codigo: str) -> Producto | None:
        """Devuelve la ficha del corpus o None si el código no está en él."""
        documento = self.productos.get(codigo)
        if documento is None:
            return None
        return Producto(codigo=codigo, descripcion=documento["texto"], fuente=documento["fuente"])

    def similarity_search_with_score(self, pregunta, k):
        """Limita la recuperación al documento que cubre el tema de la pregunta."""
        terminos = set(palabras(pregunta))
        documentos = set()
        if "despacho" in terminos and terminos & PREGUNTAS_DESPACHO:
            documentos.add("despacho")
        if "retiro" in terminos and (terminos & PREGUNTAS_DESPACHO or "despacho" in terminos):
            documentos.add("retiro")
        if terminos & PREGUNTAS_CATALOGO:
            codigos = set(CODIGO_PRODUCTO.findall(pregunta.upper()))
            for codigo, producto in self.productos.items():
                coincide = codigo in codigos if codigos else producto["id"] in terminos
                if coincide:
                    documentos.add(producto["id"])

        # El RAG local extrae un fragmento. Con cero o varios temas candidatos
        # se abstiene para evitar citar la ficha equivocada o responder a medias.
        if len(documentos) != 1:
            return []
        return self.indice.similarity_search_with_score(
            pregunta, k=k, filter={"source_id": documentos.pop()}
        )

    def responder(self, pregunta: str) -> Respuesta:
        """Pasa por los filtros existentes y publica solo las fuentes citadas."""
        resultado = registrar_consulta(
            pregunta,
            store=self,
            ruta_registros=CARPETA_LOCAL / "registros_latencia_costo.jsonl",
            auditor=self.auditor,
        )
        texto = resultado["respuesta"]
        fuentes = [
            resultado["citas"][numero]["fuente"] for numero in numeros_citados(texto)
        ]
        return Respuesta(
            respuesta=texto,
            fuentes=list(dict.fromkeys(fuentes)),
            trace_id=resultado["registro"]["trace_id"],
        )
