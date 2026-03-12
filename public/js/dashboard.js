const API = "/api/tarea";

const contenido = document.getElementById("contenido");


/* =========================
OBTENER TODAS LAS TAREAS
=========================*/

async function cargarTareas(){

const res = await fetch(API);
const tareas = await res.json();

let html = `
<h2>Lista de tareas</h2>

<table>

<tr>
<th>Titulo</th>
<th>Descripcion</th>
<th>Acciones</th>
</tr>
`;

tareas.forEach(t =>{

html += `
<tr>

<td>${t.titulo || ""}</td>
<td>${t.descripcion || ""}</td>
<td>${t.estado || ""}</td>
<td>${t.fecha_asignacion || ""}</td>

<td>

<button onclick="editar('${t._id}')">Editar</button>

<button class="delete" onclick="eliminar('${t._id}')">
Eliminar
</button>

</td>

</tr>
`;

});

html += "</table>";

contenido.innerHTML = html;

}



/* =========================
FORMULARIO CREAR
=========================*/

function formCrear(){

contenido.innerHTML = `

<h2>Nueva tarea</h2>

<form id="crearForm">

<input type="text" name="titulo" placeholder="Titulo" required>

<br><br>

<textarea name="descripcion" placeholder="Descripcion"></textarea>

<br><br>

<button>Guardar</button>

</form>

`;

const form = document.getElementById("crearForm");

form.addEventListener("submit", async e =>{

e.preventDefault();

const data = Object.fromEntries(new FormData(form));

await fetch(API,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(data)

});

cargarTareas();

});

}



/* =========================
ELIMINAR TAREA
=========================*/

async function eliminar(id){

if(!confirm("Eliminar tarea?")) return;

await fetch(API + "/" + id,{
method:"DELETE"
});

cargarTareas();

}



/* =========================
EDITAR TAREA
=========================*/

async function editar(id){

const res = await fetch(API + "/" + id);
const tarea = await res.json();

contenido.innerHTML = `

<h2>Editar tarea</h2>

<form id="editForm">

<input type="text" name="titulo" value="${tarea.titulo}">

<br><br>

<input type="text" name="estado" value="${tarea.estado}">

<br><br>

<textarea name="descripcion">${tarea.descripcion || ""}</textarea>

<br><br>

<button>Actualizar</button>

</form>

`;

const form = document.getElementById("editForm");

form.addEventListener("submit", async e =>{

e.preventDefault();

const data = Object.fromEntries(new FormData(form));

await fetch(API + "/" + id,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(data)

});

cargarTareas();

});

}



/* =========================
CARGA INICIAL
=========================*/

cargarTareas();