/**
 * Buscador de la portada: pregunta por WhatsApp si hay el producto.
 */
(function () {
    var form = document.getElementById('buscador');
    var cfg = window.siteConfig;
    if (!form || !cfg) return;
    var input = form.querySelector('#buscar');

    form.querySelectorAll('[data-chip]').forEach(function (chip) {
        chip.addEventListener('click', function () {
            input.value = chip.textContent.trim();
            input.focus();
        });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = input.value.trim();
        if (!q) {
            input.focus();
            input.setAttribute('placeholder', 'Escribe primero qué necesitas');
            return;
        }
        var msg = 'Hola, ¿tienen ' + q + '? Quisiera saber el precio y si hacen delivery.';
        window.open('https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
})();
