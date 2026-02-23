/**
 * ==========================================
 * FUNCIONES UI DE PROBABILIDAD
 * Conecta la interfaz con el módulo de probabilidad
 * ==========================================
 */

/**
 * Calcula probabilidad simple
 */
function calcularProbSimple() {
    const favorables = parseInt(document.getElementById('prob-favorables').value) || 0;
    const totales = parseInt(document.getElementById('prob-totales').value) || 1;
    
    const resultado = Probability.probabilidadSimple(favorables, totales);
    
    const display = document.querySelector('#result-simple .result-value');
    display.innerHTML = `
        <strong>${resultado.decimal}</strong> 
        <small>(${resultado.fraccion} = ${resultado.porcentaje}%)</small>
    `;
    
    display.classList.add('result-animate');
    setTimeout(() => display.classList.remove('result-animate'), 500);
}

/**
 * Calcula probabilidad condicional P(A|B)
 */
function calcularProbCondicional() {
    const pAB = parseFloat(document.getElementById('prob-ab').value) || 0;
    const pB = parseFloat(document.getElementById('prob-b').value) || 1;
    
    const resultado = Probability.probabilidadCondicional(pAB, pB);
    
    const display = document.querySelector('#result-condicional .result-value');
    display.innerHTML = `<strong>${resultado}</strong> <small>(${(resultado * 100).toFixed(2)}%)</small>`;
    
    display.classList.add('result-animate');
    setTimeout(() => display.classList.remove('result-animate'), 500);
}

/**
 * Calcula regla multiplicativa P(A ∩ B)
 */
function calcularReglaMultiplicativa() {
    const pA = parseFloat(document.getElementById('mult-pa').value) || 0;
    const pBA = parseFloat(document.getElementById('mult-pba').value) || 0;
    
    const resultado = Probability.reglaMultiplicativa(pA, pBA);
    
    const display = document.querySelector('#result-multiplicativa .result-value');
    display.innerHTML = `<strong>${resultado}</strong> <small>(${(resultado * 100).toFixed(2)}%)</small>`;
    
    display.classList.add('result-animate');
    setTimeout(() => display.classList.remove('result-animate'), 500);
}

/**
 * Calcula teorema de Bayes
 */
function calcularBayes() {
    const pBA = parseFloat(document.getElementById('bayes-pba').value) || 0;
    const pA = parseFloat(document.getElementById('bayes-pa').value) || 0;
    const pB = parseFloat(document.getElementById('bayes-pb').value) || 1;
    
    const resultado = Probability.teoremaBayes(pBA, pA, pB);
    
    const display = document.querySelector('#result-bayes .result-value');
    display.innerHTML = `<strong>${resultado}</strong> <small>(${(resultado * 100).toFixed(2)}%)</small>`;
    
    display.classList.add('result-animate');
    setTimeout(() => display.classList.remove('result-animate'), 500);
}

/**
 * Genera diagrama de árbol de probabilidad
 */
function generarArbolProbabilidad() {
    const nivel1Input = document.getElementById('tree-nivel1').value;
    const nivel2Input = document.getElementById('tree-nivel2').value;
    
    const probs1 = nivel1Input.split(',').map(p => parseFloat(p.trim())).filter(p => !isNaN(p));
    const probs2 = nivel2Input.split(',').map(p => parseFloat(p.trim())).filter(p => !isNaN(p));
    
    if (probs1.length === 0) {
        Utils.mostrarNotificacion('Ingrese probabilidades válidas para el Evento 1', 'warning');
        return;
    }
    
    const display = document.getElementById('tree-display');
    
    let html = '<div class="tree-container">';
    html += '<div class="tree-root"><span class="tree-node tree-node-root">Inicio</span></div>';
    html += '<div class="tree-level tree-level-1">';
    
    let caminos = [];
    
    probs1.forEach((p1, i) => {
        const letra1 = String.fromCharCode(65 + i);
        html += `
            <div class="tree-branch">
                <div class="tree-line"></div>
                <div class="tree-node" data-prob="${p1}">
                    <span class="node-label">${letra1}</span>
                    <span class="node-prob">P=${p1}</span>
                </div>
        `;
        
        if (probs2.length > 0) {
            html += '<div class="tree-level tree-level-2">';
            probs2.forEach((p2, j) => {
                const letra2 = String.fromCharCode(65 + j) + "'";
                const probCamino = (p1 * p2).toFixed(4);
                caminos.push({
                    camino: `${letra1} → ${letra2}`,
                    prob: probCamino
                });
                
                html += `
                    <div class="tree-branch tree-branch-sub">
                        <div class="tree-line-sub"></div>
                        <div class="tree-node tree-node-leaf" data-prob="${p2}">
                            <span class="node-label">${letra2}</span>
                            <span class="node-prob">P=${p2}</span>
                            <span class="node-total">Total: ${probCamino}</span>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        html += '</div>';
    });
    
    html += '</div>';
    
    if (caminos.length > 0) {
        html += '<div class="tree-summary">';
        html += '<h5>📊 Probabilidades de cada camino:</h5>';
        html += '<div class="caminos-list">';
        caminos.forEach(c => {
            html += `<div class="camino-item"><span>${c.camino}</span><span class="camino-prob">${c.prob}</span></div>`;
        });
        
        const suma = caminos.reduce((acc, c) => acc + parseFloat(c.prob), 0);
        html += `<div class="camino-item camino-total"><span>Σ Total</span><span class="camino-prob">${suma.toFixed(4)}</span></div>`;
        html += '</div></div>';
    }
    
    html += '</div>';
    
    display.innerHTML = html;
    
    display.querySelectorAll('.tree-node').forEach((node, i) => {
        node.style.animationDelay = `${i * 0.1}s`;
        node.classList.add('node-animate');
    });
}

/**
 * Calcula permutación
 */
function calcularPermutacion() {
    const n = parseInt(document.getElementById('perm-n').value) || 0;
    const r = parseInt(document.getElementById('perm-r').value) || 0;
    
    const resultado = Combinatorics.permutacion(n, r);
    
    const formulaEl = document.querySelector('#result-perm .result-formula');
    const valueEl = document.querySelector('#result-perm .result-value');
    
    formulaEl.textContent = `P(${n},${r}) =`;
    valueEl.textContent = resultado.toLocaleString();
    
    valueEl.classList.add('result-animate');
    setTimeout(() => valueEl.classList.remove('result-animate'), 500);
}

/**
 * Calcula combinación
 */
function calcularCombinacion() {
    const n = parseInt(document.getElementById('comb-n').value) || 0;
    const r = parseInt(document.getElementById('comb-r').value) || 0;
    
    const resultado = Combinatorics.combinacion(n, r);
    
    const formulaEl = document.querySelector('#result-comb .result-formula');
    const valueEl = document.querySelector('#result-comb .result-value');
    
    formulaEl.textContent = `C(${n},${r}) =`;
    valueEl.textContent = resultado.toLocaleString();
    
    valueEl.classList.add('result-animate');
    setTimeout(() => valueEl.classList.remove('result-animate'), 500);
}

/**
 * Calcula factorial
 */
function calcularFactorial() {
    const n = parseInt(document.getElementById('fact-n').value) || 0;
    
    let resultado;
    if (n > 170) {
        resultado = '∞ (muy grande)';
    } else {
        resultado = Combinatorics.factorial(n).toLocaleString();
    }
    
    const formulaEl = document.querySelector('#result-fact .result-formula');
    const valueEl = document.querySelector('#result-fact .result-value');
    
    formulaEl.textContent = `${n}! =`;
    valueEl.textContent = resultado;
    
    valueEl.classList.add('result-animate');
    setTimeout(() => valueEl.classList.remove('result-animate'), 500);
}
