/* Camila Conrad · Advocacia Patrimonial — envio dos formulários (CRM Supabase + aviso por e-mail)
   -------------------------------------------------------------------------
   ORDEM DE PRIORIDADE (reescrito em 05/11/2026):
     1. O lead é GRAVADO NO BANCO (Supabase). É isso que garante que ele não se perde.
     2. Em paralelo, o enviar.php do próprio servidor manda o e-mail de aviso.
     3. O visitante é levado para obrigado.html por este script.
        Exceção (12/12/2026): o Diagnóstico 180 gera a Análise de Riscos por eixo
        (d180-analise.js), grava o resumo no lead e leva para diagnostico-resultado.html,
        onde a pessoa vê a análise, baixa o PDF e agenda a conversa.

   POR QUE MUDOU: o site dependia do formsubmit.co, um serviço externo gratuito.
   Em 05/11/2026 ele estava fora do ar (HTTP 522) e quem enviasse o formulário caía
   numa página de erro da Cloudflare, sem confirmação e sem e-mail. O FormSubmit foi
   removido por inteiro: agora tudo roda em infraestrutura própria (Supabase + PHP),
   sem conta em serviço de terceiro e sem ativação por e-mail.

   O atributo action="enviar.php" continua no HTML como caminho para quem navega
   com JavaScript desligado — nesse caso o próprio PHP redireciona para o obrigado. */
(function () {
  var SB_URL = 'https://kerssctooyqryzofbrzd.supabase.co';
  var SB_KEY = 'sb_publishable_4WnaNZI9UIN0QZzpdHM1WQ_KVDJ6UsG';
  var AVISO_URL = 'enviar.php';
  var WHATSAPP = 'https://wa.me/5551998635168';
  var OBRIGADO = 'obrigado.html';
  var RESULTADO = 'diagnostico-resultado.html';

  /* ---------- proteção contra abuso (13/12/2026, relatório de segurança item 5) ----------
     Camada do navegador: barra robôs simples e envios repetidos. NÃO substitui a proteção
     no servidor (limite de envios no Supabase/enviar.php e captcha), que continua necessária. */
  var CARREGOU_EM = Date.now();
  var TEMPO_MINIMO_MS = 3000;          // humano não preenche e envia em menos de 3 s
  var LIMITE_ENVIOS = 3;               // por navegador...
  var JANELA_MS = 10 * 60 * 1000;      // ...a cada 10 minutos
  var TAMANHO_MAX = 2000;              // caracteres por campo

  function pareceRobo(form) {
    var honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value) return true;
    if (Date.now() - CARREGOU_EM < TEMPO_MINIMO_MS) return true;
    return false;
  }

  function lerEnvios() {
    try {
      var agora = Date.now();
      return (JSON.parse(localStorage.getItem('cc_envios') || '[]') || [])
        .filter(function (t) { return typeof t === 'number' && agora - t < JANELA_MS; });
    } catch (e) { return []; }
  }
  function passouDoLimite() { return lerEnvios().length >= LIMITE_ENVIOS; }
  function registrarEnvio() {
    try { var l = lerEnvios(); l.push(Date.now()); localStorage.setItem('cc_envios', JSON.stringify(l)); } catch (e) {}
  }

  /* Remove quebras de linha e caracteres de controle de campos de uma linha só
     (evita manipular cabeçalhos do e-mail) e limita o tamanho de todos os campos. */
  function limpar(valor, multilinha) {
    var v = String(valor);
    v = multilinha
      ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      : v.replace(/[\u0000-\u001F\u007F]+/g, ' ');
    v = v.trim();
    return v.length > TAMANHO_MAX ? v.slice(0, TAMANHO_MAX) : v;
  }

  /* ---------- infraestrutura ---------- */

  function inserirLead(payload) {
    return fetch(SB_URL + '/rest/v1/leads', {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        'apikey': SB_KEY,
        'Authorization': 'Bearer ' + SB_KEY,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error('supabase ' + r.status);
      return true;
    });
  }

  /* Aviso por e-mail, pelo enviar.php do próprio servidor.
     É best-effort: se o e-mail falhar, o lead já está no banco. */
  function avisarPorEmail(form, origem) {
    try {
      var dados = coletar(form);
      dados._origem = origem;
      var honey = form.querySelector('input[name="_honey"]');   // armadilha anti-robô
      if (honey && honey.value) dados._honey = honey.value;
      return fetch(AVISO_URL, {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(dados)
      })
        .then(function (r) { return r.ok ? r.json() : { ok: false }; })
        .then(function (j) { return !!(j && j.ok); })
        .catch(function () { return false; });
    } catch (e) {
      return Promise.resolve(false);
    }
  }

  function comTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); })
    ]);
  }

  /* ---------- feedback visual ---------- */

  function botao(form) {
    return form.querySelector('button[type="submit"], input[type="submit"]');
  }

  function travar(form) {
    var b = botao(form);
    if (!b) return null;
    var original = b.innerHTML;
    b.disabled = true;
    b.style.opacity = '.65';
    b.style.cursor = 'wait';
    b.innerHTML = 'Enviando…';
    return function () {
      b.disabled = false;
      b.style.opacity = '';
      b.style.cursor = '';
      b.innerHTML = original;
    };
  }

  function mostrarErro(form, tipo) {
    var id = 'cc-erro-envio';
    var box = document.getElementById(id);
    if (box && box.getAttribute('data-tipo') !== (tipo || 'falha')) { box.parentNode.removeChild(box); box = null; }
    if (!box) {
      box = document.createElement('div');
      box.id = id;
      box.setAttribute('role', 'alert');
      box.style.cssText = 'margin-top:16px;padding:14px 16px;border:1px solid #D9B9A6;border-left:3px solid #B0603C;' +
        'background:#FBF2EC;border-radius:0 8px 8px 0;font-size:.92rem;line-height:1.55;color:#6B3A24';
      box.setAttribute('data-tipo', tipo || 'falha');
      box.innerHTML = (tipo === 'limite'
        ? 'Recebemos vários envios deste aparelho em pouco tempo. Aguarde alguns minutos ou '
        : 'Não conseguimos registrar o seu pedido agora. Seus dados continuam preenchidos — ' +
          'tente enviar de novo em alguns instantes ou ') +
        '<a href="' + WHATSAPP + '" target="_blank" rel="noopener" ' +
        'style="color:#8A3F1F;font-weight:600;text-decoration:underline">fale direto pelo WhatsApp</a>.';
      var b = botao(form);
      if (b && b.parentNode) b.parentNode.insertBefore(box, b.nextSibling);
      else form.appendChild(box);
    }
    box.style.display = 'block';
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function esconderErro() {
    var box = document.getElementById('cc-erro-envio');
    if (box) box.style.display = 'none';
  }

  /* ---------- score de qualificação (0–100) a partir das respostas do D180 ---------- */

  function calcularScore(r) {
    var s = 0;
    if (r['Quer receber o diagnóstico'] === 'Sim') s += 25;
    var frase = r['Frase que representa'] || '';
    if (frase.indexOf('pronto') > -1) s += 15;
    else if (frase.indexOf('não sei por onde começar') > -1) s += 10;
    else if (frase.indexOf('dúvidas') > -1) s += 7;
    var porte = r['Porte da empresa'] || '';
    if (porte.indexOf('Grande') > -1 || porte.indexOf('Média') > -1) s += 12;
    else if (porte.indexOf('Pequena') > -1) s += 7;
    else if (porte) s += 3;
    var acordo = r['Acordo de sócios'] || '';
    if (acordo.indexOf('Não existe') > -1 || acordo.indexOf('Não sei') > -1) s += 8;
    var sit = r['Situações que preocuparam'] || [];
    if (Array.isArray(sit) && sit.filter(function (x) { return x.indexOf('Nenhuma') === -1; }).length > 0) s += 8;
    var estr = (r['Estrutura hoje'] || []).join(' ');
    if (estr.indexOf('Improvisada') > -1 || estr.indexOf('brechas') > -1) s += 8;
    if ((r['Filhos'] || '').indexOf('menor') > -1) s += 5;
    if (r['Formato da reunião']) s += 7;
    if (r['Melhor horário']) s += 3;
    if ((r['Família saberia administrar'] || '').match(/Não|Nunca/)) s += 5;
    if ((r['Empresa continuaria sem você'] || '').match(/Pararia|Nunca/)) s += 4;
    return Math.min(100, s);
  }

  /* ---------- coleta os campos de um form em objeto (checkbox agrupado em array) ---------- */

  function coletar(form) {
    var dados = {};
    var els = form.querySelectorAll('input[name], select[name], textarea[name]');
    Array.prototype.forEach.call(els, function (el) {
      var n = el.name;
      if (!n || n.charAt(0) === '_') return;
      if (el.type === 'checkbox') {
        if (n.slice(-2) === '[]') {
          var chave = n.slice(0, -2);
          if (!dados[chave]) dados[chave] = [];
          if (el.checked) dados[chave].push(el.value);
        } else if (el.checked) dados[n] = el.value;
      } else if (el.type === 'radio') {
        if (el.checked) dados[n] = limpar(el.value, false);
      } else if (el.value) {
        var v = limpar(el.value, el.tagName === 'TEXTAREA');
        if (v) dados[n] = v;
      }
    });
    return dados;
  }

  /* ---------- ligação do formulário ---------- */

  function ligar(form, origem, montarPayload, destino) {
    if (!form) return;
    destino = destino || (OBRIGADO + '?origem=' + origem);
    var enviando = false;

    form.addEventListener('submit', function (e) {
      // A validação nativa do HTML já roda antes deste evento: um formulário com
      // campo obrigatório vazio nem chega aqui. Não revalidamos — no D180, que é
      // multi-etapas, revalidar tentaria focar um campo escondido e travaria o envio.
      e.preventDefault();
      if (enviando) return;

      // robô (armadilha preenchida ou envio instantâneo): finge sucesso e não grava nada
      if (pareceRobo(form)) { location.href = destino; return; }

      // muitos envios seguidos do mesmo navegador
      if (passouDoLimite()) { mostrarErro(form, 'limite'); return; }

      enviando = true;
      esconderErro();
      var destravar = travar(form);

      var payload;
      try {
        payload = montarPayload(coletar(form));
      } catch (err) {
        payload = { origem: origem, nome: null, assunto: 'Erro ao montar payload', respostas: {}, score: 0 };
      }

      // 1) aviso por e-mail dispara junto, sem bloquear
      var email = avisarPorEmail(form, origem);

      // 2) o que decide o sucesso é a gravação no banco
      comTimeout(inserirLead(payload), 8000)
        .then(function () {
          registrarEnvio();
          location.href = destino;
        })
        .catch(function () {
          // banco falhou: o e-mail ainda pode ter salvado o lead
          return comTimeout(email, 4000).then(function (ok) {
            if (ok) { registrarEnvio(); location.href = destino; }
            else throw new Error('ambos falharam');
          });
        })
        .catch(function () {
          enviando = false;
          if (destravar) destravar();
          mostrarErro(form);
        });
    });
  }

  /* Lead parcial do D180: chamado ao concluir a etapa 1 (dados + consentimento LGPD).
     Grava uma única vez por visita; o envio completo entra depois como origem 'd180'. */
  var parcialSalvo = false;
  window.ccSalvarParcial = function (form) {
    if (parcialSalvo || !form) return;
    parcialSalvo = true;
    try {
      var d = coletar(form);
      inserirLead({
        origem: 'd180-parcial',
        nome: d['Nome'] || null,
        email: d['E-mail'] || null,
        telefone: d['Telefone-WhatsApp'] || null,
        cidade: d['Cidade-Estado'] || null,
        assunto: 'Diagnóstico 180 (incompleto)',
        mensagem: 'Preencheu a etapa 1 do D180. Se não houver um lead "d180" completo com este e-mail, chamar no WhatsApp.',
        respostas: d,
        score: 5
      }).catch(function () {});
    } catch (e) {}
  };

  document.addEventListener('DOMContentLoaded', function () {
    // Formulário de contato (index.html)
    ligar(
      document.getElementById('form-contato'),
      'contato',
      function (d) {
        return {
          origem: 'contato',
          nome: d['Nome'] || null,
          email: d['E-mail'] || null,
          telefone: d['Telefone'] || null,
          assunto: d['Assunto'] || null,
          mensagem: d['Mensagem'] || null,
          respostas: d,
          score: d['Assunto'] ? 20 : 10
        };
      }
    );

    // Diagnóstico 180
    ligar(
      document.getElementById('d180'),
      'd180',
      function (d) {
        // Análise de Riscos por eixo: calcula, guarda para a página de resultado e resume no CRM
        var analise = null, respostas = d, assunto = 'Diagnóstico 180';
        if (window.D180Analise) {
          try {
            analise = window.D180Analise.analisar(d);
            sessionStorage.setItem('d180_analise', JSON.stringify(analise));
            respostas = Object.assign({}, d, { 'Análise de riscos (automática)': window.D180Analise.resumoCRM(analise) });
            assunto = 'Diagnóstico 180 · exposição ' + analise.geral.nivel + ' (' + analise.geral.indice + '/100)';
          } catch (e) { analise = null; }
        }
        return {
          origem: 'd180',
          nome: d['Nome'] || null,
          email: d['E-mail'] || null,
          telefone: d['Telefone-WhatsApp'] || null,
          cidade: d['Cidade-Estado'] || null,
          assunto: assunto,
          mensagem: d['Um ponto para resolver agora'] || null,
          respostas: respostas,
          score: calcularScore(d)
        };
      },
      // com a análise pronta, vai para o resultado; sem ela (script ausente), mantém o obrigado
      window.D180Analise ? RESULTADO : null
    );
  });
})();
