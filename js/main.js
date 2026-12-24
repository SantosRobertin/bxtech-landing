/* ============================================================
   MAIN.JS — comportamento da landing (sem biblioteca nenhuma)
   1) Cabeçalho muda ao rolar
   2) Animação de entrada dos blocos (.reveal)
   3) Cards de sintomas: expandir/fechar explicação
   4) FAQ: uma pergunta aberta por vez
   Os botões de WhatsApp são links comuns no index.html;
   para trocar o número, procure por 5527988111330 no HTML.
   ============================================================ */
  // Cabeçalho: ganha fundo mais opaco depois que a página rola um pouco
  var header = document.getElementById('header');
  function onScroll(){ header.classList.toggle('scrolled', window.scrollY > 12); }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Animação de entrada: elementos .reveal aparecem ao entrar na tela
  // (se o aparelho pede movimento reduzido, tudo já nasce visível)
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach(function(el){ el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});
    els.forEach(function(el){ io.observe(el); });
  }

  // Cards de sintomas: clicar expande a explicação (um por vez);
  // só o botão "Pedir orçamento" dentro do card leva ao WhatsApp
  var symptomCards = document.querySelectorAll('.symptom');
  function setSymptom(card, open){
    card.classList.toggle('open', open);
    var btn = card.querySelector('.symptom-toggle');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.querySelector('.hint-txt').textContent = open ? 'Fechar explicação' : 'Entender o problema';
  }
  symptomCards.forEach(function(card){
    card.querySelector('.symptom-toggle').addEventListener('click', function(){
      var willOpen = !card.classList.contains('open');
      symptomCards.forEach(function(o){ setSymptom(o, o === card && willOpen); });
    });
  });

  // FAQ: só uma pergunta aberta por vez
  var faqs = document.querySelectorAll('.faq-list details');
  faqs.forEach(function(d){
    d.addEventListener('toggle', function(){
      if (d.open) faqs.forEach(function(o){ if (o !== d) o.open = false; });
    });
  });
