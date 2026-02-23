# 📊 Proyecto de Probabilidad y Estadística

## 📁 Arquitectura del Proyecto

```
Proyecto_PE/
│
├── index.html                    # Página principal con navegación
│
├── pages/
│   ├── datos.html                # Ingreso manual y generación aleatoria
│   ├── estadistica.html          # Media, mediana, moda, min, max, rango
│   ├── frecuencias.html          # Tabla de frecuencias
│   ├── graficos.html             # Histograma, polígono, ojiva, Pareto
│   ├── conjuntos.html            # Operaciones con conjuntos
│   ├── probabilidad.html         # Probabilidad básica
│   ├── multiplicativa.html       # Regla multiplicativa y árbol
│   └── permutaciones.html        # Permutaciones y combinaciones
│
├── css/
│   ├── styles.css                # Estilos globales
│   ├── components/
│   │   ├── buttons.css           # Estilos de botones
│   │   ├── tables.css            # Estilos de tablas
│   │   ├── forms.css             # Estilos de formularios
│   │   └── charts.css            # Estilos de gráficos
│   └── pages/
│       ├── home.css              # Estilos página principal
│       ├── datos.css             # Estilos página datos
│       └── graficos.css          # Estilos página gráficos
│
├── js/
│   ├── main.js                   # Lógica principal y navegación
│   ├── modules/
│   │   ├── dataManager.js        # Gestión de datos (ingreso/aleatorio)
│   │   ├── statistics.js         # Cálculos estadísticos
│   │   ├── frequency.js          # Tabla de frecuencias
│   │   ├── charts.js             # Gráficos (Chart.js)
│   │   ├── sets.js               # Operaciones con conjuntos
│   │   ├── probability.js        # Cálculos de probabilidad
│   │   ├── combinatorics.js      # Permutaciones y combinaciones
│   │   └── utils.js              # Funciones auxiliares
│
├── assets/
│   ├── fonts/                    # Fuentes personalizadas
│   └── icons/                    # Iconos del proyecto
│
└── README.md                     # Documentación del proyecto
```

---

## 🎯 Módulos y Funcionalidades

### 1️⃣ Módulo de Datos (`dataManager.js`)
| Función | Descripción |
|---------|-------------|
| `ingresarDatosManual()` | Permite ingresar mínimo 20 datos numéricos |
| `generarDatosAleatorios(n, min, max)` | Genera n datos aleatorios en un rango |
| `validarDatos(datos)` | Valida que los datos sean numéricos |
| `guardarDatos(datos)` | Almacena datos en localStorage |
| `obtenerDatos()` | Recupera los datos almacenados |

---

### 2️⃣ Módulo de Estadística (`statistics.js`)
| Función | Descripción |
|---------|-------------|
| `calcularMedia(datos)` | Calcula el promedio |
| `calcularMediana(datos)` | Calcula el valor central |
| `calcularModa(datos)` | Calcula el valor más frecuente |
| `calcularMinimo(datos)` | Encuentra el valor mínimo |
| `calcularMaximo(datos)` | Encuentra el valor máximo |
| `calcularRango(datos)` | Calcula max - min |

---

### 3️⃣ Módulo de Frecuencias (`frequency.js`)
| Función | Descripción |
|---------|-------------|
| `calcularClases(datos)` | Determina número de clases (Sturges) |
| `calcularIntervalos(datos)` | Genera intervalos de clase |
| `calcularFi(datos, intervalos)` | Frecuencia absoluta |
| `calcularFr(fi, n)` | Frecuencia relativa |
| `calcularFiAcumulada(fi)` | Frecuencia absoluta acumulada |
| `calcularFrAcumulada(fr)` | Frecuencia relativa acumulada |
| `generarTablaFrecuencias(datos)` | Genera tabla completa |

---

### 4️⃣ Módulo de Gráficos (`charts.js`)
| Función | Descripción |
|---------|-------------|
| `dibujarHistograma(datos)` | Gráfico de barras de frecuencias |
| `dibujarPoligonoFrecuencias(datos)` | Línea conectando puntos medios |
| `dibujarOjiva(datos)` | Curva de frecuencias acumuladas |
| `dibujarPareto(datos)` | Diagrama de Pareto (80/20) |

> **Librería sugerida:** Chart.js

---

### 5️⃣ Módulo de Conjuntos (`sets.js`)
| Función | Descripción |
|---------|-------------|
| `union(A, B)` | A ∪ B |
| `interseccion(A, B)` | A ∩ B |
| `diferencia(A, B)` | A - B |
| `complemento(A, U)` | A' respecto al universal |
| `diferenciaSimetrica(A, B)` | A Δ B |
| `esSubconjunto(A, B)` | A ⊆ B |
| `visualizarVenn(A, B)` | Diagrama de Venn |

---

### 6️⃣ Módulo de Probabilidad (`probability.js`)
| Función | Descripción |
|---------|-------------|
| `probabilidadSimple(favorables, totales)` | P(A) = n(A)/n(S) |
| `probabilidadCompuesta(pA, pB)` | P(A y B) |
| `probabilidadUnion(pA, pB, pAB)` | P(A o B) |
| `probabilidadCondicional(pAB, pB)` | P(A|B) |
| `reglaMultiplicativa(eventos)` | P(A y B y C...) |
| `dibujarDiagramaArbol(eventos)` | Visualización de árbol |

---

### 7️⃣ Módulo de Combinatoria (`combinatorics.js`)
| Función | Descripción |
|---------|-------------|
| `factorial(n)` | n! |
| `permutacion(n, r)` | P(n,r) = n!/(n-r)! |
| `permutacionRepeticion(n, repeticiones)` | Con elementos repetidos |
| `combinacion(n, r)` | C(n,r) = n!/[r!(n-r)!] |
| `combinacionRepeticion(n, r)` | Con repetición permitida |

---

## 🖥️ Vista de Páginas

### `index.html` - Dashboard Principal
```
┌─────────────────────────────────────────────────────┐
│  📊 PROBABILIDAD Y ESTADÍSTICA                      │
├─────────────────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐│
│  │ DATOS   │  │ ESTADÍS │  │ FRECUEN │  │GRÁFICOS ││
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘│
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐│
│  │CONJUNTOS│  │ PROBABI │  │ REGLA   │  │ PERMUT  ││
│  │         │  │  LIDAD  │  │ MULTIP  │  │ COMBIN  ││
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘│
└─────────────────────────────────────────────────────┘
```

### `datos.html` - Ingreso de Datos
```
┌─────────────────────────────────────────────────────┐
│  INGRESO DE DATOS                                   │
├─────────────────────────────────────────────────────┤
│  ○ Ingreso Manual    ○ Generación Aleatoria        │
├─────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────┐   │
│  │ Ingrese datos separados por coma:           │   │
│  │ [____________________________________]      │   │
│  └─────────────────────────────────────────────┘   │
│                                                     │
│  Cantidad: [20]  Min: [1]  Max: [100]  [GENERAR]   │
├─────────────────────────────────────────────────────┤
│  DATOS ACTUALES (25 elementos):                    │
│  [12, 45, 23, 67, 89, 34, 56, 78, 90, 12, ...]    │
│                                                     │
│  [GUARDAR]  [LIMPIAR]  [EXPORTAR]                  │
└─────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Datos

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   ENTRADA    │────▶│ PROCESAMIENTO│────▶│    SALIDA    │
│              │     │              │     │              │
│ • Manual     │     │ • Validación │     │ • Tablas     │
│ • Aleatorio  │     │ • Cálculos   │     │ • Gráficos   │
│              │     │ • Estadística│     │ • Resultados │
└──────────────┘     └──────────────┘     └──────────────┘
        │                                        │
        └────────────── localStorage ────────────┘
```

---

## 📦 Dependencias Sugeridas

| Librería | Uso | CDN |
|----------|-----|-----|
| Chart.js | Gráficos | `https://cdn.jsdelivr.net/npm/chart.js` |
| Font Awesome | Iconos | `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css` |

---

## ✅ Checklist de Implementación

- [ ] **Datos**
  - [ ] Ingreso manual de 20+ datos
  - [ ] Generación aleatoria de 20+ datos
  - [ ] Validación de datos numéricos

- [ ] **Estadística Descriptiva**
  - [ ] Media aritmética
  - [ ] Mediana
  - [ ] Moda
  - [ ] Mínimo y Máximo
  - [ ] Rango

- [ ] **Tabla de Frecuencias**
  - [ ] Frecuencia absoluta (fi)
  - [ ] Frecuencia relativa (fr)
  - [ ] Frecuencia absoluta acumulada (Fi)
  - [ ] Frecuencia relativa acumulada (Fr)

- [ ] **Gráficos**
  - [ ] Histograma
  - [ ] Polígono de frecuencias
  - [ ] Ojiva
  - [ ] Diagrama de Pareto

- [ ] **Conjuntos**
  - [ ] Unión, Intersección, Diferencia
  - [ ] Complemento
  - [ ] Diagrama de Venn

- [ ] **Probabilidad**
  - [ ] Probabilidad simple
  - [ ] Regla multiplicativa
  - [ ] Diagrama de árbol

- [ ] **Combinatoria**
  - [ ] Permutaciones
  - [ ] Combinaciones

---

## 👨‍💻 Autor
**Proyecto de Probabilidad y Estadística**  
Fecha: Febrero 2026


