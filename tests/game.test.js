// Run with node --test. No packages or network access required.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {nextBall, checkTicket} = require('../js/validation');
const rows = ['1 2 3 4 5','6 7 8 9 10','11 12 13 14 15'];
const balls = Array.from({length:90}, (_,i) => i+1);

test('Full game uses every number once and stops', () => {
  const drawn = [];
  for (const n of balls) drawn.push(nextBall(drawn));
  assert.deepEqual(drawn.sort((a,b) => a-b), balls);
  assert.equal(nextBall(drawn), null);
  assert.equal(nextBall([], () => 0), 1);
  assert.equal(nextBall([], () => 0.99999), 90);
});
test('Five scattered hits are not a line', () => {
  assert.equal(checkTicket(rows,[1,3,7,9,15]).lines,0);
});
test('A complete row wins a line, not bingo', () => {
  const result = checkTicket(rows, balls.slice(0,5));
  assert.equal(result.lines,1);
  assert.equal(result.bingo,false);
  assert.equal(result.missing.length,10);
});
test('All three rows are required for bingo', () => {
  assert.equal(checkTicket(rows, balls.slice(0,14)).bingo,false);
  assert.equal(checkTicket(rows, balls.slice(0,15)).bingo,true);
});
test('Reject empty, duplicate, malformed and out of range values', () => {
  for (const row of ['', '1 2 3 4', '1 2 3 4 4', '0 1 2 3 4', '91 1 2 3 4', '1 2 3 4 5e0'])
    assert.equal(checkTicket([row], balls),null);
  assert.equal(checkTicket([rows[0],rows[0]], balls),null);
});
test('All Spanish clips exist', () => {
  for (const clip of [...balls.map(n => 'n-'+n),'test','linea','bingo'])
    assert.ok(fs.statSync(path.join(__dirname,'../audio/es',clip+'.mp3')).size > 1000);
});
test('Page scripts keep the board, history and audio in sync', () => {
  // Minimal DOM adapter checks the scripts in their actual HTML order.
  const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
  const html = read('index.html');
  const element = () => ({
    children:[], style:{}, classList:{toggle(){},add(){},remove(){}},
    append(item){this.children.push(item)}, replaceChildren(){this.children=[]},
    pause(){}, play(){}, addEventListener(){}
  });
  const nodes = Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],element()]));
  const context = vm.createContext({document:{getElementById:id=>nodes[id],createElement:element},confirm:()=>true});
  for (const m of html.matchAll(/<script src="([^"]+)"/g)) vm.runInContext(read(m[1]),context);
  assert.equal(nodes.board.children.length,90);
  for(let i=0;i<90;i++) {
    nodes.draw.onclick();
    assert.equal(nodes.history.children[0].textContent,nodes.ball.textContent);
    assert.equal(nodes.player.src.split('?')[0],'audio/es/n-'+nodes.ball.textContent+'.mp3');
  }
  assert.equal(nodes.history.children.length,10);
  assert.ok(nodes.draw.disabled);
  nodes.reset.onclick();
  assert.equal(nodes.ball.textContent,'?');
});
