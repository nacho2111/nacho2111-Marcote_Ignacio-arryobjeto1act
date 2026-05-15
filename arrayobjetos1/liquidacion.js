let empleados = [
  { nombre: "Flores Carina",   cat: "A", ant: 8  },
  { nombre: "Garcia Carlos",   cat: "A", ant: 17 },
  { nombre: "Palacios Javier", cat: "B", ant: 9  },
  { nombre: "Pereyra Esteba",  cat: "C", ant: 17 },
  { nombre: "Rios Gisella",    cat: "A", ant: 19 },
  { nombre: "Rodriguez Mirta", cat: "B", ant: 20 },
  { nombre: "Silva Jorge",     cat: "C", ant: 25 },
  { nombre: "Suarez Alberto",  cat: "A", ant: 5  },
  { nombre: "Torres Roxana",   cat: "C", ant: 10 },
  { nombre: "Vila Ana Maria",  cat: "B", ant: 30 }
];

function getSueldoBruto(cat) {
  if (cat == "A") return 1840;
  if (cat == "B") return 1080;
  if (cat == "C") return 2000;
}

function redondear(n) {
  return Math.round(n * 100) / 100;
}

function calcularNeto(bruto, ant) {
  let jub    = redondear(bruto * 0.11);
  let sind   = redondear(bruto * 0.04);
  let obra   = redondear(bruto * 0.03);
  let premio = 0;
  if (ant > 17) premio = 100;
  let neto = redondear(bruto + premio - jub - sind - obra);
  return neto;
}

function mostrarTabla(lista) {
  let html = "<table border='1' cellpadding='6' cellspacing='0'>";
  html += "<tr>";
  html += "<td><b>Empleado</b></td>";
  html += "<td><b>Categoría</b></td>";
  html += "<td><b>Antigüedad</b></td>";
  html += "<td><b>Sueldo Bruto</b></td>";
  html += "<td><b>Jubilación 11%</b></td>";
  html += "<td><b>Sindicato 4%</b></td>";
  html += "<td><b>Obra Social 3%</b></td>";
  html += "<td><b>Premio</b></td>";
  html += "<td><b>Sueldo Neto</b></td>";
  html += "</tr>";

  for (let i = 0; i < lista.length; i++) {
    let e      = lista[i];
    let bruto  = getSueldoBruto(e.cat);
    let jub    = redondear(bruto * 0.11);
    let sind   = redondear(bruto * 0.04);
    let obra   = redondear(bruto * 0.03);
    let premio = 0;
    if (e.ant > 17) premio = 100;
    let neto = redondear(bruto + premio - jub - sind - obra);

    let color = "";
    if (e.ant < 15) color = "class='rojo'";
    if (e.ant > 20) color = "class='azul'";

    html += "<tr " + color + ">";
    html += "<td>" + e.nombre + "</td>";
    html += "<td>" + e.cat + "</td>";
    html += "<td>" + e.ant + " años</td>";
    html += "<td>$ " + bruto + "</td>";
    html += "<td>$ " + jub + "</td>";
    html += "<td>$ " + sind + "</td>";
    html += "<td>$ " + obra + "</td>";
    html += "<td>$ " + premio + "</td>";
    html += "<td>$ " + neto + "</td>";
    html += "</tr>";
  }

  html += "</table>";
  document.getElementById("tabla-body").innerHTML = html;
}

function mostrarTodos() {
  document.getElementById("titulo-tabla").innerHTML = "Todos los empleados";
  document.getElementById("resumen-cat").innerHTML = "";
  mostrarTabla(empleados);
}

function mostrarCatA() {
  document.getElementById("titulo-tabla").innerHTML = "Categoría A";
  document.getElementById("resumen-cat").innerHTML = "";
  let lista = [];
  for (let i = 0; i < empleados.length; i++) {
    if (empleados[i].cat == "A") lista.push(empleados[i]);
  }
  mostrarTabla(lista);
}

function mostrarNetoC() {
  document.getElementById("titulo-tabla").innerHTML = "Sueldo Neto - Categoría C";
  document.getElementById("resumen-cat").innerHTML = "";
  let lista = [];
  for (let i = 0; i < empleados.length; i++) {
    if (empleados[i].cat == "C") lista.push(empleados[i]);
  }
  mostrarTabla(lista);
}

function mostrarCantCat() {
  let contA = 0, contB = 0, contC = 0;
  for (let i = 0; i < empleados.length; i++) {
    if (empleados[i].cat == "A") contA++;
    if (empleados[i].cat == "B") contB++;
    if (empleados[i].cat == "C") contC++;
  }
  document.getElementById("titulo-tabla").innerHTML = "Cantidad por categoría";
  document.getElementById("tabla-body").innerHTML = "";
  document.getElementById("resumen-cat").innerHTML =
    "A: " + contA + "<br>" +
    "B: " + contB + "<br>" +
    "C: " + contC;
}

function mostrarNetos1200() {
  document.getElementById("titulo-tabla").innerHTML = "Empleados con neto > $1200";
  document.getElementById("resumen-cat").innerHTML = "";
  let lista = [];
  for (let i = 0; i < empleados.length; i++) {
    let bruto = getSueldoBruto(empleados[i].cat);
    let neto  = calcularNeto(bruto, empleados[i].ant);
    if (neto > 1200) lista.push(empleados[i]);
  }
  mostrarTabla(lista);
}

function mostrarAnt6() {
  document.getElementById("titulo-tabla").innerHTML = "Antigüedad > 6 años";
  document.getElementById("resumen-cat").innerHTML = "";
  let lista = [];
  for (let i = 0; i < empleados.length; i++) {
    if (empleados[i].ant > 6) lista.push(empleados[i]);
  }
  mostrarTabla(lista);
}

function buscarEmpleado() {
  let nombre = document.getElementById("inp-buscar").value;
  let encontrado = false;

  for (let i = 0; i < empleados.length; i++) {
    if (empleados[i].nombre.toLowerCase() == nombre.toLowerCase()) {
      document.getElementById("titulo-tabla").innerHTML = "Resultado búsqueda";
      document.getElementById("msg-buscar").innerHTML = "";
      document.getElementById("resumen-cat").innerHTML = "";
      mostrarTabla([empleados[i]]);
      encontrado = true;
      break;
    }
  }

  if (!encontrado) {
    document.getElementById("msg-buscar").innerHTML = "No se encontró el empleado.";
    document.getElementById("tabla-body").innerHTML = "";
  }
}

function getCatSeleccionada() {
  let radios = document.getElementsByName("cat");
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) return radios[i].value;
  }
  
}

function agregarEmpleado() {
  let nombre = document.getElementById("inp-nombre").value;
  let cat    = getCatSeleccionada();
  let ant    = parseInt(document.getElementById("inp-ant").value);

  if (nombre == "" || cat == "" || isNaN(ant)) {
    document.getElementById("msg-form").innerHTML = "Completá todos los campos.";
    return;
  }

  empleados.push({ nombre: nombre, cat: cat, ant: ant });

  document.getElementById("msg-form").innerHTML = "";
  limpiarForm();
  mostrarTodos();
}

function limpiarForm() {
  document.getElementById("mi-form").reset();
}

mostrarTodos();
