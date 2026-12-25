'use strict';
// Store the active game in this browser so accidental reloads do not lose it.
const $=id=>document.getElementById(id);
let drawn=[], timer=null, voiceEnabled=true;
try { const stored=JSON.parse(localStorage.getItem('family-bingo-v1')||'[]');
  if(Array.isArray(stored)&&stored.every(n=>Number.isInteger(n)&&n>=1&&n<=90)&&new Set(stored).size===stored.length)drawn=stored; }catch{}
const all=Array.from({length:90},(_,i)=>i+1);
const tiles=all.map(n=>{const el=document.createElement('div');
  el.className='num';
  el.textContent=n;
  $('board').append(el);
  return el;
});
$('testVoice').onclick=()=>{
  voiceEnabled=true;
  $('voice').textContent='Voz activada';
  $('voice').setAttribute('aria-pressed','true');
  speak('test');
};
function render(){
  
  const last=drawn.at(-1), hits=new Set(drawn);
  $('ball').textContent=last??'?';
  $('count').textContent=drawn.length+' de 90 bolas';
  $('progress').style.width=drawn.length/90*100+'%';
  $('repeat').disabled=!last;
  $('draw').disabled=drawn.length===90;
  $('auto').disabled=drawn.length===90;
  tiles.forEach((tile,i)=>{tile.classList.toggle('hit',hits.has(i+1));
  tile.classList.toggle('last',i+1===last);
});
  $('history').replaceChildren();
  for(const n of drawn.slice(-10).reverse()){const s=document.createElement('span');
  s.textContent=n;
  $('history').append(s);
}
  if(!drawn.length)$('history').textContent='Aún no hay bolas';
  try{localStorage.setItem('family-bingo-v1',JSON.stringify(drawn));
}catch{}
}
// Draw uniformly from the remaining balls, with no possible duplicates.
function draw(){
  const n=nextBall(drawn);
  if(n===null){stop();
  return;
}
  drawn.push(n);
  render();
  $('ball').classList.remove('pop');
  void $('ball').offsetWidth;
  $('ball').classList.add('pop');
  $('result').style.display='none';
  announce(n);
  if(drawn.length===90)stop();
}
function stop(){
  if(timer!==null)clearInterval(timer);
  timer=null;
  $('auto').textContent='▶ Automático';
}
function start(){
  if(drawn.length===90)return;
  draw();
  if(drawn.length<90){timer=setInterval(draw,Number($('interval').value)*1000);
  $('auto').textContent='⏸ Pausar';
}}
$('draw').onclick=()=>{
  stop();
  draw();
};
  $('repeat').onclick=()=>{
  if(drawn.length)announce(drawn.at(-1));
};
$('auto').onclick=()=>timer===null?start():stop();
$('interval').onchange=()=>{
  if(timer!==null){clearInterval(timer);
  timer=setInterval(draw,Number($('interval').value)*1000);
}};
$('voice').onclick=()=>{
  voiceEnabled=!voiceEnabled;
  $('voice').textContent=voiceEnabled?'Voz activada':'Voz silenciada';
  $('voice').setAttribute('aria-pressed',String(voiceEnabled));
  if(voiceEnabled)speak('test');
  else stopVoice();
};
$('reset').onclick=()=>{
  if(drawn.length&&!confirm('¿Empezar una nueva partida y borrar las bolas extraídas?'))return;
  stop();
  stopVoice();
  drawn=[];
  render();
  $('result').style.display='none';
};
$('clear').onclick=()=>{
  $('ticket').reset();
  $('result').style.display='none';
};
$('ticket').onsubmit=e=>{e.preventDefault();
  stop();
  const ticket = checkTicket([1,2,3].map(i => $('row'+i).value), drawn);
  const result = $('result');
  result.style.display = 'block';
  result.className = 'result';
  if (!ticket) {
    result.textContent = 'Introduce cinco números distintos por fila, del 1 al 90, sin repetirlos.';
    result.classList.add('bad');
    return;
  }
  const {nums, missing, lines, bingo} = ticket;
  const msg = bingo ? '¡BINGO!' : lines ? '¡LÍNEA!' : 'Todavía no hay premio.';
  result.textContent=msg+' '+(nums.length-missing.length)+' de '+nums.length+' acertados.'+(missing.length?' Pendientes: '+missing.join(', ')+'.':'');
  if(lines){result.classList.add('good');
  speak(msg==='¡BINGO!'?'bingo':'linea');
}else result.classList.add('bad');
};
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(drawn.join(', '));
  $('copyStatus').textContent='Bolas copiadas.';
}catch{$('copyStatus').textContent='Bolas extraídas: '+drawn.join(', ');
}};
render();
