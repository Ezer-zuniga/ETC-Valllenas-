$(function () {
    'use strict';

    // Inicializar tooltips
    $('[data-bs-toggle="tooltip"]').tooltip();

    // Smooth scroll
    $('a[href^="#"]').on('click', function (e) {
        e.preventDefault();
        const target = this.hash;
        if ($(target).length) {
            $('html, body').animate({
                scrollTop: $(target).offset().top - 70
            }, 400);
        }
    });

    // Activar link actual en navbar
    const current = location.pathname;
    $('.navbar .nav-link').each(function () {
        const $this = $(this);
        if ($this.attr('href') === current || (current !== '/' && $this.attr('href').startsWith(current))) {
            $this.addClass('active');
        }
    });

    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('navbar-scrolled shadow-sm');
        } else {
            $('.navbar').removeClass('navbar-scrolled shadow-sm');
        }
    });

    // Contador de estadísticas
    $('.counter').each(function () {
        const $this = $(this);
        const target = parseInt($this.attr('data-target'));
        
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                $({ Counter: 0 }).animate({
                    Counter: target
                }, {
                    duration: 2000,
                    easing: 'swing',
                    step: function () {
                        $this.text(Math.ceil(this.Counter));
                    },
                    complete: function() {
                        $this.text(target);
                    }
                });
                observer.unobserve(entries[0].target);
            }
        });
        
        observer.observe(this);
    });

    // Filtro de maquinaria
    $('.filter-btn').on('click', function() {
        const filter = $(this).data('filter');
        
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        if (filter === 'all') {
            $('.machine-item').fadeIn(300);
        } else {
            $('.machine-item').hide();
            $(`.machine-item[data-category="${filter}"]`).fadeIn(300);
        }
    });

    // Validación de formularios
    $('.needs-validation').on('submit', function(event) {
        if (!this.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        }
        $(this).addClass('was-validated');
    });

    // Lazy loading de imágenes
    $('img[data-src]').each(function() {
        const img = $(this);
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    img.attr('src', img.data('src'));
                    img.removeAttr('data-src');
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(this);
    });

    // Botón volver arriba
    const $backToTop = $('.back-to-top');
    
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $backToTop.fadeIn();
        } else {
            $backToTop.fadeOut();
        }
    });

    $backToTop.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({scrollTop: 0}, 400);
    });

    // Animaciones al hacer scroll
    $('.animate-on-scroll').each(function() {
        const $element = $(this);
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    $element.addClass('animated');
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(this);
    });

    // Galería de imágenes con lightbox
    $('.gallery-item').on('click', function() {
        const imgSrc = $(this).find('img').attr('src');
        const title = $(this).data('title');
        
        const modal = `
            <div class="modal fade" id="imageModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${title}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <img src="${imgSrc}" class="img-fluid" alt="${title}">
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        $(modal).modal('show');
    });
});