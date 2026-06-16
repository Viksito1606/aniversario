const menuBtn=document.getElementById("menuBtn");
const sidebar=document.getElementById("sidebar");

menuBtn.addEventListener("click",()=>{
sidebar.classList.toggle("active");
});

const gameArea=document.getElementById("gameArea");
const basket=document.getElementById("basket");
const scoreText=document.getElementById("score");
const messageBox=document.getElementById("messageBox");
const gameButton=document.getElementById("gameButton");

let score=0;
let playing=false;
let fallSpeed=5;
let gameInterval=null;

const messages=[
{score:10,text:"¿Hola, sabes que te amo mucho?"},
{score:20,text:"Cada llamadita a tu lado me alegra mi vida"},
{score:35,text:"Me encantan esos labios tan preciosos que tu tienes"},
{score:50,text:"Apoco si muy pro, yo nuv"},
{score:70,text:"Eres una chica tan preciosa, me gustas mucho"},
{score:90,text:"Quiero casarme contigo, ¿nos casamos a escondidas si o k?"},
{score:100,text:"Irala apoco si muy pro, te amo demasiado"}
];

function startGame(){
score=0;
fallSpeed=5;
playing=true;

scoreText.textContent="0 / 100";
messageBox.textContent="¡Atrapa todos los corazones!";

document.querySelectorAll(".heart").forEach(h=>h.remove());

gameButton.textContent="Jugando...";
gameButton.disabled=true;

clearInterval(gameInterval);
gameInterval=setInterval(createHeart,650);
}

function endGame(){
playing=false;
clearInterval(gameInterval);

document.querySelectorAll(".heart").forEach(h=>h.remove());

gameArea.classList.add("shake");

setTimeout(()=>{
gameArea.classList.remove("shake");
},350);

messageBox.textContent="Se escapó un corazón nono...";

gameButton.disabled=false;
gameButton.textContent="Volver a intentar ¿nuv?";
}

function winGame(){
playing=false;
clearInterval(gameInterval);

document.querySelectorAll(".heart").forEach(h=>h.remove());

messageBox.textContent="Mi niña la mas pro de todo el world sisi";

gameButton.disabled=false;
gameButton.textContent="¿Volver a jugar?";
}

gameButton.addEventListener("click",startGame);

gameArea.addEventListener("mousemove",e=>{
const rect=gameArea.getBoundingClientRect();
let x=e.clientX-rect.left;
x=Math.max(45,Math.min(gameArea.offsetWidth-45,x));
basket.style.left=x+"px";
});

gameArea.addEventListener("touchmove",e=>{
const rect=gameArea.getBoundingClientRect();
let x=e.touches[0].clientX-rect.left;
x=Math.max(45,Math.min(gameArea.offsetWidth-45,x));
basket.style.left=x+"px";
});

function createHeart(){
if(!playing)return;

const heart=document.createElement("div");
heart.className="heart";
heart.innerHTML='<img src="img/corazonlila.gif">';
heart.style.left=Math.random()*(gameArea.offsetWidth-50)+"px";
heart.style.top="-60px";

gameArea.appendChild(heart);

let y=-60;
const speed=fallSpeed+Math.random();

const move=setInterval(()=>{

if(!playing){
clearInterval(move);
heart.remove();
return;
}

y+=speed;
heart.style.top=y+"px";

const heartRect=heart.getBoundingClientRect();
const basketRect=basket.getBoundingClientRect();

if(
heartRect.bottom>=basketRect.top &&
heartRect.left<basketRect.right &&
heartRect.right>basketRect.left
){

score++;
scoreText.textContent=`${score} / 100`;

heart.remove();
clearInterval(move);

messages.forEach(msg=>{
if(score===msg.score){
messageBox.textContent=msg.text;
}
});

if(score%15===0){
fallSpeed+=0.2;
}

if(score>=100){
winGame();
}

return;
}

if(y>gameArea.offsetHeight){
heart.remove();
clearInterval(move);
endGame();
}

},16);
}