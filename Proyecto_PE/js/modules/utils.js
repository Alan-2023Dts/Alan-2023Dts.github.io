/**
 * ==========================================
 * MÓDULO DE UTILIDADES
 * Funciones auxiliares del proyecto
 * ==========================================
 */

const Utils = {
    /**
     * Redondea un número a n decimales
     * @param {number} num - Número a redondear
     * @param {number} decimales - Cantidad de decimales
     * @returns {number}
     */
    redondear(num, decimales = 2) {
        return Math.round(num * Math.pow(10, decimales)) / Math.pow(10, decimales);
    },

    /**
     * Formatea un número con separadores de miles
     * @param {number} num - Número a formatear
     * @returns {string}
     */
    formatearNumero(num) {
        return num.toLocaleString('es-ES');
    },

    /**
     * Genera un ID único
     * @returns {string}
     */
    generarId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    /**
     * Ordena un array de números de menor a mayor
     * @param {number[]} arr - Array a ordenar
     * @returns {number[]}
     */
    ordenarAsc(arr) {
        return [...arr].sort((a, b) => a - b);
    },

    /**
     * Ordena un array de números de mayor a menor
     * @param {number[]} arr - Array a ordenar
     * @returns {number[]}
     */
    ordenarDesc(arr) {
        return [...arr].sort((a, b) => b - a);
    },

    /**
     * Calcula el factorial de un número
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
     * Calcula permutaciones P(n,r)
     * @param {number} n - Total de elementos
     * @param {number} r - Elementos a tomar
     * @returns {number}
     */
    permutacion(n, r) {
        if (r > n) return 0;
        return this.factorial(n) / this.factorial(n - r);
    },

    /**
     * Calcula combinaciones C(n,r)
     * @param {number} n - Total de elementos
     * @param {number} r - Elementos a tomar
     * @returns {number}
     */
    combinacion(n, r) {
        if (r > n) return 0;
        return this.factorial(n) / (this.factorial(r) * this.factorial(n - r));
    },

    /**
     * Muestra una notificación toast
     * @param {string} mensaje - Mensaje a mostrar
     * @param {string} tipo - 'success' | 'error' | 'warning' | 'info'
     */
    mostrarNotificacion(mensaje, tipo = 'info') {
        // Crear elemento de notificación
        const toast = document.createElement('div');
        toast.className = `toast toast-${tipo}`;
        toast.innerHTML = `
            <i class="fas fa-${tipo === 'success' ? 'check-circle' : tipo === 'error' ? 'times-circle' : tipo === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${mensaje}</span>
        `;
        
        // Estilos inline para el toast
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            padding: '1rem 1.5rem',
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            backgroundColor: tipo === 'success' ? '#3caa3c' : 
                            tipo === 'error' ? '#ef4444' : 
                            tipo === 'warning' ? '#fec500' : '#2B0AFF',
            color: 'white',
            fontWeight: '500',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            zIndex: '9999',
            animation: 'slideIn 0.3s ease'
        });

        document.body.appendChild(toast);

        // Remover después de 3 segundos
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    /**
     * Valida que los datos sean numéricos
     * @param {any[]} datos - Array de datos
     * @returns {boolean}
     */
    validarDatosNumericos(datos) {
        return datos.every(d => !isNaN(d) && typeof d === 'number' && isFinite(d));
    },

    /**
     * Parsea una cadena de datos separados por coma
     * @param {string} cadena - Cadena de datos
     * @returns {number[]}
     */
    parsearDatos(cadena) {
        return cadena
            .split(/[,;\s]+/)
            .map(d => d.trim())
            .filter(d => d !== '')
            .map(d => parseFloat(d))
            .filter(d => !isNaN(d));
    },

    /**
     * Genera colores para gráficos
     * @param {number} cantidad - Cantidad de colores
     * @returns {string[]}
     */
    generarColores(cantidad) {
        const baseColors = [
            'rgba(123, 102, 255, 0.8)',
            'rgba(4, 200, 198, 0.8)',
            'rgba(60, 170, 60, 0.8)',
            'rgba(254, 197, 0, 0.8)',
            'rgba(239, 68, 68, 0.8)',
            'rgba(236, 72, 153, 0.8)',
            'rgba(99, 102, 241, 0.8)',
            'rgba(14, 165, 233, 0.8)'
        ];
        
        const colors = [];
        for (let i = 0; i < cantidad; i++) {
            colors.push(baseColors[i % baseColors.length]);
        }
        return colors;
    }
};

// Agregar estilos de animación para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Exportar para uso global
window.Utils = Utils;
