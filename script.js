
let slide=0;

if(localStorage.getItem("usuarioActivo")){
document.getElementById("loginScreen").style.display="none";
document.getElementById("app").style.display="block";
}

function entrar(){

let usuario=document.getElementById("usuario").value.trim();
let grado=document.getElementById("grado").value;

if(usuario!=="" && grado!==""){

let lista=JSON.parse(localStorage.getItem("listaEstudiantes")) || [];
let fecha=new Date();
let codigo="EST"+Math.floor(Math.random()*99999);

lista.push({
nombre:usuario,
grado:grado,
fecha:fecha.toLocaleDateString(),
hora:fecha.toLocaleTimeString(),
codigo:codigo
});

localStorage.setItem("listaEstudiantes", JSON.stringify(lista));
localStorage.setItem("usuarioActivo", usuario);

document.getElementById("loginScreen").style.display="none";
document.getElementById("app").style.display="block";

}

}

function cerrarSesion(){
localStorage.removeItem("usuarioActivo");
location.reload();
}

function mostrarContenido(materia){

let nombres={
matematicas:"📐 Matemáticas",
ciencias:"🧪 Ciencias",
historia:"🏛 Historia",
ingles:"🌍 Inglés",
fisica:"⚡ Física",
informatica:"💻 Informática"
};

let guia=localStorage.getItem("guia_"+materia);

if(guia){
document.getElementById("resultado").innerHTML=`
<h2>${nombres[materia]}</h2>
<a href="${guia}" target="_blank">Descargar PDF</a>
`;
}else{
document.getElementById("resultado").innerHTML=`<h2>${nombres[materia]}</h2><p>No hay guía disponible</p>`;
}

}

function filtrarMaterias(){
let input=document.getElementById("buscador").value.toLowerCase();
let cards=document.querySelectorAll(".card");

cards.forEach(card=>{
card.style.display=
card.textContent.toLowerCase().includes(input) ? "flex":"none";
});
}

function abrirAdmin(){
if(document.getElementById("claveAdmin").value==="admin123"){
document.getElementById("adminContenido").style.display="block";
mostrarEstudiantes();
}
}

function mostrarEstudiantes(){

let lista=JSON.parse(localStorage.getItem("listaEstudiantes")) || [];
document.getElementById("contador").innerHTML=`Total estudiantes: ${lista.length}`;

let cursos={};

lista.forEach(est=>{
cursos[est.grado]=(cursos[est.grado]||0)+1;
});

document.getElementById("estadisticas").innerHTML=
Object.entries(cursos).map(([grado,total])=>`<p>${grado}: ${total}</p>`).join("");

renderLista(lista);

}

function renderLista(lista){
document.getElementById("listaEstudiantes").innerHTML=
lista.map((est,index)=>
`<div class="estudianteCard">
<p>${est.nombre}</p>
<p>${est.grado}</p>
<p>${est.fecha}</p>
<p>${est.hora}</p>
<p>${est.codigo}</p>
<button onclick="eliminar(${index})">Eliminar</button>
</div>`
).join("");
}

function eliminar(index){

let lista=JSON.parse(localStorage.getItem("listaEstudiantes")) || [];
lista.splice(index,1);
localStorage.setItem("listaEstudiantes", JSON.stringify(lista));
mostrarEstudiantes();

}

function filtrarCurso(){

let filtro=document.getElementById("filtroCurso").value;
let lista=JSON.parse(localStorage.getItem("listaEstudiantes")) || [];
let filtrado=lista.filter(est=>est.grado.includes(filtro));
renderLista(filtrado);

}

function exportarDatos(){

let lista=JSON.parse(localStorage.getItem("listaEstudiantes")) || [];
let texto=JSON.stringify(lista,null,2);

let blob=new Blob([texto],{type:"text/plain"});
let a=document.createElement("a");

a.href=URL.createObjectURL(blob);
a.download="estudiantes.txt";
a.click();

}

function subirGuia(){

let archivo=document.getElementById("guiaFile").files[0];
let materia=document.getElementById("materiaAdmin").value;

if(archivo){

let url=URL.createObjectURL(archivo);
localStorage.setItem("guia_"+materia,url);

}

}

function moverSlide(direccion){

const slides=document.getElementById("slides");
const total=slides.children.length;

slide+=direccion;

if(slide<0) slide=total-1;
if(slide>=total) slide=0;

slides.style.transform=`translateX(-${slide*100}%)`;

}

let toquesLogo=0;

document.getElementById("logoSecreto").addEventListener("click",function(){

toquesLogo++;

if(toquesLogo>=5){
document.getElementById("adminPanel").style.display="block";
toquesLogo=0;
}

setTimeout(()=>{
toquesLogo=0;
},2000);

});