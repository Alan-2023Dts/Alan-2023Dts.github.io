/**
 * ==========================================
 * SCRIPT PRINCIPAL
 * Controlador de la aplicación
 * ==========================================
 */

// Variables globales
let tablaFrecuenciasData = null;

/**
 * Inicialización de la aplicación
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Aplicación iniciada');
    
    // Inicializar tabs
    initTabs();
    
    // Inicializar tabs de gráficos
    initChartTabs();
    
    // Inicializar cambio de tema
    initThemeToggle();
    
    // Cargar datos si existen
    if (DataManager.hayDatos()) {
        actualizarVisualizacion();
    }
    
    // Event listeners para módulos
    initModuleCards();
});

/**
 * Inicializa los tabs de entrada de datos
 */
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            
            // Actualizar botones
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Actualizar contenido
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`tab-${tab}`).classList.add('active');
        });
    });
}

/**
 * Inicializa el botón de cambio de tema (claro/oscuro)
 */
function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    const icon = toggleBtn.querySelector('i');
    const THEME_KEY = 'pe_theme_mode';

    // Aplicar tema guardado
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light') {
        document.body.classList.add('theme-light');
    }
    updateThemeIcon();

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('theme-light');
        const isLight = document.body.classList.contains('theme-light');
        localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
        updateThemeIcon();
    });

    function updateThemeIcon() {
        const isLight = document.body.classList.contains('theme-light');
        if (!icon) return;
        if (isLight) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}

/**
 * Inicializa los tabs de gráficos
 */
function initChartTabs() {
    const chartTabs = document.querySelectorAll('.chart-tab-btn');
    
    chartTabs.forEach(btn => {
        btn.addEventListener('click', () => {
            const chartType = btn.dataset.chart;
            
            // Actualizar botones
            chartTabs.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Cambiar gráfico si hay datos
            if (tablaFrecuenciasData) {
                Charts.cambiarGrafico(chartType, tablaFrecuenciasData);
            }
        });
    });
}

/**
 * Inicializa las tarjetas de módulos
 */
function initModuleCards() {
    const moduleCards = document.querySelectorAll('.module-card');
    
    moduleCards.forEach(card => {
        card.addEventListener('click', () => {
            const module = card.dataset.module;
            
            // Por ahora, scroll a la sección de datos
            if (module === 'datos' || module === 'estadistica' || 
                module === 'frecuencias' || module === 'graficos') {
                scrollToSection('datos');
            } else {
                Utils.mostrarNotificacion(`Módulo "${module}" en desarrollo`, 'info');
            }
        });
    });
}

/**
 * Scroll suave a una sección
 * @param {string} sectionId - ID de la sección
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Procesa los datos ingresados manualmente
 */
function procesarDatosManuales() {
    const textarea = document.getElementById('datos-manuales');
    const input = textarea.value.trim();
    
    if (!input) {
        Utils.mostrarNotificacion('Ingrese datos para procesar', 'warning');
        return;
    }
    
    const resultado = DataManager.ingresarDatosManual(input);
    
    if (resultado.success) {
        Utils.mostrarNotificacion(resultado.message, 'success');
        actualizarVisualizacion();
    } else {
        Utils.mostrarNotificacion(resultado.message, 'error');
    }
}

/**
 * Genera datos aleatorios
 */
function generarDatosAleatorios() {
    const cantidad = parseInt(document.getElementById('cantidad').value) || 20;
    const min = parseInt(document.getElementById('minimo').value) || 1;
    const max = parseInt(document.getElementById('maximo').value) || 100;
    
    const resultado = DataManager.generarDatosAleatorios(cantidad, min, max);
    
    if (resultado.success) {
        Utils.mostrarNotificacion(resultado.message, 'success');
        actualizarVisualizacion();
    } else {
        Utils.mostrarNotificacion(resultado.message, 'error');
    }
}

/**
 * Limpia todos los datos
 */
function limpiarDatos() {
    DataManager.limpiarDatos();
    
    // Ocultar secciones
    document.getElementById('stats-results').style.display = 'none';
    document.getElementById('frequency-section').style.display = 'none';
    document.getElementById('charts-section').style.display = 'none';
    
    // Limpiar visualización
    document.getElementById('data-display').innerHTML = 
        '<p class="empty-message">No hay datos cargados. Ingrese datos manualmente o genere datos aleatorios.</p>';
    document.getElementById('data-count').textContent = '0 elementos';
    
    // Limpiar textarea
    document.getElementById('datos-manuales').value = '';
    
    // Destruir gráfico
    Charts.destruirGrafico();
    
    tablaFrecuenciasData = null;
    
    Utils.mostrarNotificacion('Datos limpiados', 'info');
}

/**
 * Exporta los datos
 */
function exportarDatos() {
    DataManager.descargarCSV();
}

/**
 * Actualiza toda la visualización
 */
function actualizarVisualizacion() {
    const datos = DataManager.obtenerDatos();
    
    if (datos.length === 0) return;
    
    // Actualizar display de datos
    actualizarDisplayDatos(datos);
    
    // Calcular y mostrar estadísticas
    actualizarEstadisticas(datos);
    
    // Generar tabla de frecuencias
    actualizarTablaFrecuencias(datos);
    
    // Dibujar gráfico
    actualizarGraficos();
}

/**
 * Actualiza el display de datos
 * @param {number[]} datos - Array de datos
 */
function actualizarDisplayDatos(datos) {
    const display = document.getElementById('data-display');
    const count = document.getElementById('data-count');
    
    count.textContent = `${datos.length} elementos`;
    
    display.innerHTML = `
        <div class="data-values">
            ${datos.map(d => `<span class="data-item">${d}</span>`).join('')}
        </div>
    `;
}

/**
 * Actualiza las estadísticas
 * @param {number[]} datos - Array de datos
 */
function actualizarEstadisticas(datos) {
    const stats = Statistics.calcularTodo(datos);
    
    document.getElementById('stat-media').textContent = stats.media;
    document.getElementById('stat-mediana').textContent = stats.mediana;
    document.getElementById('stat-moda').textContent = stats.moda;
    document.getElementById('stat-min').textContent = stats.minimo;
    document.getElementById('stat-max').textContent = stats.maximo;
    document.getElementById('stat-rango').textContent = stats.rango;
    
    document.getElementById('stats-results').style.display = 'block';
}

/**
 * Actualiza la tabla de frecuencias
 * @param {number[]} datos - Array de datos
 */
function actualizarTablaFrecuencias(datos) {
    tablaFrecuenciasData = Frequency.generarTablaFrecuencias(datos);
    Frequency.renderizarTabla(tablaFrecuenciasData);
    
    document.getElementById('frequency-section').style.display = 'block';
}

/**
 * Actualiza los gráficos
 */
function actualizarGraficos() {
    if (!tablaFrecuenciasData) return;
    
    // Obtener el tab activo
    const activeTab = document.querySelector('.chart-tab-btn.active');
    const chartType = activeTab ? activeTab.dataset.chart : 'histograma';
    
    Charts.cambiarGrafico(chartType, tablaFrecuenciasData);
    
    document.getElementById('charts-section').style.display = 'block';
}

// Exponer funciones globalmente
window.scrollToSection = scrollToSection;
window.procesarDatosManuales = procesarDatosManuales;
window.generarDatosAleatorios = generarDatosAleatorios;
window.limpiarDatos = limpiarDatos;
window.exportarDatos = exportarDatos;
