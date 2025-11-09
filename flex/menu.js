// Seleccionamos los elementos
const menuBtn = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');

// Cuando el usuario hace clic
menuBtn.addEventListener('click', () => {
  // Alternar clase "active" en el sidebar
  sidebar.classList.toggle('active');
});
