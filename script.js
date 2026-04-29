const recommendBtn = document.getElementById('recommendBtn');
const goalSelect = document.getElementById('goalSelect');
const recommendation = document.getElementById('recommendation');
const recommendationCard = document.getElementById('recommendationCard');

const recommendations = {
  corrida: {
    text: 'Escolha um tênis de corrida com amortecimento e boa respirabilidade. Nossos modelos light-run são ideais para longas distâncias.',
    linkText: 'Ver tênis de corrida',
    href: 'produto-tenis.html'
  },
  forca: {
    text: 'O melhor é um conjunto de anilhas e um tapete firme. Invista em uma faixa de resistência para treinos mais eficientes.',
    linkText: 'Ver acessórios para força',
    href: 'produto-bike.html'
  },
  recuperacao: {
    text: 'Prefira acessórios de compressão e um tapete macio para alongar. O kit recovery ajuda a reduzir a tensão muscular.',
    linkText: 'Ver tapete fitness',
    href: 'produto-yoga.html'
  }
};

recommendBtn.addEventListener('click', () => {
  const value = goalSelect.value;
  const data = recommendations[value];

  if (data) {
    recommendation.textContent = data.text;
    recommendationCard.innerHTML = `<a href="${data.href}">${data.linkText}</a>`;
  } else {
    recommendation.textContent = 'Selecione uma meta para receber a dica ideal.';
    recommendationCard.innerHTML = '';
  }
});

