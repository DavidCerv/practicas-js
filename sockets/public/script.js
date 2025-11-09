const socket = io();

const input = document.getElementById("mensaje");
const btn = document.getElementById("enviar");
const lista = document.getElementById("mensajes");

btn.onclick = () => {
  const texto = input.value.trim();
  if (texto !== "") {
    socket.emit("mensaje", texto);
    input.value = "";
  }
};

socket.on("mensaje", (data) => {
  const li = document.createElement("li");
  li.textContent = `${data.id.slice(0, 5)}: ${data.msg}`;
  lista.appendChild(li);
});
