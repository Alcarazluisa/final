let boton=document.getElementById("boton")
boton.addEventListener("click",function(evento){
    evento.preventDefault()
    
    let cajausuario=document.getElementById("cajausuario")
    let cajaciudad=document.getElementById("cajacuidad")
    let cajatelefono=document.getElementById("cajatelefono")
    let cajacontraseña=document.getElementById("cajacontraseña")

    let datosDelFormulario={
        usuario:cajaUsuario.value,
        correo:cajaCorreo.value,
        cuidad:cajaCiudad.value,
        telefono:cajaTelefono.value,
        contraseña:cajaContraseña.value,
    }

    Swal.fire({
  title: "Bienvenido!",
  text: "Has sido registrado",
  icon: "Ok"
});

})
