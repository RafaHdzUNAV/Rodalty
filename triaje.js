// 1. Lista de incidencias detectadas por las cámaras
// Cada incidencia es un objeto con sus datos.
// La fecha va como "año-mes-día hora" para poder ordenarla fácilmente.
const incidencias = [
    { id: 1, carretera: "A-42", km: "30.4", fecha: "2026-11-28 19:04", tipo: "Grieta transversal", nota: 70, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 1 (Bus 27)", imagen: "incidencias/inc01.jpg" },
    { id: 2, carretera: "M-50", km: "14.1", fecha: "2026-11-18 11:30", tipo: "Grieta longitudinal", nota: 46, estado: "Asignada", cuadrilla: "Cuadrilla Oeste", camara: "Cámara 2 (Camión 3)", imagen: "incidencias/inc02.jpg" },
    { id: 3, carretera: "M-30", km: "17.6", fecha: "2026-11-27 14:59", tipo: "Grieta longitudinal", nota: 28, estado: "Reparada", cuadrilla: "Cuadrilla Este", camara: "Cámara 3 (Vehículo 5)", imagen: "incidencias/inc03.jpg" },
    { id: 4, carretera: "A-42", km: "04.3", fecha: "2026-11-25 10:16", tipo: "Grieta longitudinal", nota: 51, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 1 (Bus 27)", imagen: "incidencias/inc04.jpg" },
    { id: 5, carretera: "M-40", km: "31.8", fecha: "2026-11-22 13:32", tipo: "Piel de cocodrilo", nota: 89, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 2 (Camión 3)", imagen: "incidencias/inc05.jpg" },
    { id: 6, carretera: "M-30", km: "22.8", fecha: "2026-11-24 16:14", tipo: "Bache", nota: 76, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 3 (Vehículo 5)", imagen: "incidencias/inc06.jpg" },
    { id: 7, carretera: "A-42", km: "34.7", fecha: "2026-11-27 17:44", tipo: "Grieta longitudinal", nota: 36, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 1 (Bus 27)", imagen: "incidencias/inc07.jpg" },
    { id: 8, carretera: "M-40", km: "38.7", fecha: "2026-11-27 16:06", tipo: "Piel de cocodrilo", nota: 80, estado: "Reparada", cuadrilla: "Cuadrilla Sur", camara: "Cámara 2 (Camión 3)", imagen: "incidencias/inc08.jpg" },
    { id: 9, carretera: "M-30", km: "13.5", fecha: "2026-11-19 14:54", tipo: "Bache", nota: 72, estado: "Asignada", cuadrilla: "Cuadrilla Oeste", camara: "Cámara 3 (Vehículo 5)", imagen: "incidencias/inc09.jpg" },
    { id: 10, carretera: "A-42", km: "15.7", fecha: "2026-11-19 13:57", tipo: "Grieta transversal", nota: 55, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 1 (Bus 27)", imagen: "incidencias/inc10.jpg" },
    { id: 11, carretera: "M-40", km: "18.8", fecha: "2026-11-24 08:02", tipo: "Grieta transversal", nota: 21, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 2 (Camión 3)", imagen: "incidencias/inc11.jpg" },
    { id: 12, carretera: "N-II", km: "17.0", fecha: "2026-11-27 12:35", tipo: "Piel de cocodrilo", nota: 58, estado: "Asignada", cuadrilla: "Cuadrilla Este", camara: "Cámara 3 (Vehículo 5)", imagen: "incidencias/inc12.jpg" },
    { id: 13, carretera: "A-42", km: "39.9", fecha: "2026-11-22 07:04", tipo: "Bache", nota: 83, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 1 (Bus 27)", imagen: "incidencias/inc13.jpg" },
    { id: 14, carretera: "M-50", km: "38.1", fecha: "2026-11-24 11:39", tipo: "Bache", nota: 91, estado: "Asignada", cuadrilla: "Cuadrilla Norte", camara: "Cámara 2 (Camión 3)", imagen: "incidencias/inc14.jpg" },
    { id: 15, carretera: "M-30", km: "14.6", fecha: "2026-11-20 13:24", tipo: "Grieta transversal", nota: 32, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 3 (Vehículo 5)", imagen: "incidencias/inc15.jpg" },
    { id: 16, carretera: "A-42", km: "26.8", fecha: "2026-11-27 17:35", tipo: "Grieta longitudinal", nota: 24, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 1 (Bus 27)", imagen: "incidencias/inc16.jpg" },
    { id: 17, carretera: "M-40", km: "19.0", fecha: "2026-11-21 11:27", tipo: "Bache", nota: 94, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 2 (Camión 3)", imagen: "incidencias/inc17.jpg" },
    { id: 18, carretera: "M-30", km: "23.3", fecha: "2026-11-18 19:26", tipo: "Bache", nota: 86, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 3 (Vehículo 5)", imagen: "incidencias/inc18.jpg" },
    { id: 19, carretera: "A-42", km: "03.7", fecha: "2026-11-27 16:40", tipo: "Bache", nota: 60, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 1 (Bus 27)", imagen: "incidencias/inc19.jpg" },
    { id: 20, carretera: "M-40", km: "20.3", fecha: "2026-11-28 12:38", tipo: "Grieta transversal", nota: 62, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 2 (Camión 3)", imagen: "incidencias/inc20.jpg" },
    { id: 21, carretera: "M-30", km: "03.8", fecha: "2026-11-18 17:01", tipo: "Piel de cocodrilo", nota: 79, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 3 (Vehículo 5)", imagen: "incidencias/inc21.jpg" },
    { id: 22, carretera: "A-42", km: "26.2", fecha: "2026-11-22 16:38", tipo: "Grieta transversal", nota: 43, estado: "Reparada", cuadrilla: "Cuadrilla Este", camara: "Cámara 1 (Bus 27)", imagen: "incidencias/inc22.jpg" },
    { id: 23, carretera: "M-50", km: "14.6", fecha: "2026-11-23 16:16", tipo: "Grieta longitudinal", nota: 41, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 2 (Camión 3)", imagen: "incidencias/inc23.jpg" },
    { id: 24, carretera: "M-30", km: "06.9", fecha: "2026-11-18 16:43", tipo: "Piel de cocodrilo", nota: 67, estado: "Pendiente", cuadrilla: "-", camara: "Cámara 3 (Vehículo 5)", imagen: "incidencias/inc24.jpg" }
];

// Aquí guardamos la incidencia que el usuario ha pulsado con «Ver»
let seleccionada = null;

// 2. Convierte la nota (0-100) en gravedad
function calcularGravedad(nota) {
    if (nota >= 65) {
        return "Crítico";
    } else if (nota >= 40) {
        return "Moderado";
    } else {
        return "Leve";
    }
}

// 3. Color de cada gravedad (rojo, naranja o verde)
function colorGravedad(gravedad) {
    if (gravedad == "Crítico") {
        return "#ef4444";
    } else if (gravedad == "Moderado") {
        return "#f97316";
    } else {
        return "#22c55e";
    }
}

// 4. Ordena la lista según la opción elegida
// sort compara las incidencias de dos en dos (a y b):
// si devuelve un número negativo, a va primero; si es positivo, b va primero.
function ordenarLista(lista, orden) {
    lista.sort(function (a, b) {
        if (orden == "mas-grave") {
            return b.nota - a.nota;
        } else if (orden == "menos-grave") {
            return a.nota - b.nota;
        } else if (orden == "mas-reciente") {
            if (a.fecha < b.fecha) return 1;
            if (a.fecha > b.fecha) return -1;
            return 0;
        } else {
            if (a.fecha < b.fecha) return -1;
            if (a.fecha > b.fecha) return 1;
            return 0;
        }
    });
}

// 5. Función principal: escribe la tabla según los filtros
function mostrarIncidencias() {
    // 5.1 Leemos los filtros
    const gravedad = document.getElementById("filtro-gravedad").value;
    const tipo = document.getElementById("filtro-tipo").value;
    const carretera = document.getElementById("filtro-carretera").value;
    const orden = document.getElementById("orden").value;

    // 5.2 Copiamos la lista y la ordenamos
    const lista = incidencias.slice();
    ordenarLista(lista, orden);

    // 5.3 Recorremos la lista y creamos una fila por cada incidencia que cumpla los filtros
    let filas = "";
    let mostradas = 0;

    for (let i = 0; i < lista.length; i++) {
        const inc = lista[i];
        const gravedadInc = calcularGravedad(inc.nota);

        // Si no cumple un filtro, pasamos a la siguiente
        if (gravedad != "Todas" && gravedadInc != gravedad) continue;
        if (tipo != "Todos" && inc.tipo != tipo) continue;
        if (carretera != "Todas" && inc.carretera != carretera) continue;

        filas += "<tr>" +
            "<td><strong>" + inc.id + "</strong></td>" +
            "<td>" + inc.carretera + " Km " + inc.km + "</td>" +
            "<td><span class='badge-dano'>" + inc.tipo + "</span></td>" +
            "<td style='color: " + colorGravedad(gravedadInc) + "; font-weight: 700;'>" + gravedadInc + " (" + inc.nota + ")</td>" +
            "<td>" + inc.estado + "</td>" +
            "<td><button type='button' class='btn-camara' onclick='verIncidencia(" + inc.id + ")'>Ver</button></td>" +
            "</tr>";
        mostradas++;
    }

    // 5.4 Escribimos las filas y el número de incidencias mostradas
    document.getElementById("cuerpo-tabla").innerHTML = filas;
    document.getElementById("texto-mostradas").textContent = mostradas + " mostradas";

    contarCriticas();
}

// 6. Cuenta las incidencias críticas que siguen pendientes
function contarCriticas() {
    let criticas = 0;
    for (let i = 0; i < incidencias.length; i++) {
        if (calcularGravedad(incidencias[i].nota) == "Crítico" && incidencias[i].estado == "Pendiente") {
            criticas++;
        }
    }
    document.getElementById("texto-criticas").textContent = "● " + criticas + " CRÍTICAS SIN ASIGNAR";
}

// 7. Al pulsar «Ver»: muestra la imagen y los datos de esa incidencia
function verIncidencia(id) {
    // Buscamos la incidencia con ese id
    for (let i = 0; i < incidencias.length; i++) {
        if (incidencias[i].id == id) {
            seleccionada = incidencias[i];
        }
    }

    // Imagen y texto debajo de la imagen
    document.getElementById("foto-incidencia").src = seleccionada.imagen;
    document.getElementById("info-foto").textContent =
        seleccionada.camara + " - " + seleccionada.carretera + " Km " + seleccionada.km;

    // Datos de la caja de abajo
    document.getElementById("resultado-incidencia").textContent = "ID " + seleccionada.id + " (" + seleccionada.tipo + ")";
    document.getElementById("resultado-nota").textContent = seleccionada.nota + " - " + calcularGravedad(seleccionada.nota);
    document.getElementById("resultado-fecha").textContent = seleccionada.fecha;
    document.getElementById("resultado-estado").textContent = seleccionada.estado + " - " + seleccionada.cuadrilla;
    document.getElementById("mensaje").textContent = "Elige una cuadrilla y pulsa «Asignar cuadrilla».";
}

// 8. Al pulsar «Asignar cuadrilla»
function asignarCuadrilla() {
    // Si no se ha elegido ninguna incidencia, avisamos
    if (seleccionada == null) {
        document.getElementById("mensaje").textContent = "Primero pulsa «Ver» en una incidencia de la tabla.";
        return;
    }

    // Si ya está reparada, no se puede asignar
    if (seleccionada.estado == "Reparada") {
        document.getElementById("mensaje").textContent = "Esta incidencia ya está reparada.";
        return;
    }

    // Cambiamos sus datos, volvemos a escribir todo y avisamos
    seleccionada.estado = "Asignada";
    seleccionada.cuadrilla = document.getElementById("cuadrilla").value;

    mostrarIncidencias();
    verIncidencia(seleccionada.id);
    document.getElementById("mensaje").textContent =
        "Incidencia " + seleccionada.id + " enviada a " + seleccionada.cuadrilla + ".";
}

// 9. Al abrir la página escribimos la tabla por primera vez
mostrarIncidencias();
