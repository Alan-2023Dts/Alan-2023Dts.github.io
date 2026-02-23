/**
 * ==========================================
 * MÓDULO DE PROBABILIDAD
 * Cálculos de probabilidad y diagramas de árbol
 * ==========================================
 */

const Probability = {
    /**
     * Calcula la probabilidad simple P(A) = n(A)/n(S)
     * @param {number} favorables - Casos favorables
     * @param {number} totales - Casos totales
     * @returns {object}
     */
    probabilidadSimple(favorables, totales) {
        if (totales === 0) {
            return { decimal: 0, fraccion: '0/0', porcentaje: 0 };
        }
        
        const decimal = favorables / totales;
        const gcd = this.mcd(favorables, totales);
        
        return {
            decimal: Utils.redondear(decimal, 4),
            fraccion: `${favorables / gcd}/${totales / gcd}`,
            porcentaje: Utils.redondear(decimal * 100, 2)
        };
    },

    /**
     * Calcula el máximo común divisor
     * @param {number} a 
     * @param {number} b 
     * @returns {number}
     */
    mcd(a, b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b) {
            [a, b] = [b, a % b];
        }
        return a;
    },

    /**
     * Calcula la probabilidad del complemento P(A')
     * @param {number} pA - Probabilidad de A
     * @returns {number}
     */
    probabilidadComplemento(pA) {
        return Utils.redondear(1 - pA, 4);
    },

    /**
     * Calcula P(A ∪ B) = P(A) + P(B) - P(A ∩ B)
     * @param {number} pA - P(A)
     * @param {number} pB - P(B)
     * @param {number} pAB - P(A ∩ B)
     * @returns {number}
     */
    probabilidadUnion(pA, pB, pAB = 0) {
        return Utils.redondear(pA + pB - pAB, 4);
    },

    /**
     * Calcula P(A ∩ B) para eventos independientes
     * @param {number} pA - P(A)
     * @param {number} pB - P(B)
     * @returns {number}
     */
    probabilidadInterseccionIndependiente(pA, pB) {
        return Utils.redondear(pA * pB, 4);
    },

    /**
     * Calcula P(A|B) = P(A ∩ B) / P(B)
     * @param {number} pAB - P(A ∩ B)
     * @param {number} pB - P(B)
     * @returns {number}
     */
    probabilidadCondicional(pAB, pB) {
        if (pB === 0) return 0;
        return Utils.redondear(pAB / pB, 4);
    },

    /**
     * Aplica la regla multiplicativa P(A ∩ B) = P(A) × P(B|A)
     * @param {number} pA - P(A)
     * @param {number} pBA - P(B|A)
     * @returns {number}
     */
    reglaMultiplicativa(pA, pBA) {
        return Utils.redondear(pA * pBA, 4);
    },

    /**
     * Calcula probabilidad usando el teorema de Bayes
     * P(A|B) = [P(B|A) × P(A)] / P(B)
     * @param {number} pBA - P(B|A)
     * @param {number} pA - P(A)
     * @param {number} pB - P(B)
     * @returns {number}
     */
    teoremaBayes(pBA, pA, pB) {
        if (pB === 0) return 0;
        return Utils.redondear((pBA * pA) / pB, 4);
    },

    /**
     * Calcula probabilidad total
     * P(B) = Σ P(B|Ai) × P(Ai)
     * @param {object[]} eventos - Array de {pAi, pBAi}
     * @returns {number}
     */
    probabilidadTotal(eventos) {
        const suma = eventos.reduce((acc, e) => {
            return acc + (e.pAi * e.pBAi);
        }, 0);
        return Utils.redondear(suma, 4);
    },

    /**
     * Genera estructura para diagrama de árbol
     * @param {object[]} niveles - Array de niveles con ramas
     * @returns {object}
     */
    generarArbol(niveles) {
        const arbol = {
            nombre: 'Inicio',
            hijos: []
        };

        const construirNivel = (nodoActual, nivelIndex) => {
            if (nivelIndex >= niveles.length) return;

            const nivel = niveles[nivelIndex];
            nodoActual.hijos = nivel.ramas.map(rama => ({
                nombre: rama.nombre,
                probabilidad: rama.probabilidad,
                hijos: []
            }));

            // Recursión para siguientes niveles
            nodoActual.hijos.forEach(hijo => {
                construirNivel(hijo, nivelIndex + 1);
            });
        };

        construirNivel(arbol, 0);
        return arbol;
    },

    /**
     * Calcula probabilidades de caminos en árbol
     * @param {object} arbol - Estructura del árbol
     * @returns {object[]}
     */
    calcularCaminos(arbol, caminoActual = [], probActual = 1) {
        const caminos = [];

        if (arbol.hijos.length === 0) {
            // Nodo hoja - este es un camino completo
            return [{
                camino: [...caminoActual, arbol.nombre],
                probabilidad: Utils.redondear(probActual, 6)
            }];
        }

        for (const hijo of arbol.hijos) {
            const nuevaProb = arbol.probabilidad !== undefined 
                ? probActual * hijo.probabilidad 
                : hijo.probabilidad;
            
            const nuevoCamino = [...caminoActual, arbol.nombre];
            
            const caminosHijo = this.calcularCaminos(
                hijo, 
                nuevoCamino, 
                nuevaProb
            );
            caminos.push(...caminosHijo);
        }

        return caminos;
    },

    /**
     * Calcula esperanza matemática
     * E(X) = Σ xi × P(xi)
     * @param {object[]} valores - Array de {valor, probabilidad}
     * @returns {number}
     */
    esperanzaMatematica(valores) {
        const suma = valores.reduce((acc, v) => {
            return acc + (v.valor * v.probabilidad);
        }, 0);
        return Utils.redondear(suma, 4);
    },

    /**
     * Calcula la varianza
     * Var(X) = E(X²) - [E(X)]²
     * @param {object[]} valores - Array de {valor, probabilidad}
     * @returns {number}
     */
    varianza(valores) {
        const esperanza = this.esperanzaMatematica(valores);
        const esperanzaCuadrado = valores.reduce((acc, v) => {
            return acc + (Math.pow(v.valor, 2) * v.probabilidad);
        }, 0);
        return Utils.redondear(esperanzaCuadrado - Math.pow(esperanza, 2), 4);
    }
};

// Exportar para uso global
window.Probability = Probability;
