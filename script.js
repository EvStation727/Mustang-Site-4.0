document.addEventListener('DOMContentLoaded', function() {
    
    // Animação dos cards da galeria
    const cards = document.querySelectorAll('.galeria-card');
    const cardObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, cardObserverOptions);
    
    cards.forEach(card => {
        card.classList.add('hidden');
        cardObserver.observe(card);
    });

    // Funcionalidade de Animação de Seções na Rolagem
    const sections = document.querySelectorAll('.performance-section, .specs-section, .optional-packages-section, .curiosities-section, .comparisons-section, .video-section, .contato-section');
    
    const sectionObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-visible');
                observer.unobserve(entry.target);
            }
        });
    }, sectionObserverOptions);

    sections.forEach(section => {
        section.classList.add('section-hidden');
        sectionObserver.observe(section);
    });

    // Funcionalidade dos Modais
    const cardTriggers = document.querySelectorAll('.galeria-card');
    
    cardTriggers.forEach(card => {
        card.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'block';
            }
        });
    });

    const closeButtons = document.querySelectorAll('.modal .close-btn');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Funcionalidade do botão de voltar ao topo
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('hidden');
        } else {
            backToTopBtn.classList.add('hidden');
        }
    });

    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Nova funcionalidade: Navegação Ativa
    const navLinks = document.querySelectorAll('header nav a');
    const allSections = document.querySelectorAll('section[id]');

    const activeNavObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const id = entry.target.getAttribute('id');
            const navLink = document.querySelector(`header nav a[href="#${id}"]`);

            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                if (navLink) {
                    navLink.classList.add('active');
                }
            } else {
                if (navLink) {
                    navLink.classList.remove('active');
                }
            }
        });
    }, {
        rootMargin: '0px 0px -50% 0px',
        threshold: 0.5
    });

    allSections.forEach(section => {
        activeNavObserver.observe(section);
    });
    
    // Validação do formulário de contato e mensagem de sucesso
    const form = document.querySelector('.contato-form');
    const successMessage = document.getElementById('success-message');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const mensagem = document.getElementById('mensagem');
        
        removeErrorMessages();
        
        let isValid = true;
        
        if (nome.value.trim() === '') {
            showError(nome, 'Por favor, preencha seu nome.');
            isValid = false;
        }
        
        if (email.value.trim() === '') {
            showError(email, 'Por favor, preencha seu e-mail.');
            isValid = false;
        } else if (!isValidEmail(email.value.trim())) {
            showError(email, 'Por favor, insira um e-mail válido.');
            isValid = false;
        }

        if (mensagem.value.trim() === '') {
            showError(mensagem, 'Por favor, escreva uma mensagem.');
            isValid = false;
        }
        
        if (isValid) {
            // Esconde o formulário
            form.style.display = 'none';

            // Exibe a mensagem de sucesso e remove a classe hidden
            successMessage.style.display = 'block';
            setTimeout(() => {
                successMessage.classList.add('visible');
            }, 10);
            
            // Opcional: Esconde a mensagem e exibe o formulário novamente após 5 segundos
            setTimeout(() => {
                successMessage.classList.remove('visible');
                setTimeout(() => {
                    successMessage.style.display = 'none';
                    form.style.display = 'flex';
                    form.reset();
                }, 500); // tempo para a transição terminar
            }, 5000); // 5 segundos
        }
    });

    // Função para exibir mensagem de erro
    function showError(input, message) {
        const parent = input.parentElement;
        const error = document.createElement('div');
        error.classList.add('error-message');
        error.textContent = message;
        parent.appendChild(error);
        input.classList.add('input-error');
    }

    // Função para remover as mensagens de erro
    function removeErrorMessages() {
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => error.remove());
        
        const inputs = document.querySelectorAll('.input-error');
        inputs.forEach(input => input.classList.remove('input-error'));
    }
    
    // Função para validar o formato do e-mail
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});