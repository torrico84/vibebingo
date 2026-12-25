// Use a single media element and prerecorded Spanish clips, independent of OS voices.
const player=document.getElementById('player');
let playbackSequence=0;
function stopVoice(){
  playbackSequence++;
  player.pause();
  player.currentTime=0;
}
function speak(clip){
  if(!voiceEnabled)return;
  const sequence=++playbackSequence;
  player.pause();
  player.src='audio/es/'+clip+'.mp3?v=2';
  player.currentTime=0;
  player.volume=1;
  $('audioStatus').textContent='Reproduciendo locución…';
  // Calling play directly from the first button press unlocks audio on mobile.
  const playing=player.play();
  if(playing)playing.then(()=>{
  if(sequence===playbackSequence)$('audioStatus').textContent='Locutor en español';
}).catch(()=>{
  if(sequence===playbackSequence)$('audioStatus').textContent='No se ha podido reproducir. Pulsa Probar sonido y sube el volumen multimedia.';
});
}
player.addEventListener('error',()=>{
  $('audioStatus').textContent='Error al cargar el audio. Comprueba la conexión e inténtalo otra vez.';
});
function announce(n){speak('n-'+n);
}
