/**
 * ==========================================
 * MÓDULO DE FRECUENCIAS
 * Construcción de tablas de frecuencias
 * ==========================================
 */

const Frequency = {
    /**
     * Calcula el número de clases usando la regla de Sturges
     * @param {number} n - Cantidad de datos
     * @returns {number}
     */
    calcularNumeroClases(n) {
        // Regla de Sturges: k = 1 + 3.322 * log10(n)
        return Math.ceil(1 + 3.322 * Math.log10(n));
    },

    /**
     * Calcula el ancho de clase
     * @param {number} rango - Rango de los datos
     * @param {number} numClases - Número de clases
     * @returns {number}
     */
    calcularAnchoClase(rango, numClases) {
        return Math.ceil(rango / numClases);
    },

    /**
     * Genera los intervalos de clase
     * @param {number[]} datos - Array de datos
     * @returns {object[]}
     */
    generarIntervalos(datos) {
        if (!datos || datos.length === 0) return [];

        const min = Statistics.calcularMinimo(datos);
        const max = Statistics.calcularMaximo(datos);
        const rango = max - min;
        const numClases = this.calcularNumeroClases(datos.length);
        const anchoClase = this.calcularAnchoClase(rango, numClases);

        const intervalos = [];
        let limiteInferior = min;

        for (let i = 0; i < numClases; i++) {
            const limiteSuperior = limiteInferior + anchoClase;
            intervalos.push({
                clase: i + 1,
                limiteInferior: Utils.redondear(limiteInferior, 2),
                limiteSuperior: Utils.redondear(limiteSuperior, 2),
                marca: Utils.redondear((limiteInferior + limiteSuperior) / 2, 2)
            });
            limiteInferior = limiteSuperior;
        }

        return intervalos;
    },

    /**
     * Calcula la frecuencia absoluta (fi) para cada intervalo
     * @param {number[]} datos - Array de datos
     * @param {object[]} intervalos - Array de intervalos
     * @returns {number[]}
     */
    calcularFrecuenciaAbsoluta(datos, intervalos) {
        const fi = new Array(intervalos.length).fill(0);

        datos.forEach(dato => {
            for (let i = 0; i < intervalos.length; i++) {
                const intervalo = intervalos[i];
                // El último intervalo incluye el límite superior
                if (i === intervalos.length - 1) {
                    if (dato >= intervalo.limiteInferior && dato <= intervalo.limiteSuperior) {
                        fi[i]++;
                        break;
                    }
                } else {
                    if (dato >= intervalo.limiteInferior && dato < intervalo.limiteSuperior) {
                        fi[i]++;
                        break;
                    }
                }
            }
        });

        return fi;
    },

    /**
     * Calcula la frecuencia relativa (fr)
     * @param {number[]} fi - Frecuencia absoluta
     * @param {number} n - Total de datos
     * @returns {number[]}
     */
    calcularFrecuenciaRelativa(fi, n) {
        return fi.map(f => Utils.redondear(f / n, 4));
    },

    /**
     * Calcula la frecuencia absoluta acumulada (Fi)
     * @param {number[]} fi - Frecuencia absoluta
     * @returns {number[]}
     */
    calcularFrecuenciaAbsolutaAcumulada(fi) {
        const Fi = [];
        let acumulado = 0;
        fi.forEach(f => {
            acumulado += f;
            Fi.push(acumulado);
        });
        return Fi;
    },

    /**
     * Calcula la frecuencia relativa acumulada (Fr)
     * @param {number[]} fr - Frecuencia relativa
     * @returns {number[]}
     */
    calcularFrecuenciaRelativaAcumulada(fr) {
        const Fr = [];
        let acumulado = 0;
        fr.forEach(f => {
            acumulado += f;
            Fr.push(Utils.redondear(acumulado, 4));
        });
        return Fr;
    },

    /**
     * Genera la tabla de frecuencias completa
     * @param {number[]} datos - Array de datos
     * @returns {object}
     */
    generarTablaFrecuencias(datos) {
        if (!datos || datos.length === 0) {
            return { tabla: [], resumen: {} };
        }

        const n = datos.length;
        const intervalos = this.generarIntervalos(datos);
        const fi = this.calcularFrecuenciaAbsoluta(datos, intervalos);
        const fr = this.calcularFrecuenciaRelativa(fi, n);
        const Fi = this.calcularFrecuenciaAbsolutaAcumulada(fi);
        const Fr = this.calcularFrecuenciaRelativaAcumulada(fr);

        // Construir la tabla
        const tabla = intervalos.map((intervalo, i) => ({
            clase: intervalo.clase,
            intervalo: `[${intervalo.limiteInferior} - ${intervalo.limiteSuperior})`,
            limiteInferior: intervalo.limiteInferior,
            limiteSuperior: intervalo.limiteSuperior,
            marca: intervalo.marca,
            fi: fi[i],
            fr: fr[i],
            frPorcentaje: Utils.redondear(fr[i] * 100, 2),
            Fi: Fi[i],
            Fr: Fr[i],
            FrPorcentaje: Utils.redondear(Fr[i] * 100, 2)
        }));

        // Resumen
        const resumen = {
            n: n,
            numClases: intervalos.length,
            anchoClase: intervalos.length > 0 ? 
                intervalos[0].limiteSuperior - intervalos[0].limiteInferior : 0,
            sumafi: fi.reduce((a, b) => a + b, 0),
            sumafr: Utils.redondear(fr.reduce((a, b) => a + b, 0), 4)
        };

        return { tabla, resumen, intervalos, fi, fr, Fi, Fr };
    },

    /**
     * Renderiza la tabla de frecuencias en el DOM
     * @param {object} tablaData - Datos de la tabla
     * @param {string} containerId - ID del contenedor tbody
     */
    renderizarTabla(tablaData, containerId = 'frequency-table') {
        const table = document.getElementById(containerId);
        if (!table) return;

        const tbody = table.querySelector('tbody') || table;
        tbody.innerHTML = '';

        if (!tablaData.tabla || tablaData.tabla.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center">No hay datos</td></tr>';
            return;
        }

        tablaData.tabla.forEach(fila => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${fila.clase}</td>
                <td>${fila.intervalo}</td>
                <td>${fila.marca}</td>
                <td>${fila.fi}</td>
                <td>${fila.frPorcentaje}%</td>
                <td>${fila.Fi}</td>
                <td>${fila.FrPorcentaje}%</td>
            `;
            tbody.appendChild(tr);
        });

        // Agregar fila de totales
        const trTotal = document.createElement('tr');
        trTotal.style.fontWeight = 'bold';
        trTotal.style.backgroundColor = 'rgba(123, 102, 255, 0.2)';
        trTotal.innerHTML = `
            <td colspan="3">Total</td>
            <td>${tablaData.resumen.sumafi}</td>
            <td>100%</td>
            <td>-</td>
            <td>100%</td>
        `;
        tbody.appendChild(trTotal);
    }
};

// Exportar para uso global
window.Frequency = Frequency;
