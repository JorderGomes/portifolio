// Inicializa Lucide icons
lucide.createIcons();

// 1. Lógica do Menu Mobile
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// 2. Lógica para fechar o menu ao clicar em um link (em mobile)
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// 3. Lógica básica de submissão do formulário (apenas demonstração, não envia dados reais)
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simulação de envio
    const name = document.getElementById('inputName').value;
    const messageBox = document.createElement('div');
    messageBox.className = 'fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[100]';
    messageBox.innerHTML = `
                <div class="bg-secondary-dark p-8 rounded-xl max-w-sm text-center shadow-2xl border border-accent-teal">
                    <h3 class="text-2xl font-bold text-accent-teal mb-4">Mensagem Recebida!</h3>
                    <p class="text-text-light mb-6">Obrigado, ${name}! Sua mensagem foi enviada com sucesso (apenas simulação). Entrarei em contato em breve.</p>
                    <button id="close-message" class="px-6 py-2 bg-accent-teal text-primary-dark rounded-full font-semibold hover:bg-opacity-90 transition">
                        Fechar
                    </button>
                </div>
            `;
    document.body.appendChild(messageBox);

    document.getElementById('close-message').addEventListener('click', () => {
        document.body.removeChild(messageBox);
        contactForm.reset();
    });
});

// 4. Adiciona a classe scroll-offset a todas as seções para ajuste do scroll
document.querySelectorAll('section:not(#home)').forEach(section => {
    section.classList.add('scroll-offset');
});
