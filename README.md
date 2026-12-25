# VibeBingo

🎱 A free, open-source, voice-enabled 90-ball bingo game. Play anywhere, no installation required. Built entirely through vibe coding with ChatGPT.

[English](README.en.md) · [Jugar en el navegador](https://bingo-familiar-con-voz.harmoniousavocet4096.chatgpt.site) · [Publicar tu propia copia](docs/publicar.md)

Bingo de 90 bolas para jugar con cartones de papel. El locutor canta cada número en español y las diez últimas bolas aparecen encima del tablero. Funciona sin servidor, sin cuentas de jugador y sin claves de API.

## Cómo se creó el juego

VibeBingo se desarrolló íntegramente mediante *vibe coding*. Luis definió las reglas, el diseño y el funcionamiento del locutor. ChatGPT escribió todo el código y lo fue ajustando según las indicaciones de Luis durante las partidas de prueba.

## Jugar

1. Descarga y descomprime el proyecto. Abre `index.html` manteniendo la carpeta `audio` junto al archivo.
2. Pulsa **Probar sonido del locutor** y ajusta el volumen.
3. Pulsa **Sacar y cantar bola** o elige el modo automático cada 5, 8, 12 o 15 segundos.
4. Si alguien canta línea o bingo, pausa el juego. Escribe cinco números por fila separados por espacios. Para una línea basta una fila. Para bingo introduce las tres.
5. Pulsa **Comprobar línea o bingo**. El juego indica qué números faltan. Comprueba que coincidan con el cartón de papel.

El navegador intenta guardar la partida en este dispositivo. El historial no se comparte entre dispositivos. Al cambiar de dirección web puedes empezar con el tablero vacío. Si el navegador restringe archivos locales, sirve la carpeta con `python3 -m http.server 8000 --bind 127.0.0.1` y abre http://127.0.0.1:8000.

## Desarrollo

El HTML carga CSS y JavaScript sin compilación. La interfaz está en `js/bingo.js`, las reglas en `js/validation.js` y la reproducción en `js/audio.js`. Ejecuta `node --test` con Node 20 o posterior. Consulta [cómo contribuir](CONTRIBUTING.md) y el [historial](CHANGELOG.md).

## Licencias

Código y documentación bajo [MIT](LICENSE). Las 93 locuciones en español se generaron con IA y se editaron para el juego. Se ofrecen por separado bajo [CC BY 4.0](audio/LICENSE.txt) en la medida en que existan derechos aplicables. Consulta los [créditos y condiciones de uso del audio](audio/README.md).
