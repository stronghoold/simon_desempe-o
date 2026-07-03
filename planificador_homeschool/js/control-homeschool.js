// =============================================================================
//  🏠  CASAESTUDIO — PLANEADOR DE EDUCACIÓN EN CASA
//  Estilo Visual : Claymorfismo
//  Conceptos JS  : Variables · Tipos de Datos · Estructuras de Datos
//
//  🐛 ESTE ARCHIVO HA SIDO COMPLETAMENTE DOCUMENTADO Y ETIQUETADO.
//     Cada función, sección, variable y estructura contiene comentarios
//     explicativos para facilitar el aprendizaje y comprensión del código.
// =============================================================================


// ─────────────────────────────────────────────────────────────────────────────
//  📚  DATOS DE LA APLICACIÓN (ESTRUCTURA DE DATOS: ARRAYS Y OBJETOS)
//  Esta sección define el modelo de datos inicial del planificador de tareas.
// ─────────────────────────────────────────────────────────────────────────────

// Array de objetos 'materias'. Cada objeto representa una asignatura escolar con:
// - id (Número único para identificar la materia)
// - nombre (String con el texto visible de la materia)
// - icono (Emoji representativo)
// - color (Código hexadecimal del color de borde distintivo)
// - actividades (Array de objetos con las tareas individuales de cada asignatura)
const materias = [
    {
        id: 1,
        nombre: "Matemáticas",
        icono: "🔢",
        color: "#3b82f6",
        actividades: [
            { id: 101, titulo: "Fracciones y decimales",    minutos: 45, descripcion: "Ejercicios del libro pág. 34–37",  completada: false },
            { id: 102, titulo: "Geometría: perímetros",     minutos: 30, descripcion: "Medir objetos del hogar",           completada: true  },
            { id: 103, titulo: "Tabla de multiplicar × 7",  minutos: 20, descripcion: "Repetición oral y escrita",         completada: false }
        ]
    },
    {
        id: 2,
        nombre: "Ciencias",
        icono: "🔬",
        color: "#22c55e",
        actividades: [
            { id: 201, titulo: "El ciclo del agua",         minutos: 40, descripcion: "Video + dibujo explicativo",        completada: false },
            { id: 202, titulo: "Experimento: volcán",       minutos: 60, descripcion: "Bicarbonato y vinagre",             completada: false }
        ]
    },
    {
        id: 3,
        nombre: "Lenguaje",
        icono: "📖",
        color: "#8b5cf6",
        actividades: [
            { id: 301, titulo: "Lectura: El Principito",    minutos: 30, descripcion: "Capítulos 8 al 12",                 completada: true  },
            { id: 302, titulo: "Redacción: mi día",         minutos: 25, descripcion: "Mínimo 10 oraciones",               completada: false },
            { id: 303, titulo: "Ortografía: tilde diacr.",  minutos: 20, descripcion: "Ejercicios del cuaderno",           completada: false }
        ]
    },
    {
        id: 4,
        nombre: "Arte",
        icono: "🎨",
        color: "#ec4899",
        actividades: [
            { id: 401, titulo: "Acuarela libre",            minutos: 50, descripcion: "Paisaje libre con acuarelas",       completada: false }
        ]
    }
];

// Variable global que almacena el objeto de la materia seleccionada por el usuario.
// Se inicializa en 'null' porque al cargar el sitio no hay ninguna seleccionada.
let materiaActual = null;


// ─────────────────────────────────────────────────────────────────────────────
//  🖼️  RENDERIZAR MATERIAS: renderizarMaterias()
//  Dibuja y actualiza dinámicamente las tarjetas de materia en el panel izquierdo.
// ─────────────────────────────────────────────────────────────────────────────

// Dibuja las tarjetas de materias en el panel izquierdo a partir de la lista de materias.
function renderizarMaterias() {
    // 1. Obtiene el elemento contenedor de la cuadrícula en el DOM (HTML)
    var grid = document.getElementById("materiasGrid");
    
    //

        grid.innerHTML = "";
    // 3. Actualiza el indicador numérico superior con el total de materias cargadas
    document.getElementById("totalMaterias").textContent = materias.length;

    // 🔴 [BUG 5 ORIGINAL]: El bucle 'for' usaba 'var i', lo que creaba una variable compartida por referencia en la clausura (todas las tarjetas abrían la última materia).
    // 🟢 [SOLUCIÓN 5 APLICADA]: Se cambió 'var i' por 'let i' en el bucle 'for' para dar un alcance (scope) de bloque único a cada iteración.
    for (let i = 0; i < materias.length; i++) {
        // Crea un nuevo contenedor 'div' para representar la tarjeta de la materia
        var card = document.createElement("div");
        card.className = "materia-card";
        
        // Aplica el color único de borde definido en los datos de la materia
        card.style.borderColor = materias[i].color;
        
        // Estructura interna HTML de la tarjeta (ícono, nombre y número de actividades)
        card.innerHTML =
            '<span class="materia-icon">' + materias[i].icono + '</span>' +
            '<div class="materia-info">' +
                '<div class="materia-nombre">' + materias[i].nombre + '</div>' +
                '<div class="materia-count">' + materias[i].actividades.length + ' actividades</div>' +
            '</div>';
            
        // Evento interactivo: al hacer clic en la tarjeta, selecciona dicha materia
        card.onclick = function () { seleccionarMateria(materias[i]); };
        
        // Añade la tarjeta terminada al contenedor principal del grid
        grid.appendChild(card);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
//  📋  SELECCIONAR MATERIA: seleccionarMateria(materia)
//  Gestiona los eventos cuando el usuario hace clic sobre una materia específica.
// ─────────────────────────────────────────────────────────────────────────────

// Establece la materia activa, resalta visualmente la tarjeta de la materia y renderiza las actividades correspondientes a esa materia en el panel central.
function seleccionarMateria(materia) {
    // 1. Guarda el objeto de la materia seleccionada en la variable global
    materiaActual = materia;
    
    // 2. Quita la clase 'active' de todas las tarjetas de materia para limpiar selecciones previas
    document.querySelectorAll(".materia-card").forEach(function (c) { c.classList.remove("active"); });
    
    // 3. Añade el título interactivo de actividades combinando el ícono y nombre de la materia elegida
    document.getElementById("actividadesLabel").textContent = materia.icono + " " + materia.nombre;
    
    // 4. Renderiza e inyecta la lista de actividades asociadas a la materia seleccionada
    renderizarActividades(materia.actividades);
    
    // 5. Actualiza las estadísticas del día en el panel resumen
    actualizarResumen();
}


// ─────────────────────────────────────────────────────────────────────────────
//  📝  RENDERIZAR ACTIVIDADES: renderizarActividades(actividades)
//  Dibuja y actualiza la lista de actividades en el panel central.
// ─────────────────────────────────────────────────────────────────────────────

// Genera e inserta el HTML para cada una de las actividades de la materia actual en la lista central.
function renderizarActividades(actividades) {
    // 1. Obtiene el elemento contenedor del listado de actividades en el HTML
    var lista = document.getElementById("actividadesList");
    
    // 2. Limpia el listado previo
    lista.innerHTML = "";

    // 🔴 [BUG 4 ORIGINAL]: Usaba 'typeof actividades === "array"' que siempre daba false ya que typeof de un array es "object".
    // 🟢 [SOLUCIÓN 4 APLICADA]: Se utilizó 'Array.isArray(actividades)' para verificar correctamente el tipo de dato.
    if (Array.isArray(actividades) && actividades.length === 0) {
        lista.innerHTML = '<p class="empty-msg">No hay actividades en esta materia.</p>';
        return;
    }

    // 4. Recorre cada actividad del listado para generar su tarjeta HTML individual
    actividades.forEach(function (act) {
        // Crea el elemento 'div' contenedor de la tarjeta de actividad
        var card = document.createElement("div");
        
        // Si la tarea está completada, añade la clase CSS 'done' para aplicar opacidad y tachado
        card.className = "actividad-card" + (act.completada ? " done" : "");
        
        // Estructura interna HTML: incluye el círculo checkbox (check) y los datos de la actividad
        card.innerHTML =
            // Elemento botón check con evento interactivo que alterna su estado (toggleActividad) al ser clickeado
            '<div class="act-check ' + (act.completada ? "checked" : "") +
                '" onclick="toggleActividad(' + act.id + ')">' +
                (act.completada ? "✓" : "") + // Muestra el símbolo de visto si está completada
            '</div>' +
            '<div class="act-body">' +
                '<div class="act-titulo">' + act.titulo + '</div>' +
                '<div class="act-desc">'   + act.descripcion + '</div>' +
            '</div>' +
            '<span class="act-min">' + act.minutos + ' min</span>';
            
        // Inserta la tarjeta estructurada en la lista visual del HTML
        lista.appendChild(card);
    });
}


// ─────────────────────────────────────────────────────────────────────────────
//  ✅  COMPLETAR / DESCOMPLETAR TAREA: toggleActividad(id)
//  Modifica el estado de completado de una actividad y actualiza la UI.
// ─────────────────────────────────────────────────────────────────────────────

// Busca una actividad por su ID dentro de la materia actual y cambia su estado de completado (completada/pendiente).
function toggleActividad(id) {
    // Si no hay ninguna materia seleccionada actualmente, aborta la ejecución
    if (!materiaActual) return;
    
    // Busca dentro de la materia seleccionada el objeto de actividad que coincida con el ID provisto
    var act = materiaActual.actividades.find(function (a) { return a.id === id; });
    
    // Si encuentra la actividad, invierte su propiedad booleana 'completada' (de true a false o viceversa)
    if (act) {
        act.completada = !act.completada;
        
        // Vuelve a renderizar la lista de actividades en pantalla para reflejar los cambios visuales
        renderizarActividades(materiaActual.actividades);
        
        // Recalcula los resúmenes y barra de progreso general
        actualizarResumen();
    }
}


// ─────────────────────────────────────────────────────────────────────────────
//  📊  ACTUALIZAR ESTADÍSTICAS: actualizarResumen()
//  Recopila datos del día de todas las materias y calcula las métricas globales.
// ─────────────────────────────────────────────────────────────────────────────

// Calcula y muestra las estadísticas totales del día (minutos, promedio y porcentaje de progreso).
function actualizarResumen() {
    // 1. Array temporal para acumular absolutamente todas las actividades de todas las materias
    var todasLasActividades = [];
    
    // 2. Agrupa todas las tareas en un único listado lineal utilizando concat
    materias.forEach(function (m) {
        todasLasActividades = todasLasActividades.concat(m.actividades);
    });

    // 🔴 [BUG 3 ORIGINAL]: Se inicializaba totalMinutos = "0" (como texto), lo que forzaba a JavaScript a concatenar textos en vez de sumar valores numéricos.
    // 🟢 [SOLUCIÓN 3 APLICADA]: Se inicializó como el número 0 para asegurar la suma matemática correcta.
    var totalMinutos = 0;
    todasLasActividades.forEach(function (act) {
        totalMinutos = totalMinutos + act.minutos;
    });

    // 4. Guarda la cantidad total de actividades y la cantidad de actividades marcadas como completadas
    var total       = todasLasActividades.length;
    var completadas = todasLasActividades.filter(function (a) { return a.completada; }).length;

    // 🔴 [BUG 2 ORIGINAL]: Usaba 'promedio == NaN' que siempre da false, puesto que el tipo NaN no es equivalente a ningún valor (ni a sí mismo).
    // 🟢 [SOLUCIÓN 2 APLICADA]: Se implementó la función global 'isNaN(promedio)' para validar correctamente el estado del promedio.
    var promedio = totalMinutos / total;
    if (isNaN(promedio)) {
        promedio = 0;
    }

    // 🔴 [BUG 1 ORIGINAL]: 'completadasHoy' se declaraba con let dentro de las llaves del 'if', lo que causaba un error de referencia fuera de ese bloque.
    // 🟢 [SOLUCIÓN 1 APLICADA]: Se declaró 'let completadasHoy = 0' en el ámbito principal de la función para corregir su alcance global.
    let completadasHoy = 0;
    if (completadas > 0) {
        completadasHoy = completadas;
    }

    // 7. Modifica los elementos del DOM (HTML) con los nuevos cálculos estadísticos obtenidos
    document.getElementById("totalMinDisplay").textContent = totalMinutos; // Burbuja cabecera minutos
    document.getElementById("r-minutos").textContent       = totalMinutos; // Fila resumen minutos
    document.getElementById("r-promedio").textContent      = isNaN(promedio) ? "—" : Math.round(promedio) + " min"; // Fila promedio
    document.getElementById("r-completadas").textContent   = completadas + " / " + total; // Fila fracción (ej: 2 / 5)
    document.getElementById("actividadesHoy").textContent  = completadasHoy; // Burbuja cabecera completadas

    // 8. Determina el porcentaje general de avance (de 0% a 100%)
    var pct = total > 0 ? (completadas / total) * 100 : 0;
    
    // Ajusta la barra de progreso en el HTML alterando dinámicamente la propiedad CSS 'width'
    document.getElementById("progressFill").style.width = pct + "%";
}


// ─────────────────────────────────────────────────────────────────────────────
//  ➕  GESTIÓN DEL FORMULARIO DE NUEVA ACTIVIDAD
//  Controles para abrir, cerrar e ingresar actividades al planificador.
// ─────────────────────────────────────────────────────────────────────────────

// Hace visible el formulario para agregar una nueva actividad si hay una materia seleccionada.
function mostrarFormActividad() {
    // Si el usuario no ha seleccionado ninguna materia, impide abrir el formulario e informa
    if (!materiaActual) { alert("Selecciona una materia primero."); return; }
    
    // Modifica el estilo visual del div del formulario a flex para que sea visible
    document.getElementById("formActividad").style.display = "flex";
}

// Oculta el formulario de actividad y limpia todos los campos de entrada de datos.
function cancelarForm() {
    // Oculta visualmente el contenedor del formulario estableciendo display: none
    document.getElementById("formActividad").style.display = "none";
    
    // Vacía todos los campos de texto e inputs numéricos
    document.getElementById("inputTitulo").value  = "";
    document.getElementById("inputMinutos").value = "";
    document.getElementById("inputDesc").value    = "";
}

// Lee los campos del formulario, los valida, inserta la nueva actividad en la materia actual y actualiza los paneles de materias, actividades y estadísticas.
function guardarActividad() {
    // 1. Obtiene los valores ingresados en los inputs, limpiando espacios sobrantes al inicio y final (.trim())
    var titulo  = document.getElementById("inputTitulo").value.trim();
    var minutos = parseInt(document.getElementById("inputMinutos").value);
    var desc    = document.getElementById("inputDesc").value.trim();

    // 2. Validación: Verifica que el título no esté vacío y que la duración en minutos sea un número válido.
    // Si la validación falla, muestra una alerta de error y detiene la ejecución de la función (return).
    if (!titulo || isNaN(minutos)) { alert("Completa los campos correctamente."); return; }

    // 3. Inserción: Agrega un nuevo objeto de actividad al arreglo 'actividades' de la materia activa.
    // Se genera un ID único con la marca de tiempo actual (Date.now()) y se establece como no completada (false) por defecto.
    materiaActual.actividades.push({
        id: Date.now(),
        titulo: titulo,
        minutos: minutos,
        descripcion: desc || "Sin descripción",
        completada: false
    });

    // 4. Cierra y limpia el formulario
    cancelarForm();
    
    // 5. Refresca y redibuja los tres paneles visuales en pantalla para aplicar los cambios del modelo
    renderizarActividades(materiaActual.actividades); // Lista de actividades de la materia actual
    renderizarMaterias();                            // Cantidad de tareas en la materia lateral
    actualizarResumen();                             // Totales del resumen global y barra de progreso
}


// ─────────────────────────────────────────────────────────────────────────────
//  🚀  INICIALIZACIÓN DE LA APLICACIÓN
//  Carga el estado inicial del planeador en pantalla tan pronto se abre el sitio.
// ─────────────────────────────────────────────────────────────────────────────

// Dibuja las materias iniciales en el panel lateral izquierdo
renderizarMaterias();

// Calcula y muestra las estadísticas iniciales (en este punto será 0 porque no hay tareas hechas)
actualizarResumen();
