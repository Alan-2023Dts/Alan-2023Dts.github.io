/**
 * ==========================================
 * MÓDULO DE COMBINATORIA
 * Permutaciones y Combinaciones
 * ==========================================
 */

const Combinatorics = {
    /**
     * Calcula el factorial de n
     * @param {number} n - Número
     * @returns {number}
     */
    factorial(n) {
        if (n < 0) return undefined;
        if (n === 0 || n === 1) return 1;
        
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    },

    /**
     * Calcula el factorial usando BigInt para números grandes
     * @param {number} n - Número
     * @returns {BigInt}
     */
    factorialBigInt(n) {
        if (n < 0) return undefined;
        if (n === 0 || n === 1) return BigInt(1);
        
        let result = BigInt(1);
        for (let i = 2; i <= n; i++) {
            result *= BigInt(i);
        }
        return result;
    },

    /**
     * Permutaciones sin repetición P(n,r) = n!/(n-r)!
     * @param {number} n - Total de elementos
     * @param {number} r - Elementos a ordenar
     * @returns {number}
     */
    permutacion(n, r) {
        if (r > n || n < 0 || r < 0) return 0;
        return this.factorial(n) / this.factorial(n - r);
    },

    /**
     * Permutaciones con repetición n^r
     * @param {number} n - Total de elementos
     * @param {number} r - Posiciones
     * @returns {number}
     */
    permutacionConRepeticion(n, r) {
        return Math.pow(n, r);
    },

    /**
     * Permutaciones de n elementos con elementos repetidos
     * n! / (n1! × n2! × ... × nk!)
     * @param {number} n - Total de elementos
     * @param {number[]} repeticiones - Array con cantidad de cada elemento repetido
     * @returns {number}
     */
    permutacionElementosRepetidos(n, repeticiones) {
        const numerador = this.factorial(n);
        const denominador = repeticiones.reduce((acc, r) => acc * this.factorial(r), 1);
        return numerador / denominador;
    },

    /**
     * Combinaciones sin repetición C(n,r) = n! / [r!(n-r)!]
     * @param {number} n - Total de elementos
     * @param {number} r - Elementos a elegir
     * @returns {number}
     */
    combinacion(n, r) {
        if (r > n || n < 0 || r < 0) return 0;
        
        // Optimización: C(n,r) = C(n, n-r)
        if (r > n - r) {
            r = n - r;
        }
        
        let resultado = 1;
        for (let i = 0; i < r; i++) {
            resultado = resultado * (n - i) / (i + 1);
        }
        return Math.round(resultado);
    },

    /**
     * Combinaciones con repetición CR(n,r) = C(n+r-1, r)
     * @param {number} n - Tipos de elementos
     * @param {number} r - Elementos a elegir
     * @returns {number}
     */
    combinacionConRepeticion(n, r) {
        return this.combinacion(n + r - 1, r);
    },

    /**
     * Calcula el coeficiente binomial (triángulo de Pascal)
     * @param {number} n - Fila
     * @param {number} k - Posición
     * @returns {number}
     */
    coeficienteBinomial(n, k) {
        return this.combinacion(n, k);
    },

    /**
     * Genera el triángulo de Pascal hasta la fila n
     * @param {number} n - Número de filas
     * @returns {number[][]}
     */
    trianguloPascal(n) {
        const triangulo = [];
        
        for (let i = 0; i <= n; i++) {
            const fila = [];
            for (let j = 0; j <= i; j++) {
                fila.push(this.combinacion(i, j));
            }
            triangulo.push(fila);
        }
        
        return triangulo;
    },

    /**
     * Genera todas las permutaciones de un array
     * @param {any[]} arr - Array de elementos
     * @returns {any[][]}
     */
    generarPermutaciones(arr) {
        if (arr.length <= 1) return [arr];
        
        const resultado = [];
        
        for (let i = 0; i < arr.length; i++) {
            const elemento = arr[i];
            const resto = [...arr.slice(0, i), ...arr.slice(i + 1)];
            const permutacionesResto = this.generarPermutaciones(resto);
            
            for (const perm of permutacionesResto) {
                resultado.push([elemento, ...perm]);
            }
        }
        
        return resultado;
    },

    /**
     * Genera todas las combinaciones de r elementos de un array
     * @param {any[]} arr - Array de elementos
     * @param {number} r - Cantidad a elegir
     * @returns {any[][]}
     */
    generarCombinaciones(arr, r) {
        const resultado = [];
        
        const combinar = (inicio, combinacionActual) => {
            if (combinacionActual.length === r) {
                resultado.push([...combinacionActual]);
                return;
            }
            
            for (let i = inicio; i < arr.length; i++) {
                combinacionActual.push(arr[i]);
                combinar(i + 1, combinacionActual);
                combinacionActual.pop();
            }
        };
        
        combinar(0, []);
        return resultado;
    },

    /**
     * Calcula el número de arreglos (disposiciones)
     * @param {number} n - Total de elementos
     * @param {number} r - Elementos a tomar
     * @returns {number}
     */
    arreglos(n, r) {
        return this.permutacion(n, r);
    },

    /**
     * Resuelve problemas de conteo con restricciones
     * @param {object} problema - Descripción del problema
     * @returns {object}
     */
    resolverProblema(problema) {
        const { tipo, n, r, repeticiones } = problema;
        let resultado;
        let formula;
        let explicacion;

        switch (tipo) {
            case 'permutacion':
                resultado = this.permutacion(n, r);
                formula = `P(${n},${r}) = ${n}!/(${n}-${r})!`;
                explicacion = `Ordenaciones de ${r} elementos tomados de ${n}`;
                break;
                
            case 'permutacion_repeticion':
                resultado = this.permutacionConRepeticion(n, r);
                formula = `${n}^${r}`;
                explicacion = `Ordenaciones con repetición de ${n} elementos en ${r} posiciones`;
                break;
                
            case 'combinacion':
                resultado = this.combinacion(n, r);
                formula = `C(${n},${r}) = ${n}!/[${r}!(${n}-${r})!]`;
                explicacion = `Selecciones de ${r} elementos de ${n} sin importar orden`;
                break;
                
            case 'combinacion_repeticion':
                resultado = this.combinacionConRepeticion(n, r);
                formula = `CR(${n},${r}) = C(${n}+${r}-1,${r})`;
                explicacion = `Selecciones con repetición de ${r} elementos de ${n} tipos`;
                break;
                
            case 'permutacion_elementos_repetidos':
                resultado = this.permutacionElementosRepetidos(n, repeticiones);
                formula = `${n}!/(${repeticiones.join('! × ')}!)`;
                explicacion = `Ordenaciones de ${n} elementos con repeticiones`;
                break;
                
            default:
                resultado = 0;
                formula = 'Tipo no reconocido';
                explicacion = '';
        }

        return {
            tipo,
            n,
            r,
            resultado,
            formula,
            explicacion
        };
    }
};

// Exportar para uso global
window.Combinatorics = Combinatorics;
