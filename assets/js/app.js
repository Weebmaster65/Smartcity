const showAlert = (elementId, message) => {
    const alert = document.getElementById(elementId)  // ✅ CORRECTO
    if (alert) {  // Buena práctica agregar validación
        alert.textContent = message
        alert.classList.remove('d-none')
    }
}

const hideAlert = elementId => {
    const alert = document.getElementById(elementId)  // ✅ CORRECTO
    if (alert) {
        alert.classList.add('d-none')
    }
}