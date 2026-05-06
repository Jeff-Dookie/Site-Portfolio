document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    const themeToggle = document.getElementById('theme-toggle');

    // 1. Validação e Simulação de Envio do Formulário
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação simples
        if (nome === '' || email === '' || mensagem === '') {
            showMessage('Por favor, preencha todos os campos.', 'error');
            return;
        }

        if (!validateEmail(email)) {
            showMessage('Por favor, insira um e-mail válido.', 'error');
            return;
        }

        // Simulação de envio (conforme requisito 5 da atividade)
        showMessage('Mensagem enviada com sucesso!', 'success');
        contactForm.reset();
    });

    // 2. Alternância de Tema (Requisito de Interação Simples)
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? 'Tema Claro' : 'Tema Escuro';
    });

    // Funções Auxiliares
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = type; // 'success' ou 'error'
        formMessage.classList.remove('hidden');

        // Esconder após 5 segundos
        setTimeout(() => {
            formMessage.classList.add('hidden');
        }, 5000);
    }
});
