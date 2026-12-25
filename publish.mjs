// Publish only a fresh, extracted release folder under the authenticated personal account.
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const run = (binary, ...args) => execFileSync(binary, args, {encoding:'utf8'}).trim();
const git = (...args) => run('git', ...args);
const gh = (...args) => run('gh', ...args);
if (process.argv[2] !== '--public') {
  console.log('Para publicar en tu cuenta personal usa node publish.mjs --public');
  process.exit(0);
}
const user = gh('api','user','--jq','.login');
const repo = user + '/vibebingo';
console.log('Repositorio público: https://github.com/' + repo);
run(process.execPath,'--test');
// Stop before touching an existing checkout or publishing unrelated files.
if (existsSync('.git')) throw Error('Esta carpeta ya contiene un repositorio. Consulta docs/publicar.md.');
for (let d=resolve('..');;d=resolve(d,'..')) {
  if (existsSync(resolve(d,'.git'))) throw Error('Extrae el ZIP fuera de otro repositorio.');
  if (resolve(d,'..')===d) break;
}
git('init','-b','main');
git('add','--','index.html','css','js','audio','tests','docs','LICENSE','README.md','README.en.md','CHANGELOG.md','CONTRIBUTING.md','.gitignore','.nojekyll','publish.mjs');
git('-c','user.name='+user,'-c','user.email='+user+'@users.noreply.github.com','commit','-m','Release VibeBingo 1.0.0');
// Create a new repository only. Never force-push or overwrite a remote.
console.log(gh('repo','create',repo,'--public','--source=.','--remote=origin','--description','Free, open-source 90-ball bingo with a Spanish voice caller. Built entirely through vibe coding with ChatGPT.'));
git('-c','credential.helper=','-c','credential.helper=!gh auth git-credential','push','-u','origin','main');
console.log(gh('api','repos/'+repo+'/pages','-X','POST','-f','source[branch]=main','-f','source[path]=/','--jq','.html_url'));
console.log(gh('release','create','v1.0.0','-R',repo,'--target','main','--title','VibeBingo 1.0.0','--notes-file','CHANGELOG.md'));
