# VibeBingo

*Just press play and let the numbers roll.*

[Español](README.md) · [Play online](https://bingo-familiar-con-voz.harmoniousavocet4096.chatgpt.site)

A browser game for paper tickets, with a Spanish caller, 90 balls drawn without replacement and a ten-ball history above the board. The interface and recordings are in Spanish. No build, player accounts or API keys are needed.

## How the game was made

VibeBingo was built entirely through *vibe coding*. Luis defined the rules, layout and how the caller should work. ChatGPT wrote all the code and refined it based on Luis’s feedback during playtesting.

## How to play

Unzip the project and open `index.html`. Keep the folders together. Test the speaker with **Probar sonido del locutor**. Draw manually or start **Automático** at 5, 8, 12 or 15 second intervals. Pause to check a claim. Enter five space-separated numbers per row, one row for a line or all three for bingo. Compare the entries with the paper ticket.

Progress is saved in browser storage when available and is specific to the device and origin. For local HTTP use `python3 -m http.server 8000 --bind 127.0.0.1`. Run `node --test` with Node 20 or newer. To host a public copy, publish the repository root from the main branch in GitHub Pages settings.

Code and docs use the [MIT license](LICENSE). The Spanish audio is AI-generated, edited, and offered separately under [CC BY 4.0](audio/LICENSE.txt) to the extent rights apply. See [audio credits](audio/README.md) and [contributing](CONTRIBUTING.md).
