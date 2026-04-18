// fecha actual
const fecha = new Date();

const meses = [
  "enero","febrero","marzo","abril","mayo","junio",
  "julio","agosto","septiembre","octubre","noviembre","diciembre"
];

document.getElementById("titulo").innerText =
  `Presupuesto de ${meses[fecha.getMonth()]} ${fecha.getFullYear()}`;


// datos que usuario ingresa 
let ingresos = [];
let egresos = [];


// comienza funcion agregar 
function agregarTransaccion() {
  const tipo = document.getElementById("tipo").value;
  const descripcion = document.getElementById("descripcion").value;
  const monto = parseFloat(document.getElementById("monto").value);

  if (descripcion === "" || isNaN(monto) || monto <= 0) {
    alert("Datos inválidos");
    return;
  }

  const transaccion = { descripcion, monto };

  if (tipo === "ingreso") {
    ingresos.push(transaccion);
  } else {
    egresos.push(transaccion);
  }

  actualizarUI();

document.getElementById("descripcion").value = "";
document.getElementById("monto").value = "";

}


// funcion para hacer los calculos 
function totalIngresos() {
  return ingresos.reduce((t, i) => t + i.monto, 0);
}

function totalEgresos() {
  return egresos.reduce((t, i) => t + i.monto, 0);
}

function calcularPorcentaje() {
  const ingresosTotal = totalIngresos();
  const egresosTotal = totalEgresos();

  if (ingresosTotal === 0) return 0;

  return ((egresosTotal * 100) / ingresosTotal).toFixed(2);
}


// actualiza pantalla 
function actualizarUI() {
  const ingresosTotal = totalIngresos();
  const egresosTotal = totalEgresos();
  const presupuesto = ingresosTotal - egresosTotal;

  document.getElementById("ingresos").innerText = ingresosTotal.toFixed(2);
  document.getElementById("egresos").innerText = egresosTotal.toFixed(2);
  document.getElementById("presupuesto").innerText = presupuesto.toFixed(2);
  document.getElementById("porcentaje").innerText = calcularPorcentaje() + "%";

  mostrarListas();
}

//comentario prueba
// muestra las listas 
function mostrarListas() {
  const listaIng = document.getElementById("listaIngresos");
  const listaEgr = document.getElementById("listaEgresos");

  listaIng.innerHTML = "";
  listaEgr.innerHTML = "";

  ingresos.forEach(item => {
    listaIng.innerHTML += `
      <li class="list-group-item">
        ${item.descripcion}
        <span class="ingreso">+ ${item.monto.toFixed(2)}</span>
      </li>
    `;
  });

  egresos.forEach(item => {
    const porcentaje = totalIngresos() === 0
      ? 0
      : ((item.monto * 100) / totalIngresos()).toFixed(2);

    listaEgr.innerHTML += `
      <li class="list-group-item">
        ${item.descripcion}
        <div>
          <span class="egreso">- ${item.monto.toFixed(2)}</span>
          <span class="badge bg-dark">${porcentaje}%</span>
        </div>
      </li>
    `;
  });
}


// funcion de las tabs
function mostrarTab(tab, btn) {
  document.getElementById("listaIngresos").classList.toggle("d-none", tab !== "ingresos");
  document.getElementById("listaEgresos").classList.toggle("d-none", tab !== "egresos");

  document.querySelectorAll(".nav-link").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function borrarTodo() {
  ingresos = [];
  egresos = [];

  actualizarUI();
}