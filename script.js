// 1. Selecciona el botón con el id "theme-toggle" del documento HTML
const toggleButton = document.getElementById('theme-toggle');

// 2. Agrega un evento que se ejecuta cuando el usuario hace clic en el botón
toggleButton.addEventListener('click', () => {
  
  // 3. Alterna (agrega o quita) la clase 'dark-mode' al elemento <body>
  // Si la clase no existe, la agrega → activa modo noche
  // Si ya existe, la quita → vuelve a modo día
  document.body.classList.toggle('dark-mode');
  
  // 4. Verifica si actualmente el modo oscuro está activo
  const darkModeActive = document.body.classList.contains('dark-mode');
  
  // 5. Cambia el texto del botón según el modo actual:
  // Si está en modo noche, muestra " Modo Noche"
  // Si está en modo día, muestra " Modo Día"
  toggleButton.textContent = darkModeActive ? 'Modo Noche' : 'Modo Día';
});