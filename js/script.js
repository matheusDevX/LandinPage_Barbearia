// Seleciona elementos do DOM
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');
const navLinks = document.querySelectorAll('nav ul li a');

// Função para abrir/fechar menu com animação
const toggleMenu = () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');

    if (navMenu.classList.contains('active')) {
        // Adiciona efeito de slide/fade
        setTimeout(() => navMenu.classList.add('show'), 10);
    } else {
        navMenu.classList.remove('show');
    }
};

// Evento de clique no hamburguer
menuToggle.addEventListener('click', toggleMenu);

// Fecha o menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active', 'show');
        menuToggle.classList.remove('active');
    });
});

document.getElementById('btnAgendar').addEventListener('click', () => {
    window.location.href = 'https://api.whatsapp.com/send/?phone=5511999999999&text&type=phone_number&app_absent=0';
});

document.getElementById('btnContatar').addEventListener('click', () => {
    window.location.href = 'https://api.whatsapp.com/send/?phone=5511999999999&text&type=phone_number&app_absent=0';
});

document.getElementById('btnAbout').addEventListener('click', () => {
    window.location.href = "#about";
});