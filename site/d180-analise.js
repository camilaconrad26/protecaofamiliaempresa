/* Camila Conrad · Advocacia Patrimonial — Diagnóstico 180: motor da Análise de Riscos por eixo
   -----------------------------------------------------------------------
   Lê as respostas do formulário (o mesmo objeto que o crm.js monta em coletar())
   e devolve, para cada eixo — Empresarial, Família, Societário e Governança —
   um índice de exposição (0–100), o nível, os pontos de atenção, os pontos
   já estruturados e as lacunas (perguntas não respondidas).

   Linguagem: informativa e preventiva (Provimento CFOAB 205/2021). Nada aqui
   promete resultado; o texto descreve o que PODE acontecer se nada for feito.

   Uso: window.D180Analise.analisar(respostas)  →  objeto com eixos, geral e prioridades.
   Para ajustar pesos ou textos, edite a lista REGRAS abaixo. */
(function (root) {
  'use strict';

  var EIXOS = [
    { id: 'empresarial', nome: 'Empresarial', sub: 'Continuidade e operação da empresa' },
    { id: 'familia',     nome: 'Família',     sub: 'Família, patrimônio pessoal e sucessão' },
    { id: 'societario',  nome: 'Societário',  sub: 'Contrato social, sócios e saída' },
    { id: 'governanca',  nome: 'Governança',  sub: 'Decisões, dinheiro e registros' }
  ];

  /* ---------- utilitários de leitura ---------- */
  function v(r, k) { var x = r[k]; return Array.isArray(x) ? x : (x || ''); }
  function arr(r, k) { var x = r[k]; return Array.isArray(x) ? x : (x ? [x] : []); }
  function tem(s, t) { return String(s).indexOf(t) > -1; }
  function algum(lista, t) { return lista.some(function (x) { return tem(x, t); }); }
  function temSocios(r) { return v(r, 'Mais de um sócio') !== 'Não'; }   // vazio conta como "talvez"

  /* ---------- regras ----------
     Cada regra devolve:
       null                         → não se aplica a este caso
       { lacuna: true }             → pergunta sem resposta (conta 40% do peso)
       { ok: 'texto' }              → ponto já estruturado (conta 0)
       { peso: n, titulo, risco, seNaoAgir, caminho } → ponto de atenção
     "max" é o peso máximo da regra, usado para calcular o índice do eixo. */
  var REGRAS = [

    /* ============ EMPRESARIAL ============ */
    { eixo: 'empresarial', max: 30, pergunta: 'Se você ficasse impossibilitado, a empresa continuaria operando?',
      f: function (r) {
        var x = v(r, 'Empresa continuaria sem você');
        if (!x) return { lacuna: true };
        if (tem(x, 'normalmente')) return { ok: 'A empresa segue operando se você se afastar.' };
        return {
          peso: tem(x, 'Pararia') ? 30 : (tem(x, 'Nunca') ? 24 : 18),
          titulo: 'A operação depende de você',
          risco: 'Em afastamento, incapacidade ou falecimento, as procurações perdem efeito, contas bancárias podem ser bloqueadas e ninguém tem poder formal para assinar pela empresa.',
          seNaoAgir: 'A empresa pode parar justamente no período em que a família mais precisa de renda e de decisões rápidas.',
          caminho: 'Administrador substituto previsto no contrato social, procurações e diretivas preventivas e plano de continuidade.'
        };
      } },

    { eixo: 'empresarial', max: 20, pergunta: 'Alguém teria clareza sobre contratos, senhas e acessos?',
      f: function (r) {
        var x = v(r, 'Clareza sobre acessos');
        if (!x) return { lacuna: true };
        if (tem(x, 'plano documentado') || tem(x, 'nomeado um administrador')) return { ok: 'Há um administrador ou plano documentado para acessos e contratos.' };
        return {
          peso: tem(x, 'Nunca') ? 15 : 20,
          titulo: 'Informações críticas concentradas em uma pessoa',
          risco: 'Contratos, senhas, contas e compromissos ficam sem acesso. A família e a equipe não sabem o que existe nem onde está.',
          seNaoAgir: 'Prazos vencem, bens deixam de ser localizados e decisões são tomadas no escuro.',
          caminho: 'Mapa patrimonial e documental, cofre de informações e nomeação formal de quem assume.'
        };
      } },

    { eixo: 'empresarial', max: 20, pergunta: 'A empresa possui passivo judicial ou administrativo?',
      f: function (r) {
        var x = v(r, 'Passivo judicial');
        if (!x) return { lacuna: true };
        if (tem(x, 'Não temos')) return { ok: 'Sem passivo judicial ou administrativo informado.' };
        return {
          peso: tem(x, '10') ? 20 : 12,
          titulo: 'Passivo que pode alcançar o patrimônio pessoal',
          risco: 'Com processos em curso, qualquer confusão entre bens da empresa e bens pessoais abre espaço para pedidos de desconsideração da personalidade jurídica.',
          seNaoAgir: 'Bens da família podem ser chamados a responder por dívidas da empresa.',
          caminho: 'Separação clara entre patrimônio pessoal e empresarial, revisão de garantias e organização patrimonial preventiva.'
        };
      } },

    { eixo: 'empresarial', max: 10, pergunta: 'Situações que já preocuparam',
      f: function (r) {
        var s = arr(r, 'Situações que preocuparam');
        if (!algum(s, 'Perda de bens')) return null;
        return {
          peso: 10,
          titulo: 'Perda de bens por processos já esteve no seu radar',
          risco: 'Quem já viu bens serem atingidos por processos costuma ter exposição parecida na própria estrutura.',
          seNaoAgir: 'A mesma situação pode se repetir com o seu patrimônio.',
          caminho: 'Análise de exposição patrimonial e segregação de riscos.'
        };
      } },

    /* ============ FAMÍLIA ============ */
    { eixo: 'familia', max: 25, pergunta: 'Casamento ou união estável',
      f: function (r) {
        var x = v(r, 'Estado civil');
        if (!x) return { lacuna: true };
        if (tem(x, 'sem contrato')) return {
          peso: 25,
          titulo: 'União estável sem contrato escrito',
          risco: 'Sem contrato, vale a comunhão parcial e a data de início da união precisa ser provada. Quotas, lucros e a valorização da empresa entram em discussão.',
          seNaoAgir: 'Em separação ou falecimento, a partilha da empresa pode virar um litígio longo, com perícia e apuração de haveres.',
          caminho: 'Contrato de união estável com escolha de regime e regras sobre as quotas.'
        };
        if (tem(x, 'casado')) return {
          peso: 8,
          titulo: 'Regime de bens precisa ser conferido frente à empresa',
          risco: 'Conforme o regime, o cônjuge pode ter direito a parte das quotas ou da valorização da empresa, e nem sempre é a parte que a família imagina.',
          seNaoAgir: 'A sucessão e uma eventual partilha podem seguir regras diferentes das que você supõe.',
          caminho: 'Leitura do regime de bens com a estrutura societária; pacto ou alteração de regime, quando cabível.'
        };
        if (tem(x, 'com contrato')) return { ok: 'União estável formalizada em contrato.' };
        return null;
      } },

    { eixo: 'familia', max: 15, pergunta: 'Filhos',
      f: function (r) {
        var x = v(r, 'Filhos');
        if (!x) return { lacuna: true };
        if (tem(x, 'menor')) return {
          peso: 15,
          titulo: 'Filhos menores entre os herdeiros',
          risco: 'Com herdeiro menor, o inventário tende a exigir via judicial e participação do Ministério Público, e a gestão dos bens dele fica sujeita a autorização judicial.',
          seNaoAgir: 'Prazos mais longos, custos maiores e bens administrados sob controle do juiz até a maioridade.',
          caminho: 'Testamento com indicação de tutor e regras de administração, doações planejadas e estrutura que evite o condomínio entre herdeiros.'
        };
        return null;
      } },

    { eixo: 'familia', max: 25, pergunta: 'Sua família saberia acessar e administrar o patrimônio?',
      f: function (r) {
        var x = v(r, 'Família saberia administrar');
        if (!x) return { lacuna: true };
        if (x === 'Sim') return { ok: 'A família saberia acessar e administrar o patrimônio.' };
        return {
          peso: x === 'Não' ? 25 : (tem(x, 'Nunca') ? 20 : 14),
          titulo: 'A família não está preparada para assumir',
          risco: 'Os herdeiros podem não saber o que existe, onde está e quem decide. Isso costuma gerar desencontro, decisões apressadas e conflito.',
          seNaoAgir: 'O patrimônio perde valor no intervalo entre o evento e a organização da família.',
          caminho: 'Planejamento sucessório com regras claras, mapa patrimonial e preparação dos herdeiros.'
        };
      } },

    { eixo: 'familia', max: 15, pergunta: 'Imóveis registrados apenas em seu nome',
      f: function (r) {
        var s = arr(r, 'Imóveis');
        if (!s.length) return { lacuna: true };
        if (algum(s, 'terceiros')) return {
          peso: 15,
          titulo: 'Imóveis registrados em nome de terceiros',
          risco: 'Bem registrado em nome de outra pessoa entra no patrimônio dela: responde pelas dívidas dela e vai para os herdeiros dela.',
          seNaoAgir: 'Você pode precisar provar em juízo que o bem é seu.',
          caminho: 'Regularização da titularidade e instrumentos que documentem a real propriedade.'
        };
        if (s.indexOf('Sim') > -1) return {
          peso: 12,
          titulo: 'Imóveis em nome próprio, sem planejamento',
          risco: 'Cada imóvel em nome da pessoa física passa por inventário, ITCMD e, depois, por condomínio entre os herdeiros.',
          seNaoAgir: 'Custo de transmissão maior e imóveis travados até o fim do inventário.',
          caminho: 'Avaliar holding patrimonial, doação com reserva de usufruto e planejamento do ITCMD.'
        };
        return { ok: 'Imóveis já organizados fora do nome pessoal ou inexistentes.' };
      } },

    { eixo: 'familia', max: 15, pergunta: 'Algum herdeiro participa ou quer continuar o negócio?',
      f: function (r) {
        var x = v(r, 'Herdeiros na empresa');
        if (!x) return { lacuna: true };
        if (tem(x, 'Alguns')) return {
          peso: 15,
          titulo: 'Herdeiros com papéis diferentes na empresa',
          risco: 'Quem trabalha no negócio e quem não trabalha costumam ter expectativas opostas sobre lucro, retirada e poder de decisão.',
          seNaoAgir: 'A divergência entre herdeiros chega à empresa e pode paralisar decisões.',
          caminho: 'Protocolo familiar e acordo de sócios com regras para herdeiros operadores e não operadores.'
        };
        if (tem(x, 'Ainda não')) return {
          peso: 12,
          titulo: 'A sucessão no negócio nunca foi conversada',
          risco: 'Sem definir quem continua, a lei e o inventário decidem por você.',
          seNaoAgir: 'A empresa pode ficar sem sucessor preparado ou com sucessores em disputa.',
          caminho: 'Plano de sucessão empresarial e preparação da próxima geração.'
        };
        if (x === 'Não') return {
          peso: 10,
          titulo: 'Não há sucessor definido para o negócio',
          risco: 'Sem quem continue, a saída costuma ser a venda ou a liquidação, nem sempre no melhor momento.',
          seNaoAgir: 'A empresa pode ser vendida às pressas ou perder valor por falta de gestão.',
          caminho: 'Definir o destino da empresa: gestão profissional, venda planejada ou sucessão.'
        };
        return { ok: 'Há herdeiros participando do negócio.' };
      } },

    { eixo: 'familia', max: 10, pergunta: 'Situações que já preocuparam',
      f: function (r) {
        var s = arr(r, 'Situações que preocuparam');
        var h = algum(s, 'Herança'), p = algum(s, 'Separação');
        if (!h && !p) return null;
        return {
          peso: 10,
          titulo: h && p ? 'Herança e partilha desorganizada já estiveram no seu radar'
                         : (h ? 'Herança mal resolvida já esteve no seu radar' : 'Partilha desorganizada já esteve no seu radar'),
          risco: 'Experiências próximas costumam indicar padrões da própria família e do próprio patrimônio.',
          seNaoAgir: 'O mesmo cenário tende a se repetir na sua sucessão ou em uma separação.',
          caminho: 'Planejamento sucessório e instrumentos de regime de bens.'
        };
      } },

    /* ============ SOCIETÁRIO ============ */
    { eixo: 'societario', max: 30, pergunta: 'O contrato social tem cláusulas de falecimento, incapacidade e saída de sócio?',
      f: function (r) {
        var x = v(r, 'Cláusulas no contrato social');
        if (!x) return { lacuna: true };
        if (x === 'Sim') return { ok: 'O contrato social prevê falecimento, incapacidade e saída de sócio.' };
        return {
          peso: x === 'Não' ? 30 : 24,
          titulo: x === 'Não' ? 'Contrato social sem regras para falecimento e saída' : 'Você não sabe o que o contrato social prevê',
          risco: 'Sem cláusula, a regra legal é liquidar as quotas do sócio que falece e pagar os haveres aos herdeiros, com caixa da própria empresa.',
          seNaoAgir: 'A empresa pode precisar desembolsar valores altos de uma vez, ou receber herdeiros na sociedade sem qualquer regra.',
          caminho: 'Revisão do contrato social com cláusulas de sucessão, incapacidade, retirada e apuração de haveres.'
        };
      } },

    { eixo: 'societario', max: 25, pergunta: 'Existe acordo de sócios em vigor?',
      f: function (r) {
        if (!temSocios(r)) return null;
        var x = v(r, 'Acordo de sócios');
        if (!x) return { lacuna: true };
        if (tem(x, 'cláusulas claras')) return { ok: 'Há acordo de sócios com cláusulas claras.' };
        return {
          peso: tem(x, 'Não existe') ? 25 : (tem(x, 'Não sei') ? 20 : 14),
          titulo: tem(x, 'desatualizado') ? 'Acordo de sócios desatualizado' : 'Sociedade sem acordo de sócios',
          risco: 'Sem regras de voto, preferência, saída, entrada de herdeiros e solução de impasses, qualquer divergência se resolve no Judiciário.',
          seNaoAgir: 'Um impasse entre sócios pode travar a empresa e terminar em dissolução parcial.',
          caminho: 'Acordo de sócios com regras de decisão, saída, valuation e sucessão.'
        };
      } },

    { eixo: 'societario', max: 20, pergunta: 'O contrato social foi revisado recentemente?',
      f: function (r) {
        var x = v(r, 'Revisão do contrato social');
        if (!x) return { lacuna: true };
        if (tem(x, 'último ano')) return { ok: 'Contrato social revisado no último ano.' };
        return {
          peso: x === 'Não' ? 20 : (tem(x, '3 anos') ? 10 : 6),
          titulo: 'Contrato social sem revisão completa',
          risco: 'Contratos feitos na abertura e só alterados pontualmente costumam ter cláusulas genéricas, que não refletem a sociedade de hoje.',
          seNaoAgir: 'As regras que valerão no conflito ou na sucessão podem ser as do modelo padrão da junta comercial.',
          caminho: 'Revisão e reestruturação do contrato social.'
        };
      } },

    { eixo: 'societario', max: 15, pergunta: 'Já discutiram o que acontece com a empresa se um sócio falecer?',
      f: function (r) {
        if (!temSocios(r)) return null;
        var x = v(r, 'Já discutiram falecimento');
        if (!x) return null;                      // pergunta condicional: não vira lacuna
        if (x === 'Sim') return { ok: 'Os sócios já conversaram sobre falecimento.' };
        return {
          peso: x === 'Não' ? 15 : 10,
          titulo: 'Sócios nunca combinaram o que acontece em caso de falecimento',
          risco: 'Sem conversa e sem regra escrita, cada família de sócio chega com uma expectativa diferente.',
          seNaoAgir: 'O sócio sobrevivente pode ter de negociar com herdeiros que não conhecem o negócio.',
          caminho: 'Cláusulas de sucessão e, quando fizer sentido, seguro para recompra de quotas.'
        };
      } },

    { eixo: 'societario', max: 15, pergunta: 'Sócios com parentesco',
      f: function (r) {
        if (v(r, 'Parentesco entre sócios') !== 'Sim') return null;
        if (tem(v(r, 'Acordo de sócios'), 'cláusulas claras')) return { ok: 'Sociedade familiar com acordo de sócios.' };
        return {
          peso: 15,
          titulo: 'Sociedade entre parentes sem regras próprias',
          risco: 'Em sociedades familiares, um conflito familiar vira conflito societário, e o contrário também.',
          seNaoAgir: 'Divórcio, herança ou briga entre parentes podem atingir diretamente a empresa.',
          caminho: 'Acordo de sócios e protocolo familiar.'
        };
      } },

    { eixo: 'societario', max: 10, pergunta: 'Posição de sócio minoritário',
      f: function (r) {
        if (!tem(v(r, 'Papel na empresa'), 'minoritário')) return null;
        if (tem(v(r, 'Acordo de sócios'), 'cláusulas claras')) return null;
        return {
          peso: 10,
          titulo: 'Posição minoritária sem proteção contratual',
          risco: 'Sem acordo, o minoritário tem pouca influência em decisões, distribuição de lucros e venda da empresa.',
          seNaoAgir: 'Seu investimento fica sujeito às decisões da maioria.',
          caminho: 'Acordo de sócios com direitos de veto, tag along e regras de informação.'
        };
      } },

    { eixo: 'societario', max: 10, pergunta: 'Situações que já preocuparam',
      f: function (r) {
        if (!algum(arr(r, 'Situações que preocuparam'), 'Sócio saindo')) return null;
        return {
          peso: 10,
          titulo: 'Saída de sócio sem acordo já esteve no seu radar',
          risco: 'Saídas sem regra prévia costumam terminar em discussão sobre valor das quotas e forma de pagamento.',
          seNaoAgir: 'A apuração de haveres pode comprometer o caixa da empresa.',
          caminho: 'Cláusulas de retirada, valuation e forma de pagamento.'
        };
      } },

    /* ============ GOVERNANÇA ============ */
    { eixo: 'governanca', max: 25, pergunta: 'As decisões importantes são documentadas?',
      f: function (r) {
        var x = v(r, 'Decisões documentadas');
        if (!x) return { lacuna: true };
        if (tem(x, 'formalmente')) return { ok: 'Decisões importantes registradas em atas e relatórios.' };
        return {
          peso: x === 'Não' ? 25 : 15,
          titulo: 'Decisões sem registro formal',
          risco: 'Sem ata, não há prova do que foi decidido, por quem e quando. Isso pesa em conflito entre sócios, em auditoria e na sucessão.',
          seNaoAgir: 'Decisões passadas podem ser questionadas e a palavra de um sócio vale contra a do outro.',
          caminho: 'Rotina de deliberações e atas, com calendário de reuniões de sócios.'
        };
      } },

    { eixo: 'governanca', max: 25, pergunta: 'Há política de distribuição de lucros e pró-labore?',
      f: function (r) {
        var x = v(r, 'Política financeira');
        if (!x) return { lacuna: true };
        if (tem(x, 'formalmente')) return { ok: 'Política financeira formal para lucros e pró-labore.' };
        return {
          peso: tem(x, 'Não há') ? 25 : 15,
          titulo: 'Retiradas e lucros sem regra escrita',
          risco: 'Retiradas desproporcionais e mistura de contas pessoais e da empresa geram conflito entre sócios e caracterizam confusão patrimonial.',
          seNaoAgir: 'Além do conflito interno, credores podem usar a confusão patrimonial para alcançar bens pessoais.',
          caminho: 'Política de distribuição de lucros e pró-labore aprovada pelos sócios.'
        };
      } },

    { eixo: 'governanca', max: 20, pergunta: 'A empresa possui reserva, plano de distribuição e documentação?',
      f: function (r) {
        var s = arr(r, 'A empresa possui');
        if (!s.length) return { lacuna: true };
        var falta = [];
        if (algum(s, 'Nenhum')) falta = ['reserva de emergência', 'planejamento de distribuição de lucros', 'documentação das decisões'];
        else {
          if (!algum(s, 'Reserva')) falta.push('reserva de emergência');
          if (!algum(s, 'distribuição')) falta.push('planejamento de distribuição de lucros');
          if (!algum(s, 'Documentação')) falta.push('documentação das decisões');
        }
        if (!falta.length) return { ok: 'A empresa tem reserva, planejamento de distribuição e documentação.' };
        return {
          peso: Math.round(20 * falta.length / 3),
          titulo: 'Faltam pilares básicos de gestão: ' + falta.join(', '),
          risco: 'Sem esses pilares, uma crise, a saída de um sócio ou um falecimento encontram a empresa sem fôlego nem histórico.',
          seNaoAgir: 'Uma crise pontual pode virar problema de continuidade.',
          caminho: 'Regras de governança e política financeira.'
        };
      } },

    { eixo: 'governanca', max: 20, pergunta: 'Como você avalia a estrutura hoje?',
      f: function (r) {
        var s = arr(r, 'Estrutura hoje');
        if (!s.length) return { lacuna: true };
        if (algum(s, 'Improvisada')) return mk(20, 'Estrutura percebida como improvisada ou desatualizada');
        if (algum(s, 'Ainda não pensei')) return mk(15, 'Estrutura jurídica ainda não avaliada com profundidade');
        if (algum(s, 'brechas')) return mk(12, 'Estrutura parcialmente resolvida, com brechas');
        return { ok: 'Estrutura organizada e revisada por profissionais.' };
        function mk(p, t) {
          return { peso: p, titulo: t,
            risco: 'A sua própria percepção indica que as regras atuais não cobrem toda a realidade da família e da empresa.',
            seNaoAgir: 'As brechas costumam aparecer no pior momento: na crise, na separação ou na sucessão.',
            caminho: 'Viabilidade estratégica com leitura integrada de família, empresa e patrimônio.' };
        }
      } },

    { eixo: 'governanca', max: 15, pergunta: 'Família na empresa sem regras de governança',
      f: function (r) {
        var familiar = v(r, 'Parentesco entre sócios') === 'Sim' || /Sim|Alguns/.test(v(r, 'Herdeiros na empresa'));
        if (!familiar) return null;
        if (tem(v(r, 'Decisões documentadas'), 'formalmente')) return null;
        return {
          peso: 15,
          titulo: 'Empresa familiar sem protocolo de governança',
          risco: 'Quando a família está dentro da empresa sem regras sobre cargos, remuneração e entrada da próxima geração, as relações pessoais passam a decidir pelo negócio.',
          seNaoAgir: 'Conflitos de família e de empresa se misturam e se alimentam.',
          caminho: 'Protocolo familiar, conselho de família e regras para entrada de familiares.'
        };
      } }
  ];

  var NIVEIS = [
    { min: 75, nome: 'Crítico',  cor: '#8A2E1F', texto: 'Há pontos que, se nada for feito, tendem a gerar perda patrimonial ou paralisação da empresa.' },
    { min: 50, nome: 'Alto',     cor: '#B0603C', texto: 'Há lacunas relevantes que merecem prioridade nos próximos meses.' },
    { min: 25, nome: 'Moderado', cor: '#B2986B', texto: 'A base existe, mas há pontos de atenção que convém ajustar.' },
    { min: 0,  nome: 'Baixo',    cor: '#1E4230', texto: 'O cenário informado está bem encaminhado; vale manter revisões periódicas.' }
  ];
  function nivel(p) { for (var i = 0; i < NIVEIS.length; i++) if (p >= NIVEIS[i].min) return NIVEIS[i]; return NIVEIS[NIVEIS.length - 1]; }

  function analisar(r) {
    r = r || {};
    var porEixo = {};
    EIXOS.forEach(function (e) {
      porEixo[e.id] = { id: e.id, nome: e.nome, sub: e.sub, pontos: 0, max: 0, achados: [], fortes: [], lacunas: [] };
    });

    REGRAS.forEach(function (regra) {
      var out;
      try { out = regra.f(r); } catch (err) { out = null; }
      if (!out) return;
      var e = porEixo[regra.eixo];
      e.max += regra.max;
      if (out.lacuna) { e.pontos += Math.round(regra.max * 0.4); e.lacunas.push(regra.pergunta); return; }
      if (out.ok) { e.fortes.push(out.ok); return; }
      e.pontos += out.peso;
      out.eixo = e.nome;
      e.achados.push(out);
    });

    var eixos = EIXOS.map(function (d) {
      var e = porEixo[d.id];
      e.indice = e.max ? Math.round(100 * e.pontos / e.max) : 0;
      var n = nivel(e.indice);
      e.nivel = n.nome; e.cor = n.cor; e.leitura = n.texto;
      e.achados.sort(function (a, b) { return b.peso - a.peso; });
      return e;
    });

    var totP = 0, totM = 0;
    eixos.forEach(function (e) { totP += e.pontos; totM += e.max; });
    var indiceGeral = totM ? Math.round(100 * totP / totM) : 0;
    var ng = nivel(indiceGeral);

    var todos = [];
    eixos.forEach(function (e) { todos = todos.concat(e.achados); });
    todos.sort(function (a, b) { return b.peso - a.peso; });

    var lacunas = 0; eixos.forEach(function (e) { lacunas += e.lacunas.length; });

    return {
      versao: '1.0',
      geradoEm: new Date().toISOString(),
      nome: r['Nome'] || '',
      empresa: r['Empresa'] || '',
      geral: { indice: indiceGeral, nivel: ng.nome, cor: ng.cor, leitura: ng.texto },
      eixos: eixos,
      prioridades: todos.slice(0, 4),
      totalAchados: todos.length,
      totalLacunas: lacunas,
      pontoDoCliente: r['Um ponto para resolver agora'] || ''
    };
  }

  /* Resumo curto para gravar no CRM (vai dentro de leads.respostas) */
  function resumoCRM(a) {
    var o = { 'Índice geral': a.geral.indice + ' (' + a.geral.nivel + ')' };
    a.eixos.forEach(function (e) { o[e.nome] = e.indice + ' (' + e.nivel + ')'; });
    o['Prioridades'] = a.prioridades.map(function (p) { return p.eixo + ': ' + p.titulo; });
    return o;
  }

  root.D180Analise = { analisar: analisar, resumoCRM: resumoCRM, EIXOS: EIXOS };
  if (typeof module !== 'undefined') module.exports = root.D180Analise;
})(typeof window !== 'undefined' ? window : globalThis);
