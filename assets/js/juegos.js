/* Toriku · desplegable «Games» de la cabecera: abre y cierra sin JS (<details>); aquí solo se cierra con Esc o clic fuera. */
(() => {
  const juegos = document.querySelector('.nav .juegos');
  if (!juegos) return;
  document.addEventListener('click', e => { if (!juegos.contains(e.target) || e.target.closest('.juegos a')) juegos.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !juegos.open) return;
    juegos.open = false; juegos.querySelector('summary').focus();
  });
})();
