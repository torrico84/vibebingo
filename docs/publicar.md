# Publicar en GitHub

Extrae el ZIP en una carpeta nueva fuera de otros repositorios. Necesitas Git, Node.js 20 o posterior y [GitHub CLI](https://cli.github.com/). Abre una terminal en la carpeta que contiene `index.html`.

```bash
# Sign in and verify the active account before publishing.
gh auth login --hostname github.com --web --git-protocol https
gh api user --jq .login
# Run tests and publish a new public repository, Pages site and release.
node publish.mjs --public
```

El comando publica en la cuenta personal activa con el nombre `vibebingo`. Revisa la carpeta antes de ejecutarlo. No añade paquetes ni requiere claves de OpenAI. Si ya existe un repositorio con ese nombre, no lo sobrescribe.

Si falla después de crear el repositorio, revisa primero GitHub. Si falta la rama, ejecuta `gh auth setup-git` y `git push -u origin main` desde esa carpeta. Si falta la web, abre Settings → Pages → Deploy from a branch → main → / (root) → Save. Si falta la versión, ejecuta `gh release create v1.0.0 --target main --title "VibeBingo 1.0.0" --notes-file CHANGELOG.md` desde la carpeta conectada al repositorio.

Para hacerlo manualmente crea un repositorio público vacío, sube el contenido de la carpeta a la raíz de main y activa Pages como se indica arriba. Cuando la web esté disponible, puedes actualizar el enlace de los dos README para que apunte a tu copia.
