"""Genera los MP3 locales con las voces en línea de Microsoft Edge."""

import argparse
import asyncio
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from tempfile import NamedTemporaryFile

import edge_tts


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public" / "audio"
MUESTRA = "Para resumir, diremos que"


class Parrafos(HTMLParser):
    def __init__(self):
        super().__init__()
        self.textos = {}

    def handle_starttag(self, tag, attrs):
        atributos = dict(attrs)
        if tag in {"p", "li"} and "data-lectura-id" in atributos:
            self.textos[atributos["data-lectura-id"]] = atributos["data-lectura-texto"]


async def grabar(trabajos):
    limite = asyncio.Semaphore(8)

    async def grabar_uno(voz, texto, destino):
        async with limite:
            if destino.is_file() and destino.stat().st_size > 0:
                return
            destino.parent.mkdir(parents=True, exist_ok=True)
            for intento in range(3):
                with NamedTemporaryFile(dir=destino.parent, suffix=".tmp", delete=False) as archivo:
                    temporal = Path(archivo.name)
                try:
                    await edge_tts.Communicate(texto, voz).save(str(temporal))
                    temporal.replace(destino)
                    print(destino.relative_to(ROOT), flush=True)
                    return
                except Exception:
                    if intento == 2:
                        raise
                finally:
                    temporal.unlink(missing_ok=True)
                await asyncio.sleep(2 ** intento)

    resultados = await asyncio.gather(
        *(grabar_uno(*trabajo) for trabajo in trabajos), return_exceptions=True
    )
    errores = [
        f"{destino.name}: {resultado}"
        for (_, _, destino), resultado in zip(trabajos, resultados)
        if isinstance(resultado, Exception)
    ]
    if errores:
        raise SystemExit("\n".join(errores))


async def prueba():
    capitulo = ROOT / "src" / "content" / "capitulos" / "el-centro-y-el-desarrollo.mdx"
    muestra = next(
        linea.replace("*", "")
        for linea in capitulo.read_text(encoding="utf-8").splitlines()
        if linea.startswith(MUESTRA)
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
    (ROOT / "src" / "data" / "muestra-voces.json").write_text(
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
    for pagina in sorted((ROOT / "dist").glob("*/*/index.html")):
        parrafos.feed(pagina.read_text(encoding="utf-8"))
    if not parrafos.textos:
        raise SystemExit("No se encontraron párrafos. Ejecutá pnpm build primero.")
    print(f"{len(parrafos.textos)} párrafos con {voz}", flush=True)
    await grabar([
        (voz, texto, PUBLIC / "lectura" / voz / f"{identificador}.mp3")
        for identificador, texto in parrafos.textos.items()
    ])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("modo", choices=["prueba", "capitulos"])
    parser.add_argument("--voz")
    argumentos = parser.parse_args()
    if argumentos.modo == "prueba":
        asyncio.run(prueba())
    elif argumentos.voz and re.fullmatch(r"es-[A-Z]{2}-[A-Za-z0-9]+", argumentos.voz):
        asyncio.run(capitulos(argumentos.voz))
    else:
        parser.error("Indicá una voz en español mediante --voz.")
