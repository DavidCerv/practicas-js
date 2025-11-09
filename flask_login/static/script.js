const socket = io();
const chatBox = document.getElementById("chat-box");
const input = document.getElementById("mensaje");

// Cargar mensajes previos al entrar
fetch("/mensajes")
  .then((res) => res.json())
  .then((mensajes) => {
    mensajes.forEach((m) => {
      const p = document.createElement("p");
      p.textContent = `${m.usuario}: ${m.mensaje}`;
      chatBox.appendChild(p);
    });
    chatBox.scrollTop = chatBox.scrollHeight;
  });

socket.on("message", (msg) => {
  const p = document.createElement("p");
  p.textContent = msg;
  chatBox.appendChild(p);
  chatBox.scrollTop = chatBox.scrollHeight;
});

function enviarMensaje() {
  const msg = input.value.trim();
  if (msg) {
    socket.send(msg);
    input.value = "";
  }
}
