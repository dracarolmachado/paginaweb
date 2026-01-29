// Loader
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader-wrapper');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);
});

// Barra de Progreso de Scroll
window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('progressBar').style.width = scrolled + '%';
});

// Partículas en Hero
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Ejecutar cuando cargue el DOM
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
});

// Menú mobile
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }

    // Formulario de contacto con validación
    const contactoForm = document.getElementById('contactoForm');
    if (contactoForm) {
        // Funciones de validación
        function validarEmail(email) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
        }

        function mostrarError(input, mensaje) {
            input.classList.add('error');
            const errorDiv = input.parentElement.querySelector('.error-message');
            if (errorDiv) {
                errorDiv.textContent = mensaje;
                errorDiv.style.display = 'block';
            }
        }

        function limpiarError(input) {
            input.classList.remove('error');
            const errorDiv = input.parentElement.querySelector('.error-message');
            if (errorDiv) {
                errorDiv.style.display = 'none';
            }
        }

        // Event listeners para validación en tiempo real
        const inputs = contactoForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validarCampo(this);
            });

            input.addEventListener('focus', function() {
                limpiarError(this);
            });
        });

        function validarCampo(input) {
            const valor = input.value.trim();
            const id = input.id;

            if (input.hasAttribute('required') && !valor) {
                mostrarError(input, 'Este campo es obligatorio');
                return false;
            }

            if (id === 'email' && valor && !validarEmail(valor)) {
                mostrarError(input, 'Por favor ingresa un email válido');
                return false;
            }

            if (id === 'telefono' && valor && !/^[\d\s\+\(\)\-]{7,}$/.test(valor)) {
                mostrarError(input, 'Por favor ingresa un teléfono válido');
                return false;
            }

            return true;
        }

        contactoForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validar todos los campos requeridos
            const campos = {
                nombre: this.querySelector('#nombre'),
                email: this.querySelector('#email'),
                mensaje: this.querySelector('#mensaje')
            };

            let formularioValido = true;
            for (let key in campos) {
                if (!validarCampo(campos[key])) {
                    formularioValido = false;
                }
            }

            if (!formularioValido) {
                alert('Por favor completa correctamente todos los campos obligatorios.');
                return;
            }

            // Obtener datos del formulario
            const nombre = campos.nombre.value.trim();
            const email = campos.email.value.trim();
            const telefono = this.querySelector('#telefono').value.trim();
            const asunto = this.querySelector('#asunto').value.trim();
            const mensaje = campos.mensaje.value.trim();

            // Crear mensaje para WhatsApp
            const whatsappMessage = `Hola, soy ${nombre}%0A%0A` +
                `*Asunto:* ${asunto || 'Consulta legal'}%0A%0A` +
                `*Mensaje:*%0A${mensaje}%0A%0A` +
                `*Email de contacto:* ${email}` +
                (telefono ? `%0A*Teléfono:* ${telefono}` : '');

            // Abrir WhatsApp con el mensaje
            const whatsappUrl = `https://wa.me/59897459711?text=${whatsappMessage}`;
            window.open(whatsappUrl, '_blank');

            // Mostrar mensaje de confirmación
            const sucessoDiv = document.createElement('div');
            sucessoDiv.className = 'success-message';
            sucessoDiv.textContent = '✓ ¡Gracias por tu mensaje! Serás redirigido a WhatsApp para completar el envío.';
            sucessoDiv.style.cssText = 'background-color: #4CAF50; color: white; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; animation: slideIn 0.3s ease;';
            
            contactoForm.insertBefore(sucessoDiv, contactoForm.firstChild);

            // Limpiar formulario
            this.reset();

            // Remover mensaje de éxito después de 5 segundos
            setTimeout(() => {
                sucessoDiv.remove();
            }, 5000);
        });
    }

    // Scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Efecto de desplazamiento en navbar
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }

        lastScrollTop = scrollTop;
    });
});

// Función para animar elementos cuando aparecen en viewport
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.servicio-card, .portfolio-item, .stat, .timeline-item').forEach(el => {
        observer.observe(el);
    });
}

// Ejecutar observador cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeElements);
} else {
    observeElements();
}

// Botón Scroll to Top
const scrollToTopBtn = document.getElementById('scrollToTop');

if (scrollToTopBtn) {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Animaciones al hacer scroll (Scroll Reveal)
function scrollReveal() {
    const reveals = document.querySelectorAll('.servicio-card, .testimonial-card, .faq-card, .emergency-card, .why-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in-up', 'visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    reveals.forEach(element => {
        element.classList.add('fade-in-up');
        observer.observe(element);
    });
}

// Ejecutar scroll reveal
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scrollReveal);
} else {
    scrollReveal();
}

// Efecto parallax en hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent && scrolled < hero.offsetHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / hero.offsetHeight * 0.8);
        }
    }
});

// Animaciones al hacer scroll (Scroll Reveal)
function scrollReveal() {
    const reveals = document.querySelectorAll('.servicio-card, .testimonial-card, .faq-card, .emergency-card, .why-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in-up', 'visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    reveals.forEach(element => {
        element.classList.add('fade-in-up');
        observer.observe(element);
    });
}

// Ejecutar scroll reveal
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scrollReveal);
} else {
    scrollReveal();
}

// Efecto parallax en hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent && scrolled < hero.offsetHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / hero.offsetHeight);
        }
    }
});

// Shake animation para WhatsApp cada 10 segundos
setInterval(() => {
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    if (whatsappBtn) {
        whatsappBtn.classList.add('shake');
        setTimeout(() => {
            whatsappBtn.classList.remove('shake');
        }, 500);
    }
}, 10000);

// Indicador de sección activa en navbar
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});
