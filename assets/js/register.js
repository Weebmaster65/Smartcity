document.getElementById('registerForm')?.addEventListener('submit', (e)=>{
    e.preventDefault()
    const name= document.getElementById('name').value
    const email= document.getElementById('email').value
    const password= document.getElementById('password').value
    const confirmPassword= document.getElementById('confirmPassword').value
    if(!name || !email || ! password || !confirmPassword){
        showAlert('registerAlert', 'Todos los campos son obligatorios')
        return
    }

    if(password !==confirmPassword){
        showAlert('registerAlert', 'Las contraseñas no son iguales')
        return
    }

    //simulacion de regisstro
    localStorage.setItem('userName',name)
    showAñert('registerAlert', 'registro satisfactorio')
    window.location.href='login.html'
})