/**
 * Motor de Cálculo Cinar Sistemas
 * Basado en parámetros técnicos de Pasto, Nariño
 */

function ejecutarCalculo() {
    // Parámetros de Diseño
    const HSP = 3.7; 
    const PR = 0.8; 
    const COSTO_KWP = 4200000; 

    const consumo = parseFloat(document.getElementById('consumo').value);
    const tarifa = parseFloat(document.getElementById('tarifa').value);

    if (!consumo || !tarifa) {
        alert("Por favor ingresa los datos de consumo y tarifa.");
        return;
    }

    // Fórmulas de Ingeniería
    const potencia = consumo / (30 * HSP * PR);
    const ahorroAnual = consumo * tarifa * 12;
    const inversionNeta = (potencia * COSTO_KWP) * 0.65; // Beneficios Ley 1715
    const roi = inversionNeta / ahorroAnual;
    
    // Impacto Ecológico (Aprox. 0.126 kg CO2 por kWh)
    const arboles = Math.round((consumo * 12 * 0.126) / 20);

    // Formateo de Moneda
    const cop = new Intl.NumberFormat('es-CO', { 
        style: 'currency', 
        currency: 'COP', 
        maximumFractionDigits: 0 
    });

    // Renderizado en Interfaz
    document.getElementById('out-potencia').innerText = potencia.toFixed(2);
    document.getElementById('out-ahorro').innerText = cop.format(ahorroAnual);
    document.getElementById('out-inversion').innerText = cop.format(inversionNeta);
    document.getElementById('out-roi').innerText = roi.toFixed(1);
    
    document.getElementById('det-eco').innerText = arboles + " Árboles";

    // Mostrar Dashboard
    document.getElementById('dashboard').classList.remove('hidden');
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

function generarPDFPro() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Estilo de Reporte
    doc.setFillColor(44, 62, 80);
    doc.rect(0, 0, 210, 45, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("CINAR SISTEMAS - REPORTE DE VIABILIDAD", 20, 28);
    doc.setFontSize(10);
    doc.text("Estudio Técnico Automatizado (Pasto, Nariño)", 20, 36);

    // Generación de Tabla Profesional
    doc.autoTable({
        startY: 55,
        head: [['Ítem de Análisis', 'Valor Estimado']],
        body: [
            ['Potencia del Sistema Requerida', document.getElementById('out-potencia').innerText + " kWp"],
            ['Ahorro Económico Estimado (Año 1)', document.getElementById('out-ahorro').innerText],
            ['Inversión Neta (Incentivos Aplicados)', document.getElementById('out-inversion').innerText],
            ['Tiempo de Recuperación (ROI)', document.getElementById('out-roi').innerText + " años"],
            ['Legado Ambiental (Impacto CO2)', document.getElementById('det-eco').innerText + " / año"]
        ],
        theme: 'striped',
        headStyles: { fillColor: [39, 174, 96], fontStyle: 'bold' }
    });

    doc.save("Propuesta_Solar_CinarSistemas.pdf");
}
