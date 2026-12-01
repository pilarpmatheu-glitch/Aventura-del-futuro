
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

function mostrarRegistro() {
    document.getElementById("login").style.display = "none";
    document.getElementById("registro").style.display = "block";
}

function mostrarLogin() {
    document.getElementById("registro").style.display = "none";
    document.getElementById("login").style.display = "block";
}

function registrarse() {

    let usuario = document.getElementById("usuarioRegistro").value;
    let clave = document.getElementById("claveRegistro").value;

    if (usuario == "" || clave == "") {
        document.getElementById("mensajeRegistro").innerText = "Completá todos los campos";
        return;
    }

    let existe = usuarios.find(u => u.usuario == usuario);

    if (existe) {
        document.getElementById("mensajeRegistro").innerText = "Ese usuario ya existe";
    } else {

        usuarios.push({
            usuario: usuario,
            clave: clave
        });

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        document.getElementById("mensajeRegistro").innerText = "Cuenta creada correctamente";

        mostrarLogin();
    }
}

function iniciarSesion() {

    let usuario = document.getElementById("usuarioLogin").value;
    let clave = document.getElementById("claveLogin").value;

    let encontrado = usuarios.find(u => u.usuario == usuario && u.clave == clave);

    if (encontrado) {

        localStorage.setItem("sesion", usuario);

        mostrarPrincipal();

    } else {

        document.getElementById("mensaje").innerText = "No estás registrado o los datos son incorrectos. Registrate.";

    }
}

function mostrarPrincipal() {

    document.getElementById("login").style.display = "none";
    document.getElementById("registro").style.display = "none";
    document.getElementById("principal").style.display = "block";

    document.getElementById("bienvenida").innerText =
        "Hola, " + localStorage.getItem("sesion");
}

function cerrarSesion() {

    localStorage.removeItem("sesion");

    document.getElementById("principal").style.display = "none";
    document.getElementById("login").style.display = "block";

}

window.onload = function() {

    if (localStorage.getItem("sesion")) {
        mostrarPrincipal();
    } else {
        mostrarLogin();
    }

};
