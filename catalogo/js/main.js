// Importa os dados do catálogo (categorias e itens) do arquivo data.js
import { categories } from './data.js';
// Importa a função que cria um carrossel visual para cada categoria
import { createCarousel } from './components/Carousel.js';

// Executa este código somente depois que toda a página for carregada
document.addEventListener('DOMContentLoaded', () => {
    // Lê do armazenamento local do navegador o nome do perfil ativo
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    // Lê do armazenamento local o caminho da imagem do perfil ativo
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    // Se existir nome e imagem salvos, atualiza a interface do usuário
    if (nomePerfil && imagemPerfil) {
        // Procura o elemento onde o nome do perfil deve aparecer
        const kidsLink = document.querySelector('.kids-link');
        // Procura o elemento da imagem do perfil
        const profileIcon = document.querySelector('.profile-icon');
        
        // Se o elemento existir, coloca o nome do perfil nele
        if (kidsLink) kidsLink.textContent = nomePerfil;
        // Se existir o ícone do perfil, atualiza a imagem
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Procura o container principal onde o catálogo será inserido
    const container = document.getElementById('main-content');
    
    // Se o container existir, monta todos os carrosseis do catálogo
    if (container) {
        categories.forEach(category => {
            // Cria o carrossel para a categoria atual
            const carousel = createCarousel(category);
            // Adiciona o carrossel dentro do container principal
            container.appendChild(carousel);
        });
    }
});
