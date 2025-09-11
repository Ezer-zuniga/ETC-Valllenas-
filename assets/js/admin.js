// Admin Dashboard Functionality
class AdminDashboard {
    constructor() {
        this.initializeSidebar();
        this.initializeDataTables();
        this.initializeCharts();
        this.setupEventListeners();
        this.setupFilterHandlers();
        this.initializeTheme();
        this.initializeNotifications();
        this.initializeSearchBar();
        this.setupAutosave();
        this.initializeActiveLinks();
        this.setupResponsiveLayout();
        this.initializeTooltips();
        this.setupCounters();
    }

    initializeActiveLinks() {
        const currentPath = window.location.pathname;
        const fileName = currentPath.split('/').pop();
        
        document.querySelectorAll('.admin-sidebar .nav-link').forEach(link => {
            const href = link.getAttribute('href');
            if (href === fileName || (fileName === '' && href === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    setupResponsiveLayout() {
        const sidebarToggle = document.querySelector('#sidebarToggle');
        const adminSidebar = document.querySelector('.admin-sidebar');
        const closeBtn = document.querySelector('.close-sidebar');

        if (sidebarToggle && adminSidebar) {
            sidebarToggle.addEventListener('click', () => {
                adminSidebar.classList.toggle('show');
                document.body.classList.toggle('sidebar-open');
            });

            document.addEventListener('click', (e) => {
                if (window.innerWidth < 992 &&
                    !adminSidebar.contains(e.target) &&
                    !sidebarToggle.contains(e.target) &&
                    adminSidebar.classList.contains('show')) {
                    adminSidebar.classList.remove('show');
                    document.body.classList.remove('sidebar-open');
                }
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                adminSidebar.classList.remove('show');
                document.body.classList.remove('sidebar-open');
            });
        }
    }

    initializeTooltips() {
        const tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
        tooltips.forEach(tooltip => {
            new bootstrap.Tooltip(tooltip);
        });
    }

    setupCounters() {
        const counters = document.querySelectorAll('.counter-value');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target')) || 0;
            const duration = 1500;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };

            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    updateCounter();
                    observer.unobserve(counter);
                }
            });

            observer.observe(counter);
        });
    }

    // Sidebar functionality
    initializeSidebar() {
        const toggleBtn = document.getElementById('sidebarToggle');
        const sidebar = document.querySelector('.admin-sidebar');
        
        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', () => {
                sidebar.classList.toggle('show');
                document.body.classList.toggle('sidebar-open');
            });

            // Close sidebar on click outside on mobile
            document.addEventListener('click', (e) => {
                if (window.innerWidth < 992 &&
                    !sidebar.contains(e.target) &&
                    !toggleBtn.contains(e.target) &&
                    sidebar.classList.contains('show')) {
                    sidebar.classList.remove('show');
                    document.body.classList.remove('sidebar-open');
                }
            });
        }
    }

    // DataTables initialization
    initializeDataTables() {
        const tables = document.querySelectorAll('.datatable');
        tables.forEach(table => {
            if (table && !$.fn.DataTable.isDataTable(table)) {
                $(table).DataTable({
                    responsive: true,
                    language: {
                        url: '//cdn.datatables.net/plug-ins/1.13.1/i18n/es-ES.json'
                    },
                    dom: '<"d-flex justify-content-between align-items-center mb-3"lf>rt<"d-flex justify-content-between align-items-center"ip>',
                    pageLength: 10,
                    lengthMenu: [[10, 25, 50, -1], [10, 25, 50, "Todos"]],
                    order: [],
                    columnDefs: [
                        {
                            targets: -1,
                            orderable: false,
                            searchable: false
                        }
                    ]
                });
            }
        });
    }

    // Charts initialization using Chart.js
    initializeCharts() {
        // Equipment Status Chart
        const equipmentCtx = document.getElementById('equipmentStatusChart');
        if (equipmentCtx) {
            new Chart(equipmentCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Disponible', 'Alquilado', 'Mantenimiento', 'Reparación'],
                    datasets: [{
                        data: [28, 8, 4, 2],
                        backgroundColor: [
                            'rgba(40, 167, 69, 0.8)',
                            'rgba(23, 162, 184, 0.8)',
                            'rgba(255, 193, 7, 0.8)',
                            'rgba(220, 53, 69, 0.8)'
                        ],
                        borderColor: [
                            'rgba(40, 167, 69, 1)',
                            'rgba(23, 162, 184, 1)',
                            'rgba(255, 193, 7, 1)',
                            'rgba(220, 53, 69, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }

        // Monthly Revenue Chart
        const revenueCtx = document.getElementById('monthlyRevenueChart');
        if (revenueCtx) {
            new Chart(revenueCtx, {
                type: 'bar',
                data: {
                    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
                    datasets: [{
                        label: 'Ingresos (S/)',
                        data: [185000, 210000, 195000, 220000, 245000, 265000, 280000, 275000, 285750, 0, 0, 0],
                        backgroundColor: 'rgba(54, 162, 235, 0.8)',
                        borderColor: 'rgba(54, 162, 235, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return 'S/ ' + value.toLocaleString();
                                }
                            }
                        }
                    }
                }
            });
        }
    }

    // Event Listeners
    setupEventListeners() {
        // Form submissions
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', this.handleFormSubmit.bind(this));
        });

        // Delete confirmations
        const deleteButtons = document.querySelectorAll('[data-action="delete"]');
        deleteButtons.forEach(button => {
            button.addEventListener('click', this.handleDelete.bind(this));
        });

        // Status updates
        const statusSelects = document.querySelectorAll('.status-select');
        statusSelects.forEach(select => {
            select.addEventListener('change', this.handleStatusChange.bind(this));
        });

        // Refresh data button
        const refreshBtn = document.getElementById('refreshData');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.showToast('info', 'Actualizando datos...');
                setTimeout(() => {
                    this.showToast('success', 'Datos actualizados correctamente');
                }, 1500);
            });
        }

        // Download report button
        const downloadBtn = document.getElementById('downloadReport');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                this.showToast('info', 'Generando reporte...');
                setTimeout(() => {
                    this.showToast('success', 'Reporte descargado correctamente');
                }, 2000);
            });
        }

        // Chart period buttons
        const periodButtons = document.querySelectorAll('[data-period]');
        periodButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                document.querySelectorAll('[data-period]').forEach(btn => {
                    btn.classList.remove('active');
                });
                e.target.classList.add('active');
                this.updateChartPeriod(e.target.dataset.period);
            });
        });
    }

    // Filter Handlers
    setupFilterHandlers() {
        const filterInputs = document.querySelectorAll('[data-filter]');
        filterInputs.forEach(input => {
            input.addEventListener('change', () => this.applyFilters());
            input.addEventListener('keyup', () => this.applyFilters());
        });
    }

    // Form submission handler
    async handleFormSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        // Validate passwords match
        if (form.id === 'formNuevoUsuario') {
            const password = document.getElementById('passwordUsuario');
            const confirmPassword = document.getElementById('confirmarPassword');
            
            if (password && confirmPassword && password.value !== confirmPassword.value) {
                this.showToast('error', 'Las contraseñas no coinciden');
                return;
            }
        }

        try {
            this.showLoading();
            // Simulated API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            this.showToast('success', 'Operación completada con éxito');
            
            // Close modal if exists
            const modalElement = document.getElementById(form.closest('.modal')?.id);
            if (modalElement) {
                const modal = bootstrap.Modal.getInstance(modalElement);
                if (modal) modal.hide();
            }
            
            form.reset();
        } catch (error) {
            this.showToast('error', 'Error al procesar la solicitud');
        } finally {
            this.hideLoading();
        }
    }

    // Delete confirmation handler
    handleDelete(e) {
        const button = e.target.closest('[data-action="delete"]');
        if (!button) return;
        
        const itemId = button.dataset.id;
        const itemType = button.dataset.type || 'elemento';

        if (confirm(`¿Está seguro de eliminar este ${itemType}?`)) {
            this.showLoading();
            // Simulated delete operation
            setTimeout(() => {
                this.showToast('success', `${itemType} eliminado correctamente`);
                this.hideLoading();
                
                // Remove the element from DOM (simulation)
                const row = button.closest('tr');
                if (row) {
                    row.remove();
                }
            }, 1000);
        }
    }

    // Status change handler
    async handleStatusChange(e) {
        const select = e.target;
        const itemId = select.dataset.id;
        const newStatus = select.value;
        const originalValue = select.dataset.originalValue;

        try {
            this.showLoading();
            // Simulated API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            this.showToast('success', 'Estado actualizado correctamente');
            select.dataset.originalValue = newStatus;
        } catch (error) {
            this.showToast('error', 'Error al actualizar el estado');
            select.value = originalValue;
        } finally {
            this.hideLoading();
        }
    }

    // Filter application
    applyFilters() {
        const table = $('.datatable').DataTable();
        if (!table) return;

        table.search('').columns().search('').draw();

        document.querySelectorAll('[data-filter]').forEach(input => {
            const filterName = input.dataset.filter;
            const filterValue = input.value.trim();
            
            if (filterValue) {
                table.column(`${filterName}:name`).search(filterValue).draw();
            }
        });
    }

    // Loading indicator
    showLoading() {
        if (document.querySelector('.loading-overlay')) return;
        
        const overlay = document.createElement('div');
        overlay.className = 'loading-overlay';
        overlay.innerHTML = `
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Cargando...</span>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    hideLoading() {
        const overlay = document.querySelector('.loading-overlay');
        if (overlay) {
            overlay.remove();
        }
    }

    // Toast notifications
    showToast(type, message) {
        const toast = document.createElement('div');
        toast.className = `toast align-items-center text-white bg-${type} border-0`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'assertive');
        toast.setAttribute('aria-atomic', 'true');
        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        `;

        const container = document.querySelector('.toast-container') || (() => {
            const cont = document.createElement('div');
            cont.className = 'toast-container position-fixed top-0 end-0 p-3';
            document.body.appendChild(cont);
            return cont;
        })();

        container.appendChild(toast);
        
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        
        // Eliminar el toast después de que se oculte
        toast.addEventListener('hidden.bs.toast', () => {
            toast.remove();
        });
    }

    // Tema claro/oscuro
    initializeTheme() {
        const themeSwitcher = document.getElementById('themeSwitcher');
        if (themeSwitcher) {
            const currentTheme = localStorage.getItem('admin-theme') || 'light';
            document.body.setAttribute('data-theme', currentTheme);
            themeSwitcher.checked = currentTheme === 'dark';

            themeSwitcher.addEventListener('change', () => {
                const theme = themeSwitcher.checked ? 'dark' : 'light';
                document.body.setAttribute('data-theme', theme);
                localStorage.setItem('admin-theme', theme);
                this.updateChartsTheme(theme);
            });
        }
    }

    // Sistema de notificaciones en tiempo real
    initializeNotifications() {
        const notificationsList = document.querySelector('.notification-list');
        const notificationBadge = document.querySelector('.notification-badge');
        let unreadCount = 3; // Starting with 3 notifications

        // Simular notificaciones iniciales
        const initialNotifications = [
            {
                title: 'Mantenimiento programado',
                message: 'Excavadora CAT 320 requiere mantenimiento en 2 días',
                time: '2 min',
                type: 'warning'
            },
            {
                title: 'Nuevo proyecto asignado',
                message: 'Se ha asignado nuevo proyecto en Lima',
                time: '5 min',
                type: 'info'
            },
            {
                title: 'Actualización de estado',
                message: 'Maquinaria ID-156 cambió a "En mantenimiento"',
                time: '10 min',
                type: 'success'
            }
        ];

        // Agregar notificaciones iniciales
        if (notificationsList) {
            initialNotifications.forEach(notification => {
                this.addNotification(notification, notificationsList);
            });
        }

        // Actualizar contador
        if (notificationBadge) {
            notificationBadge.textContent = unreadCount;
            notificationBadge.style.display = unreadCount > 0 ? 'block' : 'none';
        }

        // Marcar como leídas al hacer clic en el dropdown
        const notificationDropdown = document.querySelector('.notification-dropdown');
        if (notificationDropdown) {
            notificationDropdown.addEventListener('click', (e) => {
                if (e.target.closest('.dropdown-item')) {
                    unreadCount = Math.max(0, unreadCount - 1);
                    if (notificationBadge) {
                        notificationBadge.textContent = unreadCount;
                        notificationBadge.style.display = unreadCount > 0 ? 'block' : 'none';
                    }
                    e.target.closest('.notification-item')?.classList.remove('unread');
                }
            });
        }
    }

    addNotification(notification, container) {
        const notificationElement = document.createElement('a');
        notificationElement.className = `dropdown-item notification-item unread ${notification.type}`;
        notificationElement.href = '#';
        notificationElement.innerHTML = `
            <div class="d-flex align-items-center">
                <div class="flex-shrink-0 text-${notification.type}">
                    <i class="fas fa-${this.getNotificationIcon(notification.type)}"></i>
                </div>
                <div class="flex-grow-1 ms-3">
                    <div class="small">${notification.title}</div>
                    <div class="small text-muted">${notification.message}</div>
                    <span class="small text-muted">${notification.time}</span>
                </div>
            </div>
        `;
        container.prepend(notificationElement);
    }

    getNotificationIcon(type) {
        switch(type) {
            case 'success': return 'check-circle';
            case 'warning': return 'exclamation-triangle';
            case 'danger': return 'times-circle';
            case 'info':
            default: return 'info-circle';
        }
    }

    // Barra de búsqueda avanzada
    initializeSearchBar() {
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            let searchTimeout;
            
            searchInput.addEventListener('input', (e) => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    this.performSearch(e.target.value);
                }, 300);
            });
        }
    }

    async performSearch(query) {
        if (query.length < 2) return;

        try {
            this.showLoading();
            // Simulación de búsqueda
            await new Promise(resolve => setTimeout(resolve, 500));
            
            // Aquí iría la lógica real de búsqueda
            const results = this.mockSearchResults(query);
            this.displaySearchResults(results);
        } catch (error) {
            this.showToast('error', 'Error en la búsqueda');
        } finally {
            this.hideLoading();
        }
    }

    mockSearchResults(query) {
        return [
            { type: 'equipo', name: 'Excavadora CAT 320', url: 'gestion-maquinaria.html' },
            { type: 'proyecto', name: 'Construcción Carretera Central', url: 'gestion-proyectos.html' },
            { type: 'cliente', name: 'Constructora ABC', url: 'gestion-clientes.html' }
        ].filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase())
        );
    }

    displaySearchResults(results) {
        const resultsContainer = document.querySelector('.search-results');
        if (resultsContainer) {
            if (results.length === 0) {
                resultsContainer.innerHTML = '<div class="p-2 text-center text-muted">No se encontraron resultados</div>';
            } else {
                resultsContainer.innerHTML = results.map(result => `
                    <a href="${result.url}" class="dropdown-item">
                        <div class="d-flex align-items-center">
                            <i class="fas fa-${this.getIconForType(result.type)} me-2"></i>
                            <div>
                                <div class="fw-bold">${result.name}</div>
                                <div class="small text-muted">${result.type}</div>
                            </div>
                        </div>
                    </a>
                `).join('');
            }
        }
    }

    getIconForType(type) {
        const icons = {
            equipo: 'truck',
            proyecto: 'project-diagram',
            cliente: 'user'
        };
        return icons[type] || 'search';
    }

    // Autoguardado de formularios
    setupAutosave() {
        const forms = document.querySelectorAll('[data-autosave]');
        forms.forEach(form => {
            const formId = form.id || 'form_' + Math.random().toString(36).substr(2, 9);
            const savedData = localStorage.getItem(`autosave_${formId}`);
            
            if (savedData) {
                this.restoreFormData(form, JSON.parse(savedData));
            }

            form.addEventListener('input', () => {
                const formData = this.serializeForm(form);
                localStorage.setItem(`autosave_${formId}`, JSON.stringify(formData));
            });

            // Limpiar autoguardado al enviar el formulario
            form.addEventListener('submit', () => {
                localStorage.removeItem(`autosave_${formId}`);
            });
        });
    }

    serializeForm(form) {
        const formData = new FormData(form);
        const data = {};
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        return data;
    }

    restoreFormData(form, data) {
        Object.entries(data).forEach(([key, value]) => {
            const input = form.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = value;
            }
        });
    }

    // Actualizar período del gráfico
    updateChartPeriod(period) {
        this.showToast('info', `Cambiando a vista ${period}`);
        // Aquí iría la lógica real para actualizar los datos del gráfico
    }

    // Actualizar temas de gráficos
    updateChartsTheme(theme) {
        // Esta función actualizaría los colores de los gráficos según el tema
        console.log('Actualizando gráficos para tema:', theme);
    }
}

// Initialize admin dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AdminDashboard();
});

// Initialize Select2 when available
if (typeof $.fn.select2 !== 'undefined') {
    $(document).ready(function() {
        $('.select2').select2({
            theme: 'bootstrap-5',
            width: '100%',
            placeholder: 'Seleccionar...',
            allowClear: true
        });
    });
}