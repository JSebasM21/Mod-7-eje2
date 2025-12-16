// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Obtener elementos del DOM
    const themeToggle = document.getElementById('checkbox');
    const htmlElement = document.documentElement;
    const messageBtn = document.getElementById('messageBtn');
    
    // Función para cambiar el tema
    function toggleTheme() {
        if (themeToggle.checked) {
            // Cambiar a modo oscuro
            htmlElement.setAttribute('data-theme', 'dark');
            // Guardar preferencia en localStorage
            localStorage.setItem('theme', 'dark');
        } else {
            // Cambiar a modo claro
            htmlElement.setAttribute('data-theme', 'light');
            // Guardar preferencia en localStorage
            localStorage.setItem('theme', 'light');
        }
        
        // Añadir clase para animación
        document.body.classList.add('theme-changing');
        setTimeout(() => {
            document.body.classList.remove('theme-changing');
        }, 300);
    }
    
    // Configurar el tema al cargar la página
    function setInitialTheme() {
        // Verificar si hay una preferencia guardada en localStorage
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme) {
            // Si hay tema guardado, aplicarlo
            htmlElement.setAttribute('data-theme', savedTheme);
            
            // Actualizar el estado del toggle
            themeToggle.checked = (savedTheme === 'dark');
        } else {
            // Si no hay tema guardado, usar el predeterminado (claro)
            themeToggle.checked = false;
        }
    }
    
    // Función para el botón de mensaje
    function handleMessageClick() {
        // Crear modal simple
        const modal = document.createElement('div');
        modal.className = 'message-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Contactar a Jhon Sebastian</h3>
                <p>¡Hola! Puedes contactarme a través de:</p>
                <div class="contact-options">
                    <div class="contact-option">
                        <i class="fas fa-envelope"></i>
                        <span>Correo: jsebasm21@example.com</span>
                    </div>
                    <div class="contact-option">
                        <i class="fab fa-linkedin"></i>
                        <span>LinkedIn: Jhon Sebastian</span>
                    </div>
                </div>
                <button class="btn btn-primary close-modal">Cerrar</button>
            </div>
        `;
        
        // Añadir estilos al modal
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .message-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                animation: fadeIn 0.3s ease;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            .modal-content {
                background: var(--bg-card);
                padding: 2rem;
                border-radius: 15px;
                max-width: 400px;
                width: 90%;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                animation: slideUp 0.3s ease;
            }
            
            @keyframes slideUp {
                from { transform: translateY(20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            .modal-content h3 {
                margin-top: 0;
                color: var(--color-blue);
                margin-bottom: 1rem;
            }
            
            .contact-options {
                margin: 1.5rem 0;
            }
            
            .contact-option {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 1rem;
                padding: 10px;
                background: rgba(67, 97, 238, 0.1);
                border-radius: 8px;
            }
            
            .contact-option i {
                color: var(--color-blue);
                font-size: 1.2rem;
            }
            
            .close-modal {
                width: 100%;
                margin-top: 1rem;
            }
        `;
        
        document.head.appendChild(modalStyles);
        document.body.appendChild(modal);
        
        // Cerrar modal
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modal);
            document.head.removeChild(modalStyles);
        });
        
        // Cerrar al hacer clic fuera del modal
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
                document.head.removeChild(modalStyles);
            }
        });
    }
    
    // Añadir eventos
    themeToggle.addEventListener('change', toggleTheme);
    messageBtn.addEventListener('click', handleMessageClick);
    
    // Configurar tema inicial
    setInitialTheme();
    
    // Añadir efecto de hover a los botones
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Añadir efecto de hover a los enlaces sociales
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Efecto de animación para la tarjeta al cargar
    const card = document.querySelector('.card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
    
    // Animación para el interruptor de tema
    const themeSwitchWrapper = document.querySelector('.theme-switch-wrapper');
    themeSwitchWrapper.style.opacity = '0';
    themeSwitchWrapper.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        themeSwitchWrapper.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        themeSwitchWrapper.style.opacity = '1';
        themeSwitchWrapper.style.transform = 'translateY(0)';
    }, 300);
});

// Añadir clase CSS para la animación del cambio de tema
const style = document.createElement('style');
style.textContent = `
    .theme-changing {
        transition: background-color 0.3s ease, color 0.3s ease;
    }
    
    .theme-changing * {
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
    }
`;
document.head.appendChild(style);