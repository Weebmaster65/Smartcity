import { hideAlert, showAlert, setButtonLoading, registerUser, getFirebaseErrorMessage } from "./auth.js"

const form = document.getElementById('registerForm')
const nameInput = document.getElementById('name')
const emailInput = document.getElementById('email')
const cityInput = document.getElementById('city')
const passwordInput = document.getElementById('password')
const confirmPasswordInput = document.getElementById('confirmPassword')
const registerBtn = document.getElementById('registerBtn')
const successBox = document.getElementById('registerSuccess')

form?.addEventListener('submit', async (e) => {
    e.preventDefault() 
    hideAlert('registerAlert')
    //successBox?.classList.add('d-none')
    //successBox?.textContent = ''

    const name = nameInput.value.trim()
    const email = emailInput.value.trim()
    const favoriteCity = cityInput.value.trim()
    const password = passwordInput.value.trim()
    const confirmPassword = confirmPasswordInput.value.trim()

    if (!name || !email || !password || !confirmPassword) {
        showAlert('registerAlert', 'Todos los campos son obligatorios')
        return
    }

    // Validar contraseña menor a 6 caracteres
    if (password.length < 6) {
        showAlert('registerAlert', 'La contraseña debe tener al menos 6 caracteres')
        return
    }

    if (password !== confirmPassword) {
        showAlert('registerAlert', 'Las contraseñas no son iguales')
        return
    }

    try {
        setButtonLoading(
            registerBtn, 
            true,
            '<i class="bi bi-person-check me-2"></i>Crear cuenta',
            'Creando cuenta...'
        )
        
        await registerUser({ name, email, password, favoriteCity })

        //successBox.textContent = 'Cuenta creada correctamente'
        //successBox.classList.remove('d-none')

        setTimeout(() => {
            window.location.href = './../../login.html' 
        }, 2000) // ← Añadí el delay (2 segundos)

    } catch (error) {
        showAlert('registerAlert', getFirebaseErrorMessage(error)) 
    } finally {
        setButtonLoading(
            registerBtn, 
            false,
            '<i class="bi bi-person-check me-2"></i>Crear cuenta',
            'Crear cuenta'
        )
    }
}) 