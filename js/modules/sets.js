/**
 * ==========================================
 * MÓDULO DE CONJUNTOS
 * Operaciones con conjuntos y diagramas de Venn
 * ==========================================
 */

const Sets = {
    /**
     * Calcula la unión de dos conjuntos
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {any[]}
     */
    union(A, B) {
        return [...new Set([...A, ...B])];
    },

    /**
     * Calcula la intersección de dos conjuntos
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {any[]}
     */
    interseccion(A, B) {
        const setB = new Set(B);
        return A.filter(x => setB.has(x));
    },

    /**
     * Calcula la diferencia A - B
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {any[]}
     */
    diferencia(A, B) {
        const setB = new Set(B);
        return A.filter(x => !setB.has(x));
    },

    /**
     * Calcula el complemento de A respecto al universal U
     * @param {any[]} A - Conjunto A
     * @param {any[]} U - Conjunto universal
     * @returns {any[]}
     */
    complemento(A, U) {
        return this.diferencia(U, A);
    },

    /**
     * Calcula la diferencia simétrica A Δ B
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {any[]}
     */
    diferenciaSimetrica(A, B) {
        const diffAB = this.diferencia(A, B);
        const diffBA = this.diferencia(B, A);
        return this.union(diffAB, diffBA);
    },

    /**
     * Verifica si A es subconjunto de B
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {boolean}
     */
    esSubconjunto(A, B) {
        const setB = new Set(B);
        return A.every(x => setB.has(x));
    },

    /**
     * Verifica si dos conjuntos son iguales
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {boolean}
     */
    sonIguales(A, B) {
        return this.esSubconjunto(A, B) && this.esSubconjunto(B, A);
    },

    /**
     * Verifica si dos conjuntos son disjuntos
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {boolean}
     */
    sonDisjuntos(A, B) {
        return this.interseccion(A, B).length === 0;
    },

    /**
     * Calcula el producto cartesiano A × B
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {any[][]}
     */
    productoCartesiano(A, B) {
        const resultado = [];
        for (const a of A) {
            for (const b of B) {
                resultado.push([a, b]);
            }
        }
        return resultado;
    },

    /**
     * Calcula el conjunto potencia (subconjuntos)
     * @param {any[]} A - Conjunto A
     * @returns {any[][]}
     */
    conjuntoPotencia(A) {
        const potencia = [[]];
        
        for (const elemento of A) {
            const nuevosSubconjuntos = potencia.map(subconjunto => 
                [...subconjunto, elemento]
            );
            potencia.push(...nuevosSubconjuntos);
        }
        
        return potencia;
    },

    /**
     * Genera datos para visualizar diagrama de Venn
     * @param {any[]} A - Conjunto A
     * @param {any[]} B - Conjunto B
     * @returns {object}
     */
    datosVenn(A, B) {
        const soloA = this.diferencia(A, B);
        const soloB = this.diferencia(B, A);
        const ambos = this.interseccion(A, B);
        const union = this.union(A, B);

        return {
            conjuntoA: {
                elementos: A,
                cardinalidad: A.length
            },
            conjuntoB: {
                elementos: B,
                cardinalidad: B.length
            },
            soloA: {
                elementos: soloA,
                cardinalidad: soloA.length
            },
            soloB: {
                elementos: soloB,
                cardinalidad: soloB.length
            },
            interseccion: {
                elementos: ambos,
                cardinalidad: ambos.length
            },
            union: {
                elementos: union,
                cardinalidad: union.length
            }
        };
    },

    /**
     * Formatea un conjunto como cadena
     * @param {any[]} conjunto - Conjunto a formatear
     * @returns {string}
     */
    formatear(conjunto) {
        if (conjunto.length === 0) return '∅';
        return `{${conjunto.join(', ')}}`;
    },

    /**
     * Parsea una cadena a conjunto
     * @param {string} cadena - Cadena de elementos
     * @returns {any[]}
     */
    parsear(cadena) {
        return cadena
            .replace(/[{}]/g, '')
            .split(/[,;\s]+/)
            .map(e => e.trim())
            .filter(e => e !== '')
            .map(e => isNaN(e) ? e : parseFloat(e));
    }
};

// Exportar para uso global
window.Sets = Sets;
