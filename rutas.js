// 1. Base de datos de coordenadas y costos por ID
const incidencias = {
    "101": { lat: 40.4168, lon: -3.7038, costo: 450 },
    "102": { lat: 41.3851, lon: 2.1734,  costo: 1200 },
    "103": { lat: 39.4699, lon: -0.3763, costo: 300 },
    "104": { lat: 37.3891, lon: -5.9845, costo: 380 },
    "105": { lat: 43.2630, lon: -2.9350, costo: 520 }
};

// 2. Distancia diagonal directa (Teorema de Pitágoras convertido a km aproximados)
function distanciaDiagonalKm(lat1, lon1, lat2, lon2) {
    const dLat = lat2 - lat1;
    const dLon = lon2 - lon1;
    const diagonalEnGrados = Math.sqrt((dLat * dLat) + (dLon * dLon));
    
    // 1 grado equivale aproximadamente a 111.32 km en plano
    return diagonalEnGrados * 111.32;
}

// 3. Función principal de cálculo
function calcularRuta() {
    const selecciones = [
        document.getElementById("parada1").value,
        document.getElementById("parada2").value,
        document.getElementById("parada3").value,
        document.getElementById("parada4").value
    ];

    let costoTotal = 0;
    let distanciaTotal = 0;
    let puntoAnterior = null;

    for (let i = 0; i < selecciones.length; i++) {
        const id = selecciones[i];
        
        if (id !== "") {
            const datos = incidencias[id];
            costoTotal += datos.costo;

            if (puntoAnterior !== null) {
                distanciaTotal += distanciaDiagonalKm(
                    puntoAnterior.lat, puntoAnterior.lon,
                    datos.lat, datos.lon
                );
            }

            puntoAnterior = datos;
        }
    }

    // Mostrar resultados con el símbolo de euros (€) y kilómetros (km)
    document.getElementById("resultado-costo").textContent = 
        costoTotal.toLocaleString('es-ES') + ' €';

    document.getElementById("resultado-distancia").textContent = 
        distanciaTotal.toFixed(1).replace('.', ',') + ' km';
}