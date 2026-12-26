/* Efeitos de movimento da página inicial. Não roda para quem pede "reduzir movimento" no aparelho. */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var raiz=document.documentElement, $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var fino=matchMedia('(hover:hover) and (pointer:fine)').matches;
  raiz.classList.add('fx');

  /* Títulos: abertura por linha; demais h2 por palavra, com atraso por linha */
  $$('.hero h1 .ln').forEach(function(l){var s=document.createElement('span');while(l.firstChild)s.appendChild(l.firstChild);l.appendChild(s)});
  var h2s=$$('section h2');
  function parte(no){
    [].slice.call(no.childNodes).forEach(function(f){
      if(f.nodeType===1) return parte(f);
      if(f.nodeType!==3) return;
      var frag=document.createDocumentFragment();
      f.textContent.split(/(\s+)/).forEach(function(t){
        if(!t) return;
        if(/^\s+$/.test(t)) return frag.appendChild(document.createTextNode(' '));
        var a=document.createElement('span'),b=document.createElement('span');a.className='fx-p';b.textContent=t;a.appendChild(b);frag.appendChild(a);
      });
      no.replaceChild(frag,f);
    });
  }
  h2s.forEach(parte);
  function entra(h){
    if(h.classList.contains('fx-ve')) return;
    var topo=null,l=-1;
    $$('.fx-p',h).forEach(function(p){var y=p.getBoundingClientRect().top;if(topo===null||y-topo>8){topo=y;l++}p.style.setProperty('--l',l)});
    h.classList.add('fx-ve');
  }

  /* Camadas da abertura: grupo interno, porque o externo já tem a animação de entrada */
  var est=$('.hero-estratos svg'),cams=$$('.cm',est).map(function(g){
    var c=document.createElementNS('http://www.w3.org/2000/svg','g');c.setAttribute('class','fx-cam');
    while(g.firstChild)c.appendChild(g.firstChild);
    g.appendChild(c);return c});
  function foca(c){est.classList.toggle('fx-foco',!!c);cams.forEach(function(x){x.classList.toggle('on',x===c)})}
  if(fino){
    cams.forEach(function(c){c.addEventListener('pointerenter',function(){foca(c)})});
    est.addEventListener('pointerleave',function(){foca(null)});
  }

  /* Método: só trava se o conteúdo couber na tela */
  var met=$('#metodologia'),caixa=$('.container',met),trilho=$('.fx-trilho',met),prog=$('.fx-prog',met),dist=0,preso=false,larg=0;
  function mede(){
    met.classList.add('fx-pin');met.style.height='';trilho.style.transform='';
    var cs=getComputedStyle(caixa),pad=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);
    var soma=0,itens=[].slice.call(caixa.children);itens.forEach(function(e){soma+=e.offsetHeight});
    soma+=parseFloat(cs.rowGap||0)*(itens.length-1);
    preso=soma<=caixa.clientHeight-16;
    if(!preso){met.classList.remove('fx-pin');dist=0;return}
    dist=Math.max(0,trilho.scrollWidth-(caixa.clientWidth-pad));
    met.style.height=(caixa.offsetHeight+dist*1.15)+'px';
  }
  /* Teclado: leva a rolagem até o cartão que recebeu o foco */
  trilho.addEventListener('focusin',function(e){
    if(!preso||!e.target.matches(':focus-visible')) return;
    var r=e.target.getBoundingClientRect();if(r.left>=0&&r.right<=innerWidth) return;
    scrollTo({top:met.getBoundingClientRect().top+scrollY-58+dist*1.15,behavior:'instant'});
  });

  var faixas=$$('.fx-faixas p'),bandas=$('.fx-faixas'),foto=$('.fx-foto'),fotoImg=foto&&$('img',foto),frentes=$$('#servicos .frente');
  function quadro(){
    var vh=innerHeight,m=met.getBoundingClientRect(),b=bandas.getBoundingClientRect(),f=foto.getBoundingClientRect();
    var tops=h2s.map(function(h){return h.classList.contains('fx-ve')?1e9:h.getBoundingClientRect().top});
    var meio=fino?null:frentes.map(function(x){var r=x.getBoundingClientRect();return r.top<vh*.5&&r.bottom>vh*.5});
    /* Celular: o desenho é dividido em faixas iguais; a que cruza a linha da tela é a destacada */
    var camada=null;
    if(!fino){
      var e=est.getBoundingClientRect(),linha=vh*.55;
      if(scrollY>8&&e.top<linha&&e.bottom>linha) camada=cams[Math.max(0,cams.length-1-Math.floor((linha-e.top)/e.height*cams.length))];
      foca(camada);
    }
    h2s.forEach(function(h,i){if(tops[i]<vh*.88)entra(h)});
    if(preso){var p=Math.min(Math.max((58-m.top)/(dist*1.15||1),0),1);trilho.style.transform='translate3d('+(-dist*p).toFixed(1)+'px,0,0)';prog.style.setProperty('--p',p.toFixed(4))}
    if(b.top<vh&&b.bottom>0){var q=(vh-b.top)/(vh+b.height),w=innerWidth;
      faixas[0].style.transform='translate3d('+(-q*w*.7).toFixed(1)+'px,0,0)';
      faixas[1].style.transform='translate3d('+(-w*.8+q*w*.7).toFixed(1)+'px,0,0)'}
    if(f.top<vh&&f.bottom>0){var k=(vh-f.top)/(vh+f.height);fotoImg.style.transform='translate3d(0,'+(-k*.16*f.height).toFixed(1)+'px,0)'}
    if(meio) frentes.forEach(function(x,i){x.classList.toggle('on',meio[i])});
    pede=false;
  }
  var pede=false;function agenda(){if(!pede){pede=true;requestAnimationFrame(quadro)}}
  addEventListener('scroll',agenda,{passive:true});
  /* No celular a barra do navegador muda só a altura: não refaz a medida por isso */
  addEventListener('resize',function(){if(fino||innerWidth!==larg){larg=innerWidth;mede()}agenda()});
  larg=innerWidth;mede();quadro();
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){mede();agenda()});

  /* Luz e cursor */
  var hero=$('body>.hero'),luz=$('.fx-luz');
  if(!fino){
    /* Sem mouse, a luz passeia devagar enquanto a abertura está na tela */
    var visivel=true;new IntersectionObserver(function(e){var antes=visivel;visivel=e[0].isIntersecting;if(visivel&&!antes)requestAnimationFrame(passeia)}).observe(hero);
    var passeia=function(t){if(!visivel)return;luz.style.setProperty('--lx',(50+38*Math.sin(t/3400)).toFixed(2)+'%');luz.style.setProperty('--ly',(45+30*Math.cos(t/4700)).toFixed(2)+'%');requestAnimationFrame(passeia)};
    requestAnimationFrame(passeia);return;
  }
  var cur=document.createElement('div');cur.className='fx-cursor';cur.setAttribute('aria-hidden','true');cur.innerHTML='<i></i>';document.body.appendChild(cur);
  var mx=0,my=0,cx=0,cy=0,lx=null,ly=null,rodando=false;
  function segue(){
    cx+=(mx-cx)*.22;cy+=(my-cy)*.22;cur.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)';
    var r=hero.getBoundingClientRect(),ax=mx-r.left,ay=my-r.top;
    if(r.bottom>0){if(lx===null){lx=r.width*.7;ly=r.height*.4}lx+=(ax-lx)*.09;ly+=(ay-ly)*.09;luz.style.setProperty('--lx',lx.toFixed(1)+'px');luz.style.setProperty('--ly',ly.toFixed(1)+'px')}
    if(Math.abs(mx-cx)+Math.abs(my-cy)>.3||(r.bottom>0&&Math.abs(ax-lx)+Math.abs(ay-ly)>.5)) requestAnimationFrame(segue); else rodando=false;
  }
  document.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse') return;
    if(!cur.classList.contains('ve')){cx=e.clientX;cy=e.clientY;cur.classList.add('ve')}
    mx=e.clientX;my=e.clientY;
    var t=e.target.closest?e.target:document.body;
    cur.classList.toggle('link',!!t.closest('a,button,summary,label,[role=checkbox]'));
    cur.classList.toggle('texto',!!t.closest('input,textarea,select,.fx-bola'));
    if(!rodando){rodando=true;requestAnimationFrame(segue)}
  },{passive:true});
  raiz.addEventListener('mouseleave',function(){cur.classList.remove('ve')});

  /* Botão circular acompanha o mouse de leve */
  var bola=$('.fx-bola');
  bola.addEventListener('pointermove',function(e){var r=bola.getBoundingClientRect();bola.style.translate=((e.clientX-r.left-r.width/2)*.14).toFixed(1)+'px '+((e.clientY-r.top-r.height/2)*.14).toFixed(1)+'px'});
  bola.addEventListener('pointerleave',function(){bola.animate([{translate:bola.style.translate},{translate:'0px 0px'}],{duration:400,easing:'cubic-bezier(.16,1,.3,1)'});bola.style.translate=''});
})();
