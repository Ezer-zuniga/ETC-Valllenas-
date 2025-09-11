// Optimización de imágenes y lazy loading
document.addEventListener('DOMContentLoaded', function() {
    initLazyLoading();
    initImageOptimization();
});

function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

function initImageOptimization() {
    const images = document.querySelectorAll('img:not([data-src])');
    
    images.forEach(img => {
        // Agregar clases para efectos de carga
        img.classList.add('image-fade');
        
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
        
        img.addEventListener('error', function() {
            // Cargar imagen de respaldo si la original falla
            this.src = '/assets/images/placeholder.jpg';
        });
    });
}

// Optimización de recursos
document.addEventListener('DOMContentLoaded', function() {
    // Precargar recursos críticos
    const preloadLinks = [
        '/assets/css/main.css',
        '/assets/js/main.js',
        '/assets/images/hero-bg.jpg'
    ];

    preloadLinks.forEach(link => {
        const preloadLink = document.createElement('link');
        preloadLink.href = link;
        preloadLink.rel = 'preload';
        preloadLink.as = link.endsWith('.css') ? 'style' : 
                        link.endsWith('.js') ? 'script' : 'image';
        document.head.appendChild(preloadLink);
    });
});
