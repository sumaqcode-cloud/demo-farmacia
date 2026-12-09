/**
 * Contact JS - 09 Farmacia Template
 * El formulario arma el mensaje y abre WhatsApp sin bloqueos de popup.
 */

document.addEventListener('DOMContentLoaded', initContactForm);

function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    const config = window.siteConfig;
    if (!form || !config) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = new FormData(form);
        const name = String(data.get('name') || '').trim();
        const phone = String(data.get('phone') || '').trim();
        const detail = String(data.get('message') || '').trim();

        const intro = config.messages?.order || 'Hola, deseo realizar un pedido.';
        let message = `${intro}\n\n*Solicitud de pedido*\n- Cliente: ${name}`;

        if (phone) message += `\n- Teléfono: ${phone}`;
        message += `\n- Detalle: ${detail}`;

        const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;

        // Se abre en el mismo evento de submit: el navegador lo permite.
        const opened = window.open(url, '_blank');

        if (opened) {
            opened.opener = null;
        } else {
            // Si el navegador bloquea la pestaña nueva, navegamos directo a WhatsApp.
            window.location.href = url;
        }

        showStatus(status);
        form.reset();
    });

    form.addEventListener('input', () => status?.classList.remove('is-visible'));
}

function showStatus(status) {
    if (!status) return;
    status.classList.add('is-visible');
    window.clearTimeout(showStatus.timer);
    showStatus.timer = window.setTimeout(() => {
        status.classList.remove('is-visible');
    }, 7000);
}
