const menuBtn = document.getElementById("menuBtn");

const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("active");

});

const puzzle=document.getElementById("puzzle");
const startBtn=document.getElementById("startBtn");
const message=document.getElementById("message");

const pieces=[];

function createPuzzle(){

puzzle.innerHTML="";
pieces.length=0;

for(let i=0;i<9;i++){

const piece=document.createElement("div");

piece.className="piece";

piece.draggable=true;

piece.dataset.index=i;

piece.style.backgroundPosition=`
${-(i%3)*110}px
${-Math.floor(i/3)*110}px`;

pieces.push(piece);

}

shuffle(pieces);

pieces.forEach(p=>puzzle.appendChild(p));

dragEvents();

message.innerHTML="Completa el rompecabezas";

startBtn.disabled=true;

}

function shuffle(array){

for(let i=array.length-1;i>0;i--){

let j=Math.floor(Math.random()*(i+1));

[array[i],array[j]]=[array[j],array[i]];

}

}

let dragged=null;

function dragEvents(){

const all=document.querySelectorAll(".piece");

all.forEach(piece=>{

piece.addEventListener("dragstart",()=>{

dragged=piece;

});

piece.addEventListener("dragover",e=>{

e.preventDefault();

});

piece.addEventListener("drop",()=>{

const clone=dragged.cloneNode(true);

const clone2=piece.cloneNode(true);

dragged.replaceWith(clone2);

piece.replaceWith(clone);

dragEvents();

checkWin();

});

});

}

function checkWin(){

const current=[...document.querySelectorAll(".piece")];

let ok=true;

current.forEach((p,i)=>{

if(Number(p.dataset.index)!==i){

ok=false;

}

});

if(ok){

message.innerHTML="¡Lo lograste! tu pro";

startBtn.disabled=false;

startBtn.innerHTML="Jugar otra vez";

}

}

startBtn.onclick=createPuzzle;