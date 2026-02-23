/**
 * ==========================================
 * MÓDULO DE GESTIÓN DE DATOS
 * Maneja el ingreso, validación y almacenamiento
 * ==========================================
 */

const DataManager = {
    // Almacenamiento de datos actual
    datos: [],
    
    // Clave para localStorage
    STORAGE_KEY: 'pe_datos',

    /**
     * Inicializa el módulo cargando datos guardados
     */
    init() {
        this.cargarDatos();
        console.log('DataManager inicializado');
    },

    /**
     * Ingresa datos manualmente
     * @param {string} input - Cadena de datos separados por coma
     * @returns {object} - Resultado de la operación
     */
    ingresarDatosManual(input) {
        const datos = Utils.parsearDatos(input);
        
        // Validar mínimo 20 datos
        if (datos.length < 20) {
            return {
                success: false,
                message: `Se requieren mínimo 20 datos. Ingresaste ${datos.length}.`
            };
        }

        // Validar que sean números
        if (!Utils.validarDatosNumericos(datos)) {
            return {
                success: false,
                message: 'Algunos datos no son números válidos.'
            };
        }

        this.datos = datos;
        this.guardarDatos();
        
        return {
            success: true,
            message: `Se cargaron ${datos.length} datos correctamente.`,
            datos: this.datos
        };
    },

    /**
     * Genera datos aleatorios
     * @param {number} cantidad - Cantidad de datos (mínimo 20)
     * @param {number} min - Valor mínimo
     * @param {number} max - Valor máximo
     * @returns {object} - Resultado de la operación
     */
    generarDatosAleatorios(cantidad = 20, min = 1, max = 100) {
        // Validar cantidad mínima
        if (cantidad < 20) {
            cantidad = 20;
        }

        // Validar rango
        if (min >= max) {
            return {
                success: false,
                message: 'El valor mínimo debe ser menor al máximo.'
            };
        }

        // Generar datos
        const datos = [];
        for (let i = 0; i < cantidad; i++) {
            const valor = Math.floor(Math.random() * (max - min + 1)) + min;
            datos.push(valor);
        }

        this.datos = datos;
        this.guardarDatos();

        return {
            success: true,
            message: `Se generaron ${cantidad} datos aleatorios entre ${min} y ${max}.`,
            datos: this.datos
        };
    },

    /**
     * Obtiene los datos actuales
     * @returns {number[]}
     */
    obtenerDatos() {
        return [...this.datos];
    },

    /**
     * Guarda los datos en localStorage
     */
    guardarDatos() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.datos));
        } catch (e) {
            console.warn('No se pudo guardar en localStorage:', e);
        }
    },

    /**
     * Carga los datos desde localStorage
     */
    cargarDatos() {
        try {
            const saved = localStorage.getItem(this.STORAGE_KEY);
            if (saved) {
                this.datos = JSON.parse(saved);
            }
        } catch (e) {
            console.warn('No se pudo cargar desde localStorage:', e);
            this.datos = [];
        }
    },

    /**
     * Limpia todos los datos
     */
    limpiarDatos() {
        this.datos = [];
        localStorage.removeItem(this.STORAGE_KEY);
    },

    /**
     * Exporta los datos a CSV
     * @returns {string} - Contenido CSV
     */
    exportarCSV() {
        if (this.datos.length === 0) {
            return null;
        }
        return 'Datos\n' + this.datos.join('\n');
    },

    /**
     * Descarga los datos como archivo CSV
     */
    descargarCSV() {
        const csv = this.exportarCSV();
        if (!csv) {
            Utils.mostrarNotificacion('No hay datos para exportar', 'warning');
            return;
        }

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `datos_estadisticos_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(link.href);
        
        Utils.mostrarNotificacion('Datos exportados correctamente', 'success');
    },

    /**
     * Verifica si hay datos cargados
     * @returns {boolean}
     */
    hayDatos() {
        return this.datos.length > 0;
    },

    /**
     * Obtiene la cantidad de datos
     * @returns {number}
     */
    getCantidad() {
        return this.datos.length;
    }
};

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
    DataManager.init();
});

// Exportar para uso global
window.DataManager = DataManager;
