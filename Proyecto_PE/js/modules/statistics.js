/**
 * ==========================================
 * MÓDULO DE ESTADÍSTICA
 * Cálculos de medidas de tendencia central y dispersión
 * ==========================================
 */

const Statistics = {
    /**
     * Calcula la media aritmética
     * @param {number[]} datos - Array de datos
     * @returns {number}
     */
    calcularMedia(datos) {
        if (!datos || datos.length === 0) return 0;
        const suma = datos.reduce((acc, val) => acc + val, 0);
        return Utils.redondear(suma / datos.length, 4);
    },

    /**
     * Calcula la mediana
     * @param {number[]} datos - Array de datos
     * @returns {number}
     */
    calcularMediana(datos) {
        if (!datos || datos.length === 0) return 0;
        
        const ordenados = Utils.ordenarAsc(datos);
        const n = ordenados.length;
        const mitad = Math.floor(n / 2);
        
        if (n % 2 === 0) {
            // Par: promedio de los dos valores centrales
            return Utils.redondear((ordenados[mitad - 1] + ordenados[mitad]) / 2, 4);
        } else {
            // Impar: valor central
            return ordenados[mitad];
        }
    },

    /**
     * Calcula la moda (puede ser multimodal)
     * @param {number[]} datos - Array de datos
     * @returns {number[]|number}
     */
    calcularModa(datos) {
        if (!datos || datos.length === 0) return null;
        
        // Contar frecuencias
        const frecuencias = {};
        datos.forEach(d => {
            frecuencias[d] = (frecuencias[d] || 0) + 1;
        });
        
        // Encontrar la frecuencia máxima
        const maxFrecuencia = Math.max(...Object.values(frecuencias));
        
        // Si todos tienen frecuencia 1, no hay moda
        if (maxFrecuencia === 1) {
            return 'Sin moda';
        }
        
        // Obtener todos los valores con frecuencia máxima
        const modas = Object.entries(frecuencias)
            .filter(([_, freq]) => freq === maxFrecuencia)
            .map(([val, _]) => parseFloat(val));
        
        if (modas.length === 1) {
            return modas[0];
        }
        
        return modas;
    },

    /**
     * Calcula el valor mínimo
     * @param {number[]} datos - Array de datos
     * @returns {number}
     */
    calcularMinimo(datos) {
        if (!datos || datos.length === 0) return 0;
        return Math.min(...datos);
    },

    /**
     * Calcula el valor máximo
     * @param {number[]} datos - Array de datos
     * @returns {number}
     */
    calcularMaximo(datos) {
        if (!datos || datos.length === 0) return 0;
        return Math.max(...datos);
    },

    /**
     * Calcula el rango
     * @param {number[]} datos - Array de datos
     * @returns {number}
     */
    calcularRango(datos) {
        if (!datos || datos.length === 0) return 0;
        return this.calcularMaximo(datos) - this.calcularMinimo(datos);
    },

    /**
     * Calcula la varianza poblacional
     * @param {number[]} datos - Array de datos
     * @returns {number}
     */
    calcularVarianza(datos) {
        if (!datos || datos.length === 0) return 0;
        
        const media = this.calcularMedia(datos);
        const sumaCuadrados = datos.reduce((acc, val) => {
            return acc + Math.pow(val - media, 2);
        }, 0);
        
        return Utils.redondear(sumaCuadrados / datos.length, 4);
    },

    /**
     * Calcula la desviación estándar poblacional
     * @param {number[]} datos - Array de datos
     * @returns {number}
     */
    calcularDesviacionEstandar(datos) {
        return Utils.redondear(Math.sqrt(this.calcularVarianza(datos)), 4);
    },

    /**
     * Calcula el coeficiente de variación
     * @param {number[]} datos - Array de datos
     * @returns {number}
     */
    calcularCoeficienteVariacion(datos) {
        const media = this.calcularMedia(datos);
        if (media === 0) return 0;
        
        const desviacion = this.calcularDesviacionEstandar(datos);
        return Utils.redondear((desviacion / media) * 100, 2);
    },

    /**
     * Calcula los cuartiles
     * @param {number[]} datos - Array de datos
     * @returns {object}
     */
    calcularCuartiles(datos) {
        if (!datos || datos.length === 0) {
            return { Q1: 0, Q2: 0, Q3: 0 };
        }
        
        const ordenados = Utils.ordenarAsc(datos);
        const n = ordenados.length;
        
        // Q2 es la mediana
        const Q2 = this.calcularMediana(datos);
        
        // Q1: mediana de la primera mitad
        const mitadInferior = ordenados.slice(0, Math.floor(n / 2));
        const Q1 = this.calcularMediana(mitadInferior);
        
        // Q3: mediana de la segunda mitad
        const inicioSuperior = n % 2 === 0 ? Math.floor(n / 2) : Math.floor(n / 2) + 1;
        const mitadSuperior = ordenados.slice(inicioSuperior);
        const Q3 = this.calcularMediana(mitadSuperior);
        
        return {
            Q1: Utils.redondear(Q1, 4),
            Q2: Utils.redondear(Q2, 4),
            Q3: Utils.redondear(Q3, 4),
            IQR: Utils.redondear(Q3 - Q1, 4)
        };
    },

    /**
     * Calcula todas las estadísticas descriptivas
     * @param {number[]} datos - Array de datos
     * @returns {object}
     */
    calcularTodo(datos) {
        const moda = this.calcularModa(datos);
        
        return {
            n: datos.length,
            media: this.calcularMedia(datos),
            mediana: this.calcularMediana(datos),
            moda: Array.isArray(moda) ? moda.join(', ') : moda,
            minimo: this.calcularMinimo(datos),
            maximo: this.calcularMaximo(datos),
            rango: this.calcularRango(datos),
            varianza: this.calcularVarianza(datos),
            desviacionEstandar: this.calcularDesviacionEstandar(datos),
            coeficienteVariacion: this.calcularCoeficienteVariacion(datos),
            cuartiles: this.calcularCuartiles(datos)
        };
    }
};

// Exportar para uso global
window.Statistics = Statistics;
