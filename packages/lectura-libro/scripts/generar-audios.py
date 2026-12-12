"""Genera los MP3 locales, y el instante de cada palabra, con las voces en línea de Microsoft Edge.

Se corre desde la raíz del proyecto, después de `pnpm build` (la compilación deja en el HTML lo que hay que decir):

    uv run --no-project --with edge-tts packages/lectura-libro/scripts/generar-audios.py capitulos --voz es-MX-JorgeNeural

Lee `dist/**/index.html`, busca cada <p> y <ol> con `data-lectura-id` y escribe `public/audio/lectura/<voz>/<id>.mp3` y
`<id>.json` (milisegundo en que empieza cada palabra). Lo que ya existe no se vuelve a sintetizar.
Opciones: --dist y --public cambian las carpetas (por omisión, `dist` y `public/audio`).
"""

import argparse
import asyncio
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from tempfile import NamedTemporaryFile

import edge_tts


ROOT = Path.cwd()
PUBLIC = ROOT / "public" / "audio"
DIST = ROOT / "dist"


class Parrafos(HTMLParser):
    def __init__(self):
        super().__init__()
        self.textos = {}

    def handle_starttag(self, tag, attrs):
        atributos = dict(attrs)
        if tag in {"p", "ol"} and "data-lectura-id" in atributos:
            self.textos[atributos["data-lectura-id"]] = atributos["data-lectura-texto"]


def escribir(destino, contenido):
    with NamedTemporaryFile(dir=destino.parent, suffix=".tmp", delete=False) as archivo:
        archivo.write(contenido)
    temporal = Path(archivo.name)
    temporal.chmod(0o644)
    temporal.replace(destino)


async def grabar(trabajos):
    limite = asyncio.Semaphore(8)
    hechos = 0

    async def grabar_uno(voz, texto, destino, marcas=None):
        nonlocal hechos
        async with limite:
            hay_audio = destino.is_file() and destino.stat().st_size > 0
            if hay_audio and (marcas is None or marcas.is_file()):
                return
            destino.parent.mkdir(parents=True, exist_ok=True)
            for intento in range(3):
                try:
                    audio, palabras = bytearray(), []
                    habla = edge_tts.Communicate(texto, voz, boundary="WordBoundary")
                    async for parte in habla.stream():
                        if parte["type"] == "audio":
                            audio += parte["data"]
                        elif parte["type"] == "WordBoundary":
                            # El instante llega en unidades de 100 ns; se guarda en milisegundos.
                            palabras.append([round(parte["offset"] / 10_000), parte["text"]])
                    if not audio or (marcas is not None and not palabras):
                        raise RuntimeError("la síntesis llegó incompleta")
                    # La voz no repite los bytes, pero sí la duración: si el MP3 que ya está mide lo mismo,
                    # los instantes le sirven y no se reemplaza.
                    if not hay_audio or destino.stat().st_size != len(audio):
                        escribir(destino, bytes(audio))
                        print(("reemplazado " if hay_audio else "nuevo ") + destino.name, flush=True)
                    if marcas is not None:
                        escribir(marcas, json.dumps(palabras, ensure_ascii=False, separators=(",", ":")).encode())
                    hechos += 1
                    if hechos % 200 == 0:
                        print(f"{hechos} sintetizados", flush=True)
                    return
                except Exception:
                    if intento == 2:
                        raise
                await asyncio.sleep(2 ** intento)

    resultados = await asyncio.gather(
        *(grabar_uno(*trabajo) for trabajo in trabajos), return_exceptions=True
    )
    errores = [
        f"{trabajo[2].name}: {resultado!r}"
        for trabajo, resultado in zip(trabajos, resultados)
        if isinstance(resultado, Exception)
    ]
    if errores:
        raise SystemExit("\n".join(errores))


async def prueba(archivo, inicio, destino):
    """Una frase del libro con cada voz en español, para elegir la del lector (ver la página /voces del libro)."""
    muestra = next(
        linea.replace("*", "")
        for linea in (ROOT / archivo).read_text(encoding="utf-8").splitlines()
        if linea.startswith(inicio)
    )
    voces = sorted(
        (voz for voz in await edge_tts.list_voices() if voz["Locale"].startswith("es-")),
        key=lambda voz: voz["ShortName"],
    )
    if not voces:
        raise SystemExit("El catálogo de Edge no devolvió voces en español.")
    print(f"{len(voces)} voces en español", flush=True)
    await grabar([
        (voz["ShortName"], muestra, PUBLIC / "voces" / f"{voz['ShortName']}.mp3")
        for voz in voces
    ])
    (ROOT / destino).write_text(
        json.dumps(
            {
                "texto": muestra,
                "voces": [
                    {"id": voz["ShortName"], "region": voz["Locale"]}
                    for voz in voces
                ],
            },
            ensure_ascii=False,
            indent=2,
        ) + "\n",
        encoding="utf-8",
    )


async def capitulos(voz):
    parrafos = Parrafos()
    for pagina in sorted(DIST.rglob("index.html")):
        parrafos.feed(pagina.read_text(encoding="utf-8"))
    if not parrafos.textos:
        raise SystemExit("No se encontraron párrafos. Ejecutá pnpm build primero.")
    print(f"{len(parrafos.textos)} párrafos con {voz}", flush=True)
    carpeta = PUBLIC / "lectura" / voz
    await grabar([
        (voz, texto, carpeta / f"{identificador}.mp3", carpeta / f"{identificador}.json")
        for identificador, texto in parrafos.textos.items()
    ])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("modo", choices=["prueba", "capitulos"])
    parser.add_argument("--voz")
    parser.add_argument("--muestra-archivo", help="modo prueba: archivo de donde sale la frase")
    parser.add_argument("--muestra-inicio", help="modo prueba: cómo empieza la línea de la frase")
    parser.add_argument("--muestra-json", default="src/data/muestra-voces.json", help="modo prueba: dónde se escribe el listado")
    argumentos = parser.parse_args()
    if argumentos.modo == "prueba":
        if not (argumentos.muestra_archivo and argumentos.muestra_inicio):
            parser.error("La prueba pide --muestra-archivo y --muestra-inicio.")
        asyncio.run(prueba(argumentos.muestra_archivo, argumentos.muestra_inicio, argumentos.muestra_json))
    elif argumentos.voz and re.fullmatch(r"es-[A-Z]{2}-[A-Za-z0-9]+", argumentos.voz):
        asyncio.run(capitulos(argumentos.voz))
    else:
        parser.error("Indicá una voz en español mediante --voz.")
