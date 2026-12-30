import * as bootstrap from 'bootstrap';
import './planea-ui';

// disponible para los <script> que haya dentro de las vistas
window.bootstrap = bootstrap;

// nos sirve para reabrir un modal de borrar cuenta si la validación falló, una sustitucion a alpine
document.addEventListener('DOMContentLoaded', () => {
    // tooltips y popovers: bootstrap pide activarlos a mano
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
    document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => new bootstrap.Popover(el));

    const modal = document.querySelector('[data-open-on-error="true"]');
    if (modal) bootstrap.Modal.getOrCreateInstance(modal).show();

    //oculta mensaje tras unos segundos
    document.querySelectorAll('[data-auto-hide]').forEach((el) => {
        setTimeout(() => (el.hidden = true), Number(el.dataset.autoHide) || 2000);
    });
});
