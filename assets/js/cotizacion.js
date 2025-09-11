// Formulario de Cotización
document.addEventListener('DOMContentLoaded', function() {
    const cotizacionForm = document.getElementById('cotizacion-form');
    if (cotizacionForm) {
        cotizacionForm.addEventListener('submit', handleCotizacionSubmit);
    }
});

async function handleCotizacionSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const submitButton = e.target.querySelector('button[type="submit"]');
    
    try {
        submitButton.disabled = true;
        submitButton.innerHTML = 'Enviando...';
        
        // Aquí iría tu lógica de envío de formulario
        const response = await fetch('/api/cotizacion', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            mostrarMensaje('¡Gracias! Nos pondremos en contacto contigo pronto.', 'success');
            e.target.reset();
        } else {
            throw new Error('Error al enviar el formulario');
        }
    } catch (error) {
        mostrarMensaje('Hubo un error al enviar tu solicitud. Por favor, intenta nuevamente.', 'error');
    } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Solicitar Cotización';
    }
}

function mostrarMensaje(mensaje, tipo) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${tipo === 'success' ? 'success' : 'danger'} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}
