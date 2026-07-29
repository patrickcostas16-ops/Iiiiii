const topics = [
  'O que são substâncias inorgânicas',
  'Diferença entre orgânico e inorgânico',
  'Importância da água e dos sais minerais',
  'Classificação geral dos sais minerais',
  'O que são micronutrientes minerais',
  'Absorção de minerais',
  'Papel dos minerais no metabolismo',
  'Conceito de equilíbrio hidroeletrolítico',
  'Minerais e estrutura de ossos e dentes',
  'Minerais na contração muscular',
  'Minerais na transmissão de impulsos nervosos',
  'Minerais no equilíbrio osmótico das células',
  'Minerais como cofatores enzimáticos',
  'Deficiência mineral: hipovitaminose',
  'Excesso de minerais: hipervitaminose',
  'Interação entre diferentes minerais',
  'Fontes alimentares de sais minerais',
  'Funções principais do cálcio no organismo',
  'Cálcio na formação e manutenção óssea',
  'Papel do cálcio na coagulação sanguínea',
  'Cálcio e a função muscular',
  'Cálcio na comunicação celular (sinalização)',
  'Regulação hormonal do cálcio: paratormônio',
  'Regulação hormonal do cálcio: calcitonina',
  'Fontes alimentares ricas em cálcio',
  'Deficiência de cálcio: hipocalcemia',
  'Excesso de cálcio: hipercalcemia',
  'Funções essenciais do sódio',
  'Sódio e o equilíbrio de fluidos corporais',
  'Sódio na pressão arterial',
  'Papel do sódio na função nervosa e muscular',
  'Bomba de sódio e potássio',
  'Fontes de sódio na dieta',
  'Impacto do consumo excessivo de sódio',
  'Deficiência de sódio: hiponatremia',
  'Excesso de sódio: hipernatremia',
  'Importância vital do potássio',
  'Potássio na saúde do coração e ritmo cardíaco',
  'Potássio e a função muscular',
  'Potássio no equilíbrio ácido-base do corpo',
  'Interação entre sódio e potássio',
  'Fontes alimentares do potássio',
  'Deficiência do potássio: hipocalemia',
  'Excesso de potássio: hipercalemia',
  'Funções diversas do magnésio',
  'Magnésio como ativador de mais de 300 enzimas',
  'Papel do magnésio na produção de energia (ATP)',
  'Magnésio na síntese de DNA e RNA',
  'Magnésio e a saúde muscular nervosa',
  'Relação entre magnésio e cálcio',
  'Fontes alimentares ricas em magnésio',
  'Deficiência de magnésio',
  'Excesso de magnésio',
  'Funções do ferro no organismo',
  'Ferro na composição da hemoglobina',
  'Ferro na mioglobina e armazenamento de oxigênio',
  'Ferro e o transporte de elétrons na respiração celular',
  'Diferença entre ferro heme e ferro não heme',
  'Fontes alimentares de ferro heme',
  'Fontes alimentares de ferro não heme',
  'Fatores que aumentam a absorção de ferro',
  'Fatores que diminuem a absorção de ferro',
  'Anemia ferropriva',
  'Hemocromatose: excesso de ferro',
  'Cloreto: equilíbrio e digestão',
  'Função do cloreto no ácido gástrico',
  'Cloreto e o equilíbrio de fluidos e eletrólitos',
  'Fontes de cloreto na alimentação',
  'Fosfato: energia e estrutura',
  'Fosfato na molécula de ATP',
  'Fosfato na estrutura de ossos e dentes',
  'Fosfato nos ácidos nucleicos (DNA e RNA)',
  'Papel do fosfato como tampão sanguíneo',
  'Fontes alimentares de fosfato',
  'Bicarbonato: o tampão sanguíneo',
  'Sistema tampão bicarbonato',
  'Regulação do pH sanguíneo pelo bicarbonato',
  'Produção de bicarbonato no corpo'
];

const mineralDetails = {
  cálcio: 'O cálcio participa da matriz mineral dos ossos, da contração muscular, da coagulação e da comunicação entre células. Quando o organismo precisa manter o cálcio do sangue estável, ele pode retirar cálcio dos ossos, por isso alimentação e regulação hormonal são importantes.',
  sódio: 'O sódio é o principal íon positivo do líquido fora das células. Ele ajuda a controlar volume de água, pressão arterial, impulso nervoso e transporte de substâncias pela membrana.',
  potássio: 'O potássio é o principal íon positivo dentro das células. Ele é decisivo para ritmo cardíaco, contração muscular, equilíbrio ácido-base e funcionamento conjunto com o sódio.',
  magnésio: 'O magnésio estabiliza ATP, participa de centenas de enzimas, contribui para síntese de DNA e RNA e ajuda músculos e nervos a funcionarem com equilíbrio.',
  ferro: 'O ferro se liga ao oxigênio na hemoglobina e na mioglobina. Também participa de proteínas da respiração celular, ajudando a transformar nutrientes em energia utilizável.',
  cloreto: 'O cloreto acompanha o sódio no equilíbrio de fluidos e participa do ácido clorídrico do estômago, essencial para digestão e defesa contra microrganismos.',
  fosfato: 'O fosfato aparece no ATP, nos ossos, dentes, DNA, RNA e sistemas tampão. Ele conecta estrutura, energia e equilíbrio químico do corpo.',
  bicarbonato: 'O bicarbonato é um tampão que ajuda a manter o pH do sangue dentro de uma faixa estreita, neutralizando excessos de ácidos em conjunto com pulmões e rins.'
};

function detailFor(title) {
  const lower = title.toLowerCase();
  return Object.entries(mineralDetails).find(([key]) => lower.includes(key))?.[1]
    ?? 'Esse tópico faz parte das substâncias inorgânicas, isto é, componentes que não são baseados em longas cadeias de carbono como muitas moléculas orgânicas. Mesmo quando aparecem em pequenas quantidades, essas substâncias influenciam a água corporal, as reações químicas, a estrutura dos tecidos e a comunicação entre células.';
}

function bodyFor(title, index) {
  const base = detailFor(title);
  return `
    <article class="page" id="topico-${index + 1}" data-title="${title}">
      <p class="eyebrow">Parte ${index + 1} de ${topics.length}</p>
      <h2>${title}</h2>
      <p>${base}</p>
      <p>Para entender de forma simples, imagine o organismo como uma cidade: a água seria o sistema de transporte e limpeza; os sais minerais seriam sinais elétricos, tijolos estruturais, chaves de máquinas e reguladores de trânsito. Sem eles, as células até podem ter nutrientes, mas não conseguem organizar bem a entrada e saída de água, transmitir mensagens ou produzir energia de modo eficiente.</p>
      <p>Na prática, o estudo desse tema deve ser feito devagar: primeiro o conceito, depois a função no corpo, depois as fontes alimentares e, por fim, os problemas causados por falta ou excesso. A falta costuma prejudicar processos que dependem daquele mineral; o excesso também pode ser perigoso, porque altera o equilíbrio de outros minerais, muda a quantidade de água nos compartimentos corporais e sobrecarrega mecanismos de controle.</p>
      <div class="image-slot">
        <strong>Legenda para imagem:</strong> inserir aqui gráfico, fórmula, infográfico, esquema celular, tabela alimentar ou representação visual sobre “${title}”.
      </div>
      <div class="study-card">
        <strong>Resumo lento:</strong> leia o título, identifique qual substância ou mineral está sendo estudado, pergunte onde ele atua no corpo e relacione a função com um exemplo do cotidiano, como beber água, sentir câimbra, ter batimentos cardíacos regulares ou formar ossos fortes.
      </div>
    </article>`;
}

const pagesEl = document.querySelector('#pages');
pagesEl.innerHTML = topics.map(bodyFor).join('');

const allPages = [...document.querySelectorAll('.page')];
const toc = document.querySelector('#toc');
const indicator = document.querySelector('#pageIndicator');
let current = 0;

function showPage(i) {
  current = Math.max(0, Math.min(i, allPages.length - 1));
  allPages.forEach((page, idx) => page.classList.toggle('active', idx === current));
  indicator.textContent = current === 0 ? 'Capa' : `Página ${current} de ${allPages.length - 1}`;
  document.querySelectorAll('.toc button').forEach((btn, idx) => btn.classList.toggle('selected', idx === current));
  document.querySelector('.reader').scrollTo({ top: 0, behavior: 'smooth' });
}

toc.innerHTML = ['Capa', ...topics].map((title, i) => `<button title="${title}">${i === 0 ? '🏠' : i}. ${title}</button>`).join('');
document.querySelectorAll('.toc button').forEach((btn, i) => btn.addEventListener('click', () => showPage(i)));
document.querySelectorAll('[data-next]').forEach(btn => btn.addEventListener('click', () => showPage(current + 1)));
document.querySelectorAll('[data-prev]').forEach(btn => btn.addEventListener('click', () => showPage(current - 1)));

document.querySelector('#search').addEventListener('input', (event) => {
  const term = event.target.value.toLowerCase();
  document.querySelectorAll('.toc button').forEach((btn) => {
    btn.hidden = term && !btn.textContent.toLowerCase().includes(term);
  });
});

showPage(0);
