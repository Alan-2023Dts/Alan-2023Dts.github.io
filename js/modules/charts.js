/**
 * ==========================================
 * MÓDULO DE GRÁFICOS
 * Visualización de datos con Chart.js
 * ==========================================
 */

const Charts = {
    // Instancia del gráfico actual
    chart: null,
    
    // Configuración de colores
    colors: {
        primary: 'rgba(123, 102, 255, 0.8)',
        primaryBorder: 'rgba(123, 102, 255, 1)',
        secondary: 'rgba(4, 200, 198, 0.8)',
        secondaryBorder: 'rgba(4, 200, 198, 1)',
        line: 'rgba(239, 68, 68, 1)',
        grid: 'rgba(86, 81, 81, 0.5)',
        text: '#E5E0DF'
    },

    /**
     * Inicializa el módulo de gráficos
     */
    init() {
        // Configuración global de Chart.js
        Chart.defaults.color = this.colors.text;
        Chart.defaults.borderColor = this.colors.grid;
        Chart.defaults.font.family = "'Inter', sans-serif";
    },

    /**
     * Destruye el gráfico actual si existe
     */
    destruirGrafico() {
        if (this.chart) {
            this.chart.destroy();
            this.chart = null;
        }
    },

    /**
     * Dibuja un histograma
     * @param {object} tablaData - Datos de la tabla de frecuencias
     * @param {string} canvasId - ID del canvas
     */
    dibujarHistograma(tablaData, canvasId = 'main-chart') {
        this.destruirGrafico();
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        const labels = tablaData.tabla.map(f => f.intervalo);
        const data = tablaData.tabla.map(f => f.fi);

        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Frecuencia Absoluta (fi)',
                    data: data,
                    backgroundColor: Utils.generarColores(data.length),
                    borderColor: this.colors.primaryBorder,
                    borderWidth: 2,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Histograma de Frecuencias',
                        font: { size: 16, weight: 'bold' }
                    },
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia (fi)'
                        },
                        grid: {
                            color: this.colors.grid
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Intervalos'
                        },
                        grid: {
                            color: this.colors.grid
                        }
                    }
                }
            }
        });
    },

    /**
     * Dibuja un polígono de frecuencias
     * @param {object} tablaData - Datos de la tabla de frecuencias
     * @param {string} canvasId - ID del canvas
     */
    dibujarPoligonoFrecuencias(tablaData, canvasId = 'main-chart') {
        this.destruirGrafico();
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        const labels = tablaData.tabla.map(f => f.marca);
        const data = tablaData.tabla.map(f => f.fi);

        // Agregar puntos inicial y final en 0
        const labelsExtendidos = [
            tablaData.tabla[0].limiteInferior,
            ...labels,
            tablaData.tabla[tablaData.tabla.length - 1].limiteSuperior
        ];
        const dataExtendidos = [0, ...data, 0];

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labelsExtendidos,
                datasets: [{
                    label: 'Polígono de Frecuencias',
                    data: dataExtendidos,
                    borderColor: this.colors.primary,
                    backgroundColor: 'rgba(123, 102, 255, 0.2)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.1,
                    pointBackgroundColor: this.colors.primaryBorder,
                    pointBorderColor: '#fff',
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Polígono de Frecuencias',
                        font: { size: 16, weight: 'bold' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia (fi)'
                        },
                        grid: {
                            color: this.colors.grid
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Marca de Clase (xi)'
                        },
                        grid: {
                            color: this.colors.grid
                        }
                    }
                }
            }
        });
    },

    /**
     * Dibuja una ojiva (frecuencia acumulada)
     * @param {object} tablaData - Datos de la tabla de frecuencias
     * @param {string} canvasId - ID del canvas
     */
    dibujarOjiva(tablaData, canvasId = 'main-chart') {
        this.destruirGrafico();
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        const labels = tablaData.tabla.map(f => f.limiteSuperior);
        const data = tablaData.tabla.map(f => f.Fi);

        // Agregar punto inicial en 0
        const labelsExtendidos = [tablaData.tabla[0].limiteInferior, ...labels];
        const dataExtendidos = [0, ...data];

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labelsExtendidos,
                datasets: [{
                    label: 'Frecuencia Acumulada (Fi)',
                    data: dataExtendidos,
                    borderColor: this.colors.secondary,
                    backgroundColor: 'rgba(4, 200, 198, 0.2)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3,
                    pointBackgroundColor: this.colors.secondaryBorder,
                    pointBorderColor: '#fff',
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Ojiva (Frecuencia Acumulada)',
                        font: { size: 16, weight: 'bold' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia Acumulada (Fi)'
                        },
                        grid: {
                            color: this.colors.grid
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Límite Superior'
                        },
                        grid: {
                            color: this.colors.grid
                        }
                    }
                }
            }
        });
    },

    /**
     * Dibuja un diagrama de Pareto
     * @param {object} tablaData - Datos de la tabla de frecuencias
     * @param {string} canvasId - ID del canvas
     */
    dibujarPareto(tablaData, canvasId = 'main-chart') {
        this.destruirGrafico();
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        // Ordenar por frecuencia descendente para Pareto
        const datosOrdenados = [...tablaData.tabla].sort((a, b) => b.fi - a.fi);
        
        const labels = datosOrdenados.map(f => f.intervalo);
        const dataFi = datosOrdenados.map(f => f.fi);
        
        // Calcular porcentaje acumulado
        const total = dataFi.reduce((a, b) => a + b, 0);
        let acumulado = 0;
        const dataAcumulado = dataFi.map(fi => {
            acumulado += fi;
            return Utils.redondear((acumulado / total) * 100, 2);
        });

        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Frecuencia (fi)',
                        data: dataFi,
                        backgroundColor: Utils.generarColores(dataFi.length),
                        borderColor: this.colors.primaryBorder,
                        borderWidth: 2,
                        borderRadius: 4,
                        yAxisID: 'y'
                    },
                    {
                        label: '% Acumulado',
                        data: dataAcumulado,
                        type: 'line',
                        borderColor: this.colors.line,
                        backgroundColor: 'transparent',
                        borderWidth: 3,
                        pointBackgroundColor: this.colors.line,
                        pointRadius: 5,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Diagrama de Pareto',
                        font: { size: 16, weight: 'bold' }
                    },
                    annotation: {
                        annotations: {
                            line80: {
                                type: 'line',
                                yMin: 80,
                                yMax: 80,
                                yScaleID: 'y1',
                                borderColor: 'rgba(254, 197, 0, 0.8)',
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    content: '80%',
                                    enabled: true
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Frecuencia (fi)'
                        },
                        grid: {
                            color: this.colors.grid
                        }
                    },
                    y1: {
                        beginAtZero: true,
                        max: 100,
                        position: 'right',
                        title: {
                            display: true,
                            text: '% Acumulado'
                        },
                        grid: {
                            drawOnChartArea: false
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Intervalos (ordenados)'
                        },
                        grid: {
                            color: this.colors.grid
                        }
                    }
                }
            }
        });
    },

    /**
     * Cambia el tipo de gráfico
     * @param {string} tipo - Tipo de gráfico
     * @param {object} tablaData - Datos de la tabla
     */
    cambiarGrafico(tipo, tablaData) {
        switch (tipo) {
            case 'histograma':
                this.dibujarHistograma(tablaData);
                break;
            case 'poligono':
                this.dibujarPoligonoFrecuencias(tablaData);
                break;
            case 'ojiva':
                this.dibujarOjiva(tablaData);
                break;
            case 'pareto':
                this.dibujarPareto(tablaData);
                break;
            default:
                this.dibujarHistograma(tablaData);
        }
    }
};

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
    Charts.init();
});

// Exportar para uso global
window.Charts = Charts;
