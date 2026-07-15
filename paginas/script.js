function openContactForm() {
    document.getElementById('contactModal').classList.add('active');
    const inp = document.getElementById('inp-nombre');
    if (inp) inp.focus();
}

function closeContactForm() {
    const modal = document.getElementById('contactModal');
    if (modal) modal.classList.remove('active');
    const form = document.getElementById('contactForm');
    if (form) {
        form.reset();
        form.style.display = '';
    }
    const success = document.getElementById('modalSuccess');
    if (success) success.style.display = 'none';
    const err = document.getElementById('submitError');
    if (err) err.style.display = 'none';
}

document.addEventListener('submit', async (event) => {
    if (!event.target.matches('#contactForm')) return;
    event.preventDefault();

    const form = event.target;
    const submitError = document.getElementById('submitError');
    const modalSuccess = document.getElementById('modalSuccess');

    submitError.style.display = 'none';
    modalSuccess.style.display = 'none';

    const datosFormulario = {
        nombre: document.getElementById('inp-nombre').value,
        correo: document.getElementById('inp-correo').value,
        telefono: document.getElementById('inp-tel').value,
        edad: document.getElementById('inp-edad').value
    };

    try {
        const response = await fetch('https://n8n-n8n.i4mjht.easypanel.host/webhook/2ba0d9db-7a13-420c-83da-2ee882308bf5', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datosFormulario)
        });

        if (!response.ok) {
            throw new Error(`Error del servidor: ${response.status}`);
        }

        const serverData = await response.json();

        form.style.display = 'none';
        modalSuccess.style.display = 'block';
        document.getElementById('responseData').textContent = JSON.stringify(serverData, null, 2);

        setTimeout(() => {
            closeContactForm();
        }, 4000);

    } catch (error) {
        console.error("La petición falló:", error);
        submitError.style.display = 'block';
        modalSuccess.style.display = 'none';
    }
});

// codigo para abrir imagenes en un lightbox (diseno_grafico.html)
document.addEventListener("DOMContentLoaded", () => {
    const lightbox = document.getElementById('lightbox');
    const fullImage = document.getElementById('full-image');
    const closeBtn = document.querySelector('.close');

    // Validación de seguridad
    if (!lightbox || !fullImage || !closeBtn) {
        console.error("Error: No se encontraron elementos del lightbox en el HTML. Revisa los IDs.");
        return; // Detiene la ejecución para que no cause errores
    }

    const images = document.querySelectorAll('.project-card img');

    images.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'block';
            fullImage.src = img.src;
        });
    });

    closeBtn.addEventListener('click', () => { lightbox.style.display = 'none'; });
    lightbox.addEventListener('click', () => { lightbox.style.display = 'none'; });
});