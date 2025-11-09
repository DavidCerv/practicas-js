const formRegister = document.querySelector(".form-register");
const inputUser = document.querySelector(".form-register input[type='text']");
const inputEmail = document.querySelector(".form-register input[type='email']");
const inputPassword = document.querySelector(".form-register input[type='password']");
const alertaError = document.querySelector(".alerta-error");
const alertaExito = document.querySelector(".alerta-exito");

const userNameRegex = /^[a-zA-Z0-9\_\-]{4,16}$/;
const emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
const passwordRegex = /^.{4,12}$/;

const estadoValidacionCampos = {
    userName: false,
    userEmail: false,
    userPassword: false
};

document.addEventListener("DOMContentLoaded", () => {
    formRegister.addEventListener("submit", (e) => {
        e.preventDefault;
        enviarFormulario(); 
    });

    inputUser.addEventListener("input", () => {
        validaCampo(userNameRegex, inputUser, "El nombre de usuario no es válido tiene que ser de 4 a 16 caracteres y no puede contener caracteres especiales a excepcion de ('_') y ('-').")
    })

    inputEmail.addEventListener("input", () => {
        validaCampo(emailRegex, inputEmail, "El correo solo puede contener letras, números, puntos, guiones y guiones bajos.")
    })

    inputPassword.addEventListener("input", () => {
        validaCampo(passwordRegex, inputPassword, "La contraseña debe tener entre 4 y 12 caracteres.")
    })

})
   
function validaCampo(regularExpression, campo, mensaje) {
    const validarCampo = regularExpression.test(campo.value);
    if (validarCampo) {
        eliminarAlerta(campo.parentElement.parentElement);
        estadoValidacionCampos[campo.name] = true;
        campo.parentElement.classList.remove("error");
        return;
    } else {
        estadoValidacionCampos[campo.name] = false;
        mostrarAlerta(campo.parentElement.parentElement, mensaje)
        campo.parentElement.classList.add("error");
        console.log(mensaje);
    }
}

function mostrarAlerta(referencia, mensaje) {
    eliminarAlerta(referencia);
    const alertaDiv = document.createElement("div");
    alertaDiv.classList.add("alerta");
    alertaDiv.textContent = mensaje;
    referencia.appendChild(alertaDiv);
}

function eliminarAlerta(referencia) {
    const alerta = referencia.querySelector(".alerta");
    if (alerta) {
        alerta.remove();
    }
}


function enviarFormulario() {
if (estadoValidacionCampos.userName && estadoValidacionCampos.userEmail && estadoValidacionCampos.userPassword) {
   alertaExito.classList.add("alertaExito");
   alertaError.classList.remove("alertaError");
    formRegister.reset();
    return;
}
 alertaExito.classList.remove("alertaExito");
 alertaError.classList.add("alertaError");
}

