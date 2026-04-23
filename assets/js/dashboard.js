import { observeAuth,getCurrentProfile,logoutUser } from "./auth.js"

const userName=document.getElementById('userName')
const navUserNameuserName=document.getElementById('navUserName')
const userEmail=document.getElementById('userEmail')
const favoriteCity=document.getElementById('favoriteCity')
const logoutBtn=document.getElementById('logoutBtn')
observeAuth(async (user) => {
    if (!user) {
        window.location.href = '../../../login.html'
        return
    }
    
    // Mostrar estado de carga
    userName.textContent = 'Cargando...'
    navUserName.textContent = 'Cargando...'
    
    const profile = await getCurrentProfile(user.uid)

    const resolvedName = profile?.name || 'Usuario'
    const resolvedEmail = profile?.email || '--'
    const resolvedCity = profile?.favoriteCity || 'No añadida'
    
    userName.textContent = resolvedName
    navUserName.textContent = resolvedName
    userEmail.textContent = resolvedEmail
    favoriteCity.textContent = resolvedCity
})

logoutBtn?.addEventListener('click',async()=>{
    await logoutUser()
    window.location.href = '../../../login.html'
})