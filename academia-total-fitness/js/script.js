// Inicializar ícones Lucide
lucide.createIcons();

// Ano atual no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Menu Mobile Toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Envio do Formulário de Aula Experimental para WhatsApp
const trialForm = document.getElementById('trial-form');
trialForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const objetivo = document.getElementById('objetivo').value;
  const turno = document.getElementById('turno').value;

  const phone = '5537999348151';
  const message = `Olá, equipe da *Academia Total Fitness*! 💪\n\nMeu nome é *${nome}* e gostaria de agendar uma *aula experimental*.\n\n• *Objetivo:* ${objetivo}\n• *Melhor horário:* ${turno}`;
  
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
});

// Botões dos Planos direcionando para WhatsApp
function openWhatsAppPlan(planName) {
  const phone = '5537999348151';
  const message = `Olá! Vi o site da *Academia Total Fitness* e gostaria de saber os valores e condições para o *${planName}*.`;
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
}
