document.addEventListener('DOMContentLoaded', function() {

    // 1. LOGICA SCROLL HEADER
    const stickyHeader = document.getElementById('header-sticky');
    const scrollThreshold = 180;

    window.addEventListener('scroll', function() {
        if (stickyHeader) { // Controllo sicurezza: esiste l'elemento?
            if (window.scrollY > scrollThreshold) {
                stickyHeader.classList.add('visible');
            } else {
                stickyHeader.classList.remove('visible');
            }
        }
    });

    // 2. LOGICA BARRA DI RICERCA
    const toggleBtn = document.getElementById('toggle-search');
    const searchContainer = document.getElementById('search-container');
    const searchInput = document.getElementById('search-input');

    if (toggleBtn && searchContainer) {
        toggleBtn.addEventListener('click', function(e) {
            // Impedisce che il click chiuda subito la barra
            e.stopPropagation();

            // Aggiunge o toglie la classe che fa apparire il form nel CSS
            searchContainer.classList.toggle('is-active');

            // Se la barra è aperta, mette il cursore dentro l'input
            if (searchContainer.classList.contains('is-active')) {
                searchInput.focus();
            }
        });

        // Chiude la barra se clicchi fuori (ovunque nel documento)
        document.addEventListener('click', function(e) {
            if (!searchContainer.contains(e.target)) {
                searchContainer.classList.remove('is-active');
            }
        });
    } else {
        console.error("Errore: Elementi della ricerca non trovati nell'HTML!");
    }
});