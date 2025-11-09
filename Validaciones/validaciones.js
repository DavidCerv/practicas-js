document.getElementById("formulario").addEventListener("submit", function(event) {
  event.preventDefault(); // evita que el formulario se envíe directamente

  let nombre = document.getElementById("nombre").value.trim();
  let correo = document.getElementById("correo").value.trim();
  let edad = parseInt(document.getElementById("edad").value);

  let mensaje = "";

  // Validar nombre
  if (nombre.length < 3) {
    mensaje += "❌ El nombre debe tener al menos 3 caracteres.<br>";
  }

  // Validar nombre: solo letras y espacios
  let regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/; 
  if (!regexNombre.test(nombre)) {
    mensaje += "❌ El nombre solo debe contener letras y espacios.<br>";
  } else if (nombre.length < 3) {
    mensaje += "❌ El nombre debe tener al menos 3 caracteres.<br>";
  }

  // Validar edad
  if (isNaN(edad) || edad < 0 || edad > 120) {
    mensaje += "❌ La edad debe estar entre 0 y 120.<br>";
  }

  // Mostrar resultado
  if (mensaje === "") {
    document.getElementById("mensaje").innerHTML = "✅ Todo correcto, formulario enviado.";
    document.getElementById("mensaje").style.color = "green";
  } else {
    document.getElementById("mensaje").innerHTML = mensaje;
    document.getElementById("mensaje").style.color = "red";
  }
});
