const menuBtn = document.getElementById("menuBtn");

const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("active");

});

const notas=[
"Eres una niña tan extraordinaria, tu linda sonrisa alegra mi existencia.",
"Mi lugar favorito siempre será estar contigo.",
"Tienes los ojitos más bonitos que he visto.",
"Si volviera a empezar mi vida, volvería a elegir conocerte.",
"No importa qué tan pesado sea mi día, un mensaje tuyo siempre calma todo.",
"Gracias por enseñarme que amar también significa sentir paz.",
"Mi corazón sigue amándote locamente todos los días.",
"Ojalá nunca olvides lo mucho que te amo.",
"Eres con quien quiero comenzar a formar un hogar.",
"Amo escuchar tu bonita risita.",
"Verte feliz me hace sentir muy feliz a mí.",
"Cada que pienso en el futuro no puedo evitar incluirte en él.",
"Contigo entendí que el amor también puede sentirse tranquilo.",
"Gracias por confiar en mí con todo tu corazón.",
"Amo cada versión de ti, incluso la que a veces duda de sí misma.",
"No cambies esa forma tan bonita tuya de ser.",
"Ojalá puedas verte desde la manera que yo te veo.",
"Cada día me enamoro más de ti.",
"Prometo seguir cuidando el corazón que un día decidiste confiarme.",
"Entre todas mis personas favoritas, siempre vas a estar tú... y un poquito después Los Santos Bravos.",
"A veces pienso en ti... y sin darme cuenta ya estoy sonriendo.",
"Qué bonito ha sido crecer y aprender contigo.",
"Si pudiera pedir un deseo, desearía poder curar tu bello corazoncito.",
"Todas las canciones cool me hablan de ti.",
"Espero que nunca pienses que no mereces ser amada porque claramente mereces."
];

const fondos=[
"./src/notita1.png",
"./src/notita2.png",
"./src/notita3.png"
];

const texto=document.getElementById("noteText");
const imagen=document.getElementById("noteImage");
const boton=document.getElementById("newNote");

let ultimaNota=-1;
let ultimoFondo=-1;

boton.addEventListener("click",()=>{

let nota;
do{
nota=Math.floor(Math.random()*notas.length);
}while(nota===ultimaNota);

ultimaNota=nota;
texto.textContent=notas[nota];

let fondo;
do{
fondo=Math.floor(Math.random()*fondos.length);
}while(fondo===ultimoFondo);

ultimoFondo=fondo;
imagen.src=fondos[fondo];

imagen.animate([
{transform:"scale(.9) rotate(-2deg)",opacity:.5},
{transform:"scale(1) rotate(0deg)",opacity:1}
],{
duration:300
});

});