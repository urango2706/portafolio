const presupuesto = document.getElementById('presupuesto')
const formulario = document.getElementById('formulario')
const nombre = document.getElementById('nombre')
const valor = document.getElementById('valor')
const mensaje = document.getElementById('mensaje')
const lista = document.getElementById('lista')
const inicial = document.getElementById('inicial')
const gastado = document.getElementById('gastado')
const restante = document.getElementById('restante')
const aviso = document.getElementById('aviso')
let totalCentavos = 0

function dinero(centavos) {
    return (centavos / 100).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function presupuestoValido() {
    return presupuesto.value !== '' && presupuesto.validity.valid && Number.isSafeInteger(Math.round(presupuesto.valueAsNumber * 100))
}

function actualizarResumen() {
    gastado.textContent = dinero(totalCentavos)
    aviso.textContent = ''
    restante.classList.remove('text-danger')
    if (!presupuestoValido()) {
        inicial.textContent = '—'
        restante.textContent = '—'
        return
    }
    const disponible = Math.round(presupuesto.valueAsNumber * 100)
    const saldo = disponible - totalCentavos
    inicial.textContent = dinero(disponible)
    restante.textContent = dinero(saldo)
    if (saldo < 0) {
        restante.classList.add('text-danger')
        aviso.textContent = 'Has superado tu presupuesto'
    }
}

presupuesto.addEventListener('input', function() {
    mensaje.textContent = presupuestoValido() ? '' : 'Escribe un presupuesto válido de cero o más, con máximo dos decimales'
    actualizarResumen()
})

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault()
    mensaje.textContent = ''
    if (!presupuestoValido()) {
        mensaje.textContent = 'Primero escribe un presupuesto válido de cero o más'
        return
    }
    if (nombre.value.trim() === '') {
        mensaje.textContent = 'Escribe el nombre del gasto'
        return
    }
    // Calculamos con centavos enteros para evitar errores al sumar decimales.
    const centavos = Math.round(valor.valueAsNumber * 100)
    if (valor.value === '' || !valor.validity.valid || !Number.isSafeInteger(centavos) || centavos <= 0 || !Number.isSafeInteger(totalCentavos + centavos)) {
        mensaje.textContent = 'Escribe un valor mayor que cero, con máximo dos decimales y dentro del rango permitido'
        return
    }
    const gasto = document.createElement('li')
    gasto.className = 'list-group-item'
    gasto.textContent = nombre.value.trim() + ': ' + dinero(centavos)
    lista.appendChild(gasto)
    totalCentavos += centavos
    actualizarResumen()
    formulario.reset()
    nombre.focus()
})
