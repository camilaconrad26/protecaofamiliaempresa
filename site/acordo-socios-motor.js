/* Camila Conrad · Advocacia Patrimonial — Diagnóstico de Acordo de Sócios (versão 1, dez/2026)
   ---------------------------------------------------------------------
   REVISÃO DA ADVOGADA PENDENTE: perguntas, sinais, cenários e leituras são minuta.

   Formato: 18 perguntas, em 6 temas com 3 perguntas cada.
   (O bloco PERFIL abaixo está desligado; para religar, troque BLOCOS para [PERFIL].concat(TEMAS).)
   Cada pergunta tem 4 níveis (1 = sem regra, 4 = definido por escrito), "Não sei" e,
   quando faz sentido, "Não se aplica".

   Cálculo (igual ao Diagnóstico 180): nível 1 = 0, 2 = 33, 3 = 67, 4 = 100 de proteção;
   "Não sei" = 0; "Não se aplica" fica fora. O que se mostra é o NÍVEL DE RISCO = 100 − proteção.
   Faixas: 61–100 alto · 31–60 moderado · 0–30 baixo.

   Linguagem informativa e preventiva (Provimento CFOAB 205/2021): descreve o que pode
   acontecer; não promete resultado nem substitui a análise do caso concreto.

   Para ajustar textos ou perguntas, edite PERFIL, TEMAS e LEITURAS abaixo. */
(function (root) {
  'use strict';

  var NA = 'na', NS = 'ns';

  /* ---------- perfil da sociedade (não entra na nota) ---------- */
  var PERFIL = {
    id: 'perfil', nome: 'Perfil da sociedade', perfil: true,
    intro: 'Primeiro, quatro perguntas rápidas para situar a sua sociedade.',
    perguntas: [
      { id: 'P1', curta: 'Número de sócios', texto: 'Quantos sócios a empresa tem hoje?',
        opcoes: ['Dois', 'Três ou quatro', 'Cinco ou mais', 'Sou o único sócio e pretendo receber um sócio'] },
      { id: 'P2', curta: 'Relação entre os sócios', texto: 'Qual é a relação entre os sócios?',
        opcoes: ['Somos da mesma família', 'Somos cônjuges ou companheiros', 'Não temos parentesco', 'Há sócios da família e sócios de fora'] },
      { id: 'P3', curta: 'Divisão das quotas', texto: 'Como está dividida a participação na empresa?',
        opcoes: ['Meio a meio, ou em blocos iguais', 'Um sócio tem a maioria', 'Participações diferentes, sem maioria de ninguém', 'Não sei dizer'] },
      { id: 'P4', curta: 'Acordo de sócios hoje', texto: 'Além do contrato social, existe hoje um acordo escrito entre os sócios?',
        opcoes: ['Não existe', 'Existem combinados verbais', 'Existe, mas é antigo ou incompleto', 'Existe e foi revisto recentemente'] }
    ]
  };

  /* ---------- 6 temas x 3 perguntas ---------- */
  var TEMAS = [
    {
      lei: 'As deliberações são tomadas por maioria, conforme a participação no capital. Em caso de empate, prevalece o maior número de sócios e, persistindo, a decisão cabe ao juiz (art. 1.010 do Código Civil).',
      id: 'decisoes', nome: 'Decisões e impasses', sub: 'Quem decide, com que limites e o que fazer no empate',
      intro: 'Responda pelo que existe hoje, escrito ou só combinado. Não é preciso ter os documentos em mãos: na dúvida, marque "Não sei".',
      perguntas: [
        { id: 'D1', curta: 'Decisões que exigem aprovação conjunta',
          texto: 'Como estão definidas as decisões que pedem mais do que a vontade de um sócio, como vender a empresa, tomar dívida relevante ou admitir novo sócio?',
          opcoes: [
            'Não há nada definido. Decide quem está no dia a dia.',
            'Vale o que a lei e o contrato padrão dizem, e não sabemos exatamente o que é.',
            'Há uma lista de decisões que exigem aprovação conjunta, mas incompleta ou antiga.',
            'Há lista escrita dessas decisões, com o quórum de cada uma, e ela é seguida.'
          ],
          sinal: 'Sem matérias e quóruns definidos, decisões que mudam a empresa podem ser tomadas por um sócio sozinho ou ficar sujeitas às regras gerais da lei.',
          cenario: 'Um sócio contrata um financiamento alto ou fecha um negócio relevante, e o outro só fica sabendo depois. A discussão passa a ser se ele podia ou não ter feito isso.',
          movimento: 'Definir as decisões que exigem aprovação conjunta e o quórum de cada uma.' },
        { id: 'D2', curta: 'Empate ou impasse',
          texto: 'Se os sócios discordarem de uma decisão importante e ninguém ceder, o que acontece?',
          opcoes: [
            'Nunca pensamos nisso.',
            'Conversamos até alguém ceder. Não há regra.',
            'Há previsão de mediação ou de um terceiro, mas sem passo seguinte se não houver acordo.',
            'Há caminho escrito: prazo para negociar, mediação e, se o impasse continuar, uma saída definida, como a compra da parte de um sócio pelo outro.'
          ],
          sinal: 'Sem regra para o impasse, uma divergência entre sócios pode paralisar a empresa.',
          cenario: 'Em sociedades com participações iguais, basta uma discordância sobre investir, vender ou contratar para nenhuma decisão ser tomada. Sem saída prevista, o caminho costuma ser a Justiça, com a empresa no meio da disputa.',
          movimento: 'Prever etapas para o impasse: negociação com prazo, mediação e um mecanismo final de saída.' },
        { id: 'D3', curta: 'Administração e limites',
          texto: 'Quem administra a empresa e com que limites?',
          opcoes: [
            'Todos mandam em tudo, ou um manda em tudo, sem nada escrito.',
            'O contrato social nomeia o administrador, mas sem limite de valor nem prestação de contas.',
            'Há limites e divisão de funções, mas combinados verbalmente ou desatualizados.',
            'Poderes, limites de valor, prestação de contas e substituição do administrador estão escritos e são seguidos.'
          ],
          sinal: 'Administração sem limites escritos concentra poder e dificulta cobrar explicações de quem decide.',
          cenario: 'O sócio que administra assina contratos ou assume dívidas sem consultar ninguém. O outro só descobre quando o problema aparece, e não tem regra para exigir contas ou trocar o administrador.',
          movimento: 'Definir poderes, limites de valor, prestação de contas e a forma de substituir o administrador.' }
      ]
    },
    {
      lei: 'As quotas são avaliadas por balanço especialmente levantado, e o pagamento é feito em dinheiro, em 90 dias a partir da liquidação (art. 1.031 do Código Civil). Na omissão do contrato, o critério judicial é o balanço de determinação (art. 606 do Código de Processo Civil).',
      id: 'saida', nome: 'Saída de sócio', sub: 'Regras de saída, valor das quotas e pagamento',
      intro: 'Agora, o que acontece quando um sócio deixa a sociedade.',
      perguntas: [
        { id: 'S1', curta: 'Regras de saída e de exclusão',
          texto: 'Se um sócio quiser sair, ou se os demais quiserem que ele saia, quais são as regras?',
          opcoes: [
            'Não há regra. Seria resolvido na hora.',
            'Vale o que a lei prevê, e não sabemos bem o que é.',
            'O contrato trata da saída voluntária, mas não da exclusão, do aviso prévio nem da transição.',
            'Estão escritas as hipóteses de saída e de exclusão, o aviso prévio, a transição e o destino das quotas.'
          ],
          sinal: 'Sem regras de saída e de exclusão, a separação entre sócios segue a lei geral e tende a ser decidida por terceiros.',
          cenario: 'Um sócio comunica que vai sair e pede a parte dele em poucos meses. Ou deixa de trabalhar e continua sócio, recebendo lucros, sem que os demais tenham como afastá-lo sem processo.',
          movimento: 'Regular retirada e exclusão: hipóteses, aviso prévio, transição e destino das quotas.' },
        { id: 'S2', curta: 'Valor da parte de quem sai',
          texto: 'Como seria calculado o valor da parte de um sócio que sai?',
          opcoes: [
            'Não sabemos. Cada um teria a sua conta.',
            'Pelo balanço contábil, que não reflete o valor real do negócio.',
            'Há um critério escrito, mas nunca foi testado nem atualizado.',
            'Há critério escrito de avaliação, com quem avalia e como, e ele já foi simulado.'
          ],
          sinal: 'Sem critério de avaliação combinado, o valor das quotas tende a ser definido por perícia.',
          cenario: 'Quem sai entende que a empresa vale muito; quem fica, que vale pouco. A diferença entre os dois números pode ser grande, e a definição passa a depender do método escolhido por um perito.',
          movimento: 'Combinar o critério de avaliação das quotas e simular o resultado.' },
        { id: 'S3', curta: 'Prazo e forma de pagamento',
          texto: 'E o pagamento a quem sai: em quanto tempo e de que forma?',
          opcoes: [
            'Nunca conversamos sobre isso.',
            'Imaginamos que seria parcelado, mas nada está escrito.',
            'Há prazo previsto, mas sem olhar para o caixa da empresa nem prever correção e garantias.',
            'Prazo, parcelas, correção e garantias estão escritos e cabem no caixa da empresa.'
          ],
          sinal: 'Sem prazo combinado, a regra geral pode exigir o pagamento em dinheiro e em prazo curto.',
          cenario: 'A empresa pode ter de pagar a parte do sócio em poucos meses e em dinheiro. Para muitas empresas, isso significa tomar empréstimo, vender um ativo ou comprometer o capital de giro.',
          movimento: 'Definir prazo, parcelamento, correção e garantias compatíveis com o caixa.' }
      ]
    },
    {
      lei: 'Com o falecimento de um sócio, a quota é liquidada e o valor é pago aos herdeiros, salvo disposição diferente no contrato ou acordo com eles (art. 1.028 do Código Civil). A incapacidade do administrador, sem previsão de substituição, depende de medida judicial.',
      id: 'sucessao', nome: 'Falecimento e herdeiros', sub: 'Herdeiros na sociedade, incapacidade e recursos para pagar',
      intro: 'Agora, as situações que ninguém escolhe.',
      perguntas: [
        { id: 'H1', curta: 'Herdeiros do sócio',
          texto: 'Se um sócio falecer, o que acontece com as quotas dele?',
          opcoes: [
            'Nunca conversamos sobre isso.',
            'Imaginamos que os herdeiros entram no lugar dele.',
            'O contrato diz se os herdeiros entram ou recebem o valor, mas não trata de voto, gestão e prazo.',
            'Está escrito se os herdeiros entram, com que direitos, quem administra e como se paga quando não entram.'
          ],
          sinal: 'Sem regra própria, a morte de um sócio leva à regra geral: apurar e pagar o valor das quotas aos herdeiros, ou negociar com eles a entrada na sociedade.',
          cenario: 'Os sócios que ficam passam a negociar com o cônjuge, os filhos ou o inventariante, pessoas que talvez nunca tenham participado do negócio, com o inventário em andamento.',
          movimento: 'Definir se os herdeiros entram, com que direitos, e como se paga a parte quando não entram.' },
        { id: 'H2', curta: 'Incapacidade ou afastamento longo',
          texto: 'E se um sócio ficar incapaz ou precisar se afastar por muito tempo, por doença ou acidente?',
          opcoes: [
            'Não há nada previsto.',
            'Alguém da família dele assumiria, de modo informal.',
            'Há procuração ou combinado, mas sem regra sobre voto, administração e remuneração no período.',
            'Está escrito quem vota e administra no lugar dele, por quanto tempo, e o que acontece com a remuneração e as quotas.'
          ],
          sinal: 'A incapacidade de um sócio pode deixar as quotas dele sem quem vote, ou trazer um curador para as decisões da empresa.',
          cenario: 'O sócio sofre um acidente e não pode assinar nem votar. As decisões que dependem dele ficam paradas até a nomeação de um curador, que passa a participar das deliberações.',
          movimento: 'Prever representação, voto, administração e remuneração em caso de incapacidade ou afastamento.' },
        { id: 'H3', curta: 'Recursos para pagar os herdeiros',
          texto: 'Se fosse preciso pagar hoje aos herdeiros a parte de um sócio falecido, de onde viria o dinheiro?',
          opcoes: [
            'Não sei. A empresa não teria esse valor.',
            'Do caixa da empresa, com prejuízo para a operação.',
            'Há alguma reserva ou seguro, mas sem relação com o valor das quotas.',
            'Há fonte definida, como seguro ou reserva, dimensionada para o valor das quotas e ligada às regras do acordo.'
          ],
          sinal: 'Sem fonte de recursos prevista, o pagamento aos herdeiros sai do caixa da empresa.',
          cenario: 'A empresa perde um sócio e, ao mesmo tempo, precisa desembolsar o valor das quotas dele. Sem recurso reservado, o pagamento disputa espaço com salários, fornecedores e investimentos.',
          movimento: 'Estimar o valor a pagar e definir a fonte dos recursos.' }
      ]
    },
    {
      lei: 'O ex-cônjuge de um sócio não ingressa na sociedade de imediato, mas pode concorrer à divisão periódica dos lucros até a liquidação da quota (art. 1.027 do Código Civil). O alcance da partilha depende do regime de bens. Na omissão do contrato, o sócio pode ceder suas quotas a outro sócio sem ouvir os demais, ou a terceiro, se não houver oposição de mais de um quarto do capital (art. 1.057 do Código Civil).',
      id: 'terceiros', nome: 'Cônjuges, credores e terceiros', sub: 'Divórcio, dívidas pessoais e venda de quotas para fora',
      intro: 'Agora, quem pode chegar à sociedade sem ter sido escolhido.',
      perguntas: [
        { id: 'T1', curta: 'Casamento e divórcio de sócio',
          texto: 'O que acontece com as quotas se um sócio se casar, viver em união estável ou se divorciar?',
          opcoes: [
            'Nunca tratamos disso.',
            'Confiamos no regime de bens de cada um.',
            'Há cláusula sobre o tema, mas genérica.',
            'Contrato e acordo tratam de cônjuges e companheiros: quem pode ou não entrar na sociedade e como se paga eventual direito.'
          ],
          sinal: 'Conforme o regime de bens, o divórcio de um sócio pode levar o valor das quotas para a partilha.',
          cenario: 'No divórcio de um sócio, o ex-cônjuge pode ter direito a parte do valor das quotas. A discussão sobre quanto valem e como pagar passa a envolver a empresa, que não fazia parte do casamento.',
          movimento: 'Tratar de cônjuges e companheiros no contrato e no acordo, em conjunto com o regime de bens de cada sócio.' },
        { id: 'T2', curta: 'Dívidas pessoais e penhora de quotas',
          texto: 'E se um sócio tiver dívidas pessoais e um credor buscar as quotas dele?',
          opcoes: [
            'Nunca pensamos nessa hipótese.',
            'Achamos que as quotas não podem ser alcançadas.',
            'Sabemos que podem, mas não há regra para a sociedade reagir.',
            'Há regra escrita: preferência dos sócios para adquirir as quotas e forma de pagamento ao credor.'
          ],
          sinal: 'Quotas podem ser penhoradas por dívida pessoal do sócio, com reflexo no caixa ou na composição da sociedade.',
          cenario: 'Um credor pessoal de um sócio obtém a penhora das quotas. A sociedade pode ter de adquiri-las ou liquidá-las, pagando ao credor um valor que não estava no planejamento.',
          movimento: 'Prever preferência dos sócios e forma de liquidação em caso de penhora de quotas.' },
        { id: 'T3', curta: 'Venda de quotas para alguém de fora',
          texto: 'Se um sócio quiser vender as quotas para alguém de fora, os demais têm alguma proteção?',
          opcoes: [
            'Não há nada combinado sobre isso.',
            'Entendemos que ele precisaria da concordância dos demais, mas só há o contrato padrão.',
            'Há direito de preferência, mas sem prazo, forma de aviso e consequência se for descumprido.',
            'Há direito de preferência com procedimento completo: aviso, prazo, condições e o que acontece se a regra for violada.'
          ],
          sinal: 'Sem direito de preferência bem desenhado, a entrada de um terceiro depende das regras gerais da lei e do contrato padrão, que nem sempre protegem os demais sócios.',
          cenario: 'Um sócio recebe proposta pelas quotas e avisa os demais na véspera. Sem prazo e procedimento definidos, a discussão passa a ser se a venda vale ou não, com o negócio já fechado.',
          movimento: 'Desenhar o direito de preferência com aviso, prazo, condições e consequência do descumprimento.' }
      ]
    },
    {
      lei: 'Os lucros são distribuídos na proporção das quotas, salvo estipulação diferente (art. 1.007 do Código Civil). A lei não define periodicidade de distribuição, valor de pró-labore nem consequência para quem não acompanha um novo aporte.',
      id: 'dinheiro', nome: 'Dinheiro e papéis', sub: 'Lucros, pró-labore, dedicação, aportes e garantias',
      intro: 'Agora, como o dinheiro e o trabalho circulam entre os sócios.',
      perguntas: [
        { id: 'M1', curta: 'Lucros: distribuir ou reinvestir',
          texto: 'Como se decide quanto do lucro é distribuído e quanto fica na empresa?',
          opcoes: [
            'Cada um retira quando precisa.',
            'Decidimos caso a caso, e às vezes há desconforto.',
            'Há um costume ou uma regra escrita, mas nem sempre seguida.',
            'Há política escrita: quanto se distribui, quanto se reinveste, quando e em que condições.'
          ],
          sinal: 'Sem política de lucros, quem tem a maioria decide sozinho entre distribuir e reter.',
          cenario: 'Um sócio quer reinvestir tudo; o outro depende das retiradas para viver. Sem regra, quem tem a maioria decide, e o minoritário fica sem instrumento para pedir a distribuição.',
          movimento: 'Aprovar política de distribuição de lucros e de reinvestimento.' },
        { id: 'M2', curta: 'Trabalho e remuneração de cada sócio',
          texto: 'O trabalho de cada sócio na empresa e a remuneração por esse trabalho estão definidos?',
          opcoes: [
            'Não. Cada um faz o que pode e todos retiram igual.',
            'Há uma divisão informal de funções, sem relação com a remuneração.',
            'Funções e pró-labore estão definidos, mas não o que acontece se alguém reduzir a dedicação.',
            'Funções, dedicação mínima, pró-labore e consequências para quem deixa de trabalhar estão escritos.'
          ],
          sinal: 'Quando trabalho e participação não são separados, quem trabalha mais e quem trabalha menos recebem igual, e isso costuma virar conflito.',
          cenario: 'Um sócio reduz a dedicação, abre outro negócio ou se afasta, e continua recebendo a mesma parte. Quem ficou com a operação não tem regra para rever a remuneração.',
          movimento: 'Separar a remuneração do trabalho (pró-labore) da remuneração do capital (lucros) e fixar a dedicação esperada.' },
        { id: 'M3', curta: 'Aportes, empréstimos e garantias',
          texto: 'Quando a empresa precisa de dinheiro, quem coloca, e o que acontece se um sócio não puder acompanhar?',
          opcoes: [
            'Nunca combinamos. Quem pode, coloca.',
            'Já houve aportes ou empréstimos de sócio, sem documento.',
            'Aportes e empréstimos são documentados, mas não há regra sobre diluição nem sobre avais e fianças.',
            'Há regra para aportes, empréstimos de sócios, diluição de quem não acompanha e divisão das garantias pessoais.'
          ],
          sinal: 'Aportes e garantias sem regra geram dúvida sobre quem deve a quem e quanto cada um passou a ter na empresa.',
          cenario: 'Um sócio coloca dinheiro ou assina o aval sozinho. Anos depois, na saída ou na venda, não há documento que diga se aquilo era empréstimo, aumento de participação ou favor.',
          movimento: 'Regular aportes, empréstimos de sócios, diluição e divisão das garantias pessoais.' }
      ]
    },
    {
      lei: 'O Código Civil não traz, para as limitadas, regras de venda conjunta, e não há dever legal detalhado de dedicação ou de não concorrência. Esses pontos só existem se os sócios os escreverem.',
      id: 'futuro', nome: 'Venda, concorrência e novos sócios', sub: 'Proposta de compra, não concorrência e entrada de sócios',
      intro: 'Por fim, os movimentos que mudam a composição da sociedade.',
      perguntas: [
        { id: 'V1', curta: 'Proposta de compra da empresa',
          texto: 'Se aparecesse uma proposta de compra da empresa, ou da parte do sócio majoritário, o que valeria?',
          opcoes: [
            'Nunca pensamos nisso.',
            'Decidiríamos na hora, cada um por si.',
            'Há alguma regra de venda conjunta, mas incompleta.',
            'Está escrito quando o minoritário pode vender junto e quando a maioria pode exigir a venda conjunta, com preço e condições iguais.'
          ],
          sinal: 'Sem regras de venda conjunta, o minoritário pode ficar com um novo sócio que não escolheu, e a maioria pode perder um negócio pela recusa de um minoritário.',
          cenario: 'O comprador quer a empresa inteira e um sócio com pequena participação se recusa a vender. Ou o majoritário vende a parte dele e o minoritário passa a ser sócio de um desconhecido.',
          movimento: 'Prever a venda conjunta nos dois sentidos (tag along e drag along), com condições iguais.' },
        { id: 'V2', curta: 'Concorrência depois da saída',
          texto: 'Um sócio que sai pode abrir um negócio concorrente e levar clientes ou equipe?',
          opcoes: [
            'Pode. Não há nada que impeça.',
            'Entendemos que não deveria, mas nada está escrito.',
            'Há cláusula de não concorrência, mas sem prazo, região ou atividade definidos.',
            'Há não concorrência com prazo, região e atividade definidos, e regra sobre clientes, equipe e informações.'
          ],
          sinal: 'Sem cláusula de não concorrência com limites claros, o sócio que sai pode, em regra, concorrer com a empresa.',
          cenario: 'O sócio sai e abre um negócio igual na mesma cidade, com parte da carteira e da equipe. Sem cláusula, resta discutir concorrência desleal, que é mais difícil de provar.',
          movimento: 'Incluir não concorrência com limites de prazo, região e atividade, e proteção de clientes, equipe e informações.' },
        { id: 'V3', curta: 'Entrada de novo sócio ou investidor',
          texto: 'Como entraria um novo sócio, um investidor ou um colaborador que recebe participação?',
          opcoes: [
            'Nunca conversamos sobre isso.',
            'Seria negociado na hora, sem regra prévia.',
            'Há ideia do processo, mas sem critério de avaliação, diluição e aquisição gradual.',
            'Há regra: aprovação necessária, como se avalia a empresa, quem é diluído e aquisição gradual de quotas, quando for o caso.'
          ],
          naoAplica: 'Não pretendemos receber novos sócios',
          sinal: 'Sem regra de entrada, cada novo sócio é uma negociação do zero, e quem recebe quotas de uma vez pode sair levando participação relevante.',
          cenario: 'Um colaborador recebe quotas para permanecer na empresa e sai um ano depois, ainda sócio. Ou um investidor aparece e os sócios percebem que nunca combinaram quem cede participação.',
          movimento: 'Definir aprovação, avaliação, diluição e aquisição gradual de quotas (vesting).' }
      ]
    }
  ];

  /* ---------- leitura por tema e faixa ---------- */
  var LEITURAS = {
    decisoes: {
      risco: {
        curto: 'As decisões dependem do bom entendimento entre os sócios. Se ele faltar, a empresa pode parar.',
        titulo: 'Decisões com risco alto: a sociedade decide sem regra escrita',
        situacao: 'As respostas indicam que não há lista de decisões conjuntas, limite para quem administra nem caminho para o impasse.',
        importa: 'Enquanto todos concordam, a falta de regra não aparece. Na primeira divergência relevante, não há critério para dizer quem decide.',
        seNaoAgir: 'Decisões tomadas por um só, discussão sobre a validade delas e, no empate, a empresa parada à espera de uma solução externa.'
      },
      atencao: {
        curto: 'Há regras de decisão, mas com lacunas que aparecem justamente no desacordo.',
        titulo: 'Decisões com risco moderado: existem regras, mas incompletas',
        situacao: 'Parte das decisões e dos limites está definida, mas ainda faltam quóruns, prestação de contas ou a saída para o impasse.',
        importa: 'Regras parciais funcionam no dia a dia e falham nos casos que não previram, que costumam ser os mais importantes.',
        seNaoAgir: 'Na primeira decisão fora da rotina, cada sócio lê a regra de um jeito.'
      },
      estruturado: {
        curto: 'A sociedade sabe quem decide o quê e tem caminho para o impasse.',
        titulo: 'Decisões com risco baixo: a sociedade decide com método',
        situacao: 'As respostas indicam decisões conjuntas listadas, administração com limites e etapas definidas para o impasse.',
        importa: 'Isso dá previsibilidade e evita que divergências pessoais travem a empresa.',
        seNaoAgir: 'O ponto de atenção é rever as regras quando a composição da sociedade mudar.'
      }
    },
    saida: {
      risco: {
        curto: 'Não está combinado como um sócio sai, quanto recebe nem em quanto tempo.',
        titulo: 'Saída com risco alto: a separação seria decidida fora da sociedade',
        situacao: 'As respostas indicam ausência de regras de saída e de exclusão, de critério de avaliação e de prazo de pagamento.',
        importa: 'É neste tema que se concentra a maior parte das disputas entre sócios: quanto vale a parte de quem sai e como a empresa paga.',
        seNaoAgir: 'Valor definido por perícia, pagamento em prazo curto e uma separação que consome tempo e caixa da empresa.'
      },
      atencao: {
        curto: 'A saída está prevista, mas falta definir valor ou pagamento de modo aplicável.',
        titulo: 'Saída com risco moderado: há regra, mas falta o critério',
        situacao: 'O contrato ou o acordo trata da saída, mas o critério de avaliação, o prazo ou as garantias ainda não estão completos ou testados.',
        importa: 'Uma cláusula de saída sem critério de valor transfere a discussão para o momento em que os sócios já não se entendem.',
        seNaoAgir: 'A lacuna vira disputa sobre valor e forma de pagamento na primeira saída.'
      },
      estruturado: {
        curto: 'Saída, valor das quotas e pagamento estão definidos e cabem no caixa.',
        titulo: 'Saída com risco baixo: a separação tem regra, valor e prazo',
        situacao: 'As respostas indicam hipóteses de saída e exclusão escritas, critério de avaliação simulado e pagamento compatível com o caixa.',
        importa: 'Com isso, a saída de um sócio passa a ser um procedimento, e não uma disputa.',
        seNaoAgir: 'Vale rever o critério de avaliação quando o porte ou o modelo do negócio mudar.'
      }
    },
    sucessao: {
      risco: {
        curto: 'Se um sócio falecer ou ficar incapaz, a sociedade passa a depender das regras gerais da lei.',
        titulo: 'Falecimento e herdeiros com risco alto: nada está combinado para a ausência de um sócio',
        situacao: 'As respostas indicam que não há definição sobre herdeiros, incapacidade nem fonte de recursos para pagar as quotas.',
        importa: 'A ausência de um sócio costuma ser inesperada. Sem regra, os sócios que ficam negociam com a família dele no pior momento, e o pagamento recai sobre o caixa.',
        seNaoAgir: 'Herdeiros com direitos indefinidos, decisões paradas e desembolso relevante sem recurso reservado.'
      },
      atencao: {
        curto: 'O tema foi tratado em parte, mas ainda faltam gestão, voto ou recursos para o pagamento.',
        titulo: 'Falecimento e herdeiros com risco moderado: há previsão, mas incompleta',
        situacao: 'Existe alguma regra sobre herdeiros ou incapacidade, mas sem tratar de voto, administração, prazo ou origem do dinheiro.',
        importa: 'Dizer que o herdeiro entra, sem dizer com que poderes, ou que recebe, sem dizer de onde vem o recurso, deixa a parte mais difícil em aberto.',
        seNaoAgir: 'A regra existente não resolve as questões práticas, e a negociação acontece com o inventário em andamento.'
      },
      estruturado: {
        curto: 'Está definido o que acontece com as quotas e de onde vêm os recursos.',
        titulo: 'Falecimento e herdeiros com risco baixo: a ausência de um sócio está prevista',
        situacao: 'As respostas indicam regras para herdeiros e incapacidade e uma fonte de recursos dimensionada.',
        importa: 'Isso protege a empresa e também a família de cada sócio.',
        seNaoAgir: 'Convém rever valores e beneficiários quando o valor da empresa ou a família dos sócios mudar.'
      }
    },
    terceiros: {
      risco: {
        curto: 'Cônjuges, credores e compradores podem chegar às quotas sem que a sociedade tenha como reagir.',
        titulo: 'Terceiros com risco alto: a sociedade não controla quem pode entrar',
        situacao: 'As respostas indicam que divórcio, dívidas pessoais e venda de quotas não foram tratados entre os sócios.',
        importa: 'Sócios se escolhem. Sem regra, um evento da vida pessoal de um deles pode trazer para a sociedade, ou para o caixa dela, alguém que ninguém escolheu.',
        seNaoAgir: 'Discussão sobre o valor das quotas em divórcio, penhora por credor pessoal ou venda a terceiro sem procedimento.'
      },
      atencao: {
        curto: 'Há alguma proteção, mas sem o procedimento que a torna aplicável.',
        titulo: 'Terceiros com risco moderado: a proteção existe, mas falta o procedimento',
        situacao: 'Há cláusulas sobre cônjuges, credores ou preferência, mas genéricas ou sem prazo, forma de aviso e consequência.',
        importa: 'Direito de preferência sem procedimento costuma ser discutido depois que o negócio já aconteceu.',
        seNaoAgir: 'A cláusula existe no papel, mas não impede a entrada do terceiro nem organiza o pagamento.'
      },
      estruturado: {
        curto: 'A sociedade tem regras para cônjuges, credores e venda de quotas.',
        titulo: 'Terceiros com risco baixo: a entrada na sociedade é controlada',
        situacao: 'As respostas indicam regras sobre cônjuges e companheiros, penhora de quotas e direito de preferência com procedimento.',
        importa: 'Assim, eventos da vida pessoal de um sócio não mudam a composição da sociedade sem regra.',
        seNaoAgir: 'Mudanças de estado civil dos sócios pedem conferir se as regras continuam adequadas.'
      }
    },
    dinheiro: {
      risco: {
        curto: 'Lucros, trabalho e aportes seguem o costume, sem regra escrita.',
        titulo: 'Dinheiro e papéis com risco alto: não há regra para lucros, trabalho e aportes',
        situacao: 'As respostas indicam retiradas sem política, funções sem relação com a remuneração e aportes ou garantias sem documento.',
        importa: 'Dinheiro é o motivo mais frequente de desgaste entre sócios. Sem regra, cada um mede a própria contribuição de um jeito.',
        seNaoAgir: 'Ressentimento acumulado, dúvida sobre quem deve a quem e contas difíceis de reconstruir na saída ou na venda.'
      },
      atencao: {
        curto: 'Há costume ou regra parcial, mas ainda sem tratar dedicação, diluição ou garantias.',
        titulo: 'Dinheiro e papéis com risco moderado: há prática, mas pouco formal',
        situacao: 'Existem definições sobre lucros ou pró-labore, mas elas não cobrem mudança de dedicação, aportes desiguais ou garantias pessoais.',
        importa: 'A regra informal funciona enquanto a situação dos sócios é parecida. Quando um precisa mais, trabalha menos ou investe mais, ela deixa de servir.',
        seNaoAgir: 'A primeira diferença relevante entre os sócios vira discussão sobre o que é justo.'
      },
      estruturado: {
        curto: 'Lucros, pró-labore, aportes e garantias seguem regras conhecidas.',
        titulo: 'Dinheiro e papéis com risco baixo: as regras financeiras estão claras',
        situacao: 'As respostas indicam política de lucros, funções e remuneração definidas e regras para aportes e garantias.',
        importa: 'Isso reduz o principal motivo de desgaste entre sócios.',
        seNaoAgir: 'Convém rever a política quando o resultado ou o papel de cada sócio mudar.'
      }
    },
    futuro: {
      risco: {
        curto: 'Venda da empresa, concorrência de ex-sócio e entrada de novos sócios seriam resolvidas na hora.',
        titulo: 'Venda e novos sócios com risco alto: os grandes movimentos não têm regra',
        situacao: 'As respostas indicam que não há regras de venda conjunta, de não concorrência nem de entrada de sócios.',
        importa: 'São situações raras, mas de alto valor. Quando acontecem, não há tempo para negociar regras com calma.',
        seNaoAgir: 'Negócio perdido por falta de acordo, ex-sócio concorrendo com a empresa ou participação cedida sem critério.'
      },
      atencao: {
        curto: 'Há regras iniciais, mas incompletas para uma venda ou entrada de sócio de verdade.',
        titulo: 'Venda e novos sócios com risco moderado: há regra, mas sem os limites',
        situacao: 'Existem cláusulas sobre venda, concorrência ou entrada, mas sem preço e condições, sem limites de prazo e região ou sem critério de diluição.',
        importa: 'Cláusulas de não concorrência sem limites tendem a ser questionadas, e regras de venda incompletas não seguram uma negociação real.',
        seNaoAgir: 'Na hora da proposta, a regra precisa ser renegociada sob pressão.'
      },
      estruturado: {
        curto: 'Venda conjunta, não concorrência e entrada de sócios estão definidas.',
        titulo: 'Venda e novos sócios com risco baixo: a sociedade está pronta para mudar de composição',
        situacao: 'As respostas indicam venda conjunta nos dois sentidos, não concorrência com limites e regra de entrada.',
        importa: 'Isso permite aproveitar oportunidades sem conflito entre os sócios.',
        seNaoAgir: 'Vale conferir as condições antes de qualquer rodada de negociação.'
      }
    }
  };

  var FAIXAS = [
    { min: 61, id: 'risco',       nome: 'Risco alto',     curto: 'Alto',     cor: '#A8452D', acao: 'Agir primeiro' },
    { min: 31, id: 'atencao',     nome: 'Risco moderado', curto: 'Moderado', cor: '#C08A1E', acao: 'Planejar ajustes' },
    { min: 0,  id: 'estruturado', nome: 'Risco baixo',    curto: 'Baixo',    cor: '#2F6B4B', acao: 'Manter e revisar' }
  ];
  function faixa(risco) { for (var i = 0; i < FAIXAS.length; i++) if (risco >= FAIXAS[i].min) return FAIXAS[i]; return FAIXAS[2]; }

  /* estados da célula do mapa de calor */
  var CELULA = {
    1:  { rotulo: 'Sem regra',     classe: 'n1' },
    2:  { rotulo: 'Informal',      classe: 'n2' },
    3:  { rotulo: 'Parcial',       classe: 'n3' },
    4:  { rotulo: 'Definido',      classe: 'n4' },
    ns: { rotulo: 'Não sei',       classe: 'ns' },
    na: { rotulo: 'Não se aplica', classe: 'na' }
  };

  var BLOCOS = TEMAS;

  function analisar(resp, extra) {
    resp = resp || {}; extra = extra || {};
    var temas = TEMAS.map(function (b) {
      var soma = 0, n = 0, sinais = [], fortes = [], naoSei = 0, celulas = [];
      b.perguntas.forEach(function (p) {
        var r = resp[p.id];
        var estado = (r === NA) ? 'na' : (typeof r === 'number' ? r : 'ns');
        celulas.push({ id: p.id, curta: p.curta, estado: estado, rotulo: CELULA[estado].rotulo, classe: CELULA[estado].classe });
        if (r === NA) return;
        var v = (typeof r === 'number') ? Math.round((r - 1) / 3 * 100) : 0;
        if (typeof r !== 'number') naoSei++;
        soma += v; n++;
        if (typeof r === 'number' && r >= 4) fortes.push(p.curta);
        if (typeof r !== 'number' || r <= 2) {
          sinais.push({ id: p.id, curta: p.curta, nivel: (typeof r === 'number' ? r : 0), naoSei: typeof r !== 'number',
                        sinal: p.sinal, cenario: p.cenario, movimento: p.movimento, tema: b.nome, temaId: b.id });
        }
      });
      var indice = n ? Math.round(soma / n) : 100;
      var risco = 100 - indice;
      var f = faixa(risco);
      sinais.sort(function (a, c) { return a.nivel - c.nivel; });
      return {
        id: b.id, nome: b.nome, sub: b.sub, lei: b.lei || '', indice: indice, risco: risco, faixa: f.id, faixaNome: f.nome, faixaCurta: f.curto, acao: f.acao, cor: f.cor,
        leitura: LEITURAS[b.id][f.id], sinais: sinais, fortes: fortes, naoSei: naoSei, respondidas: n, celulas: celulas
      };
    });
    var geral = Math.round(temas.reduce(function (s, e) { return s + e.indice; }, 0) / temas.length);
    var riscoGeral = 100 - geral;
    var fg = faixa(riscoGeral);
    var ord = temas.slice().sort(function (a, b) { return b.risco - a.risco; });

    /* pontos mais quentes: itens em nível 1, "não sei" ou 2, do tema de maior risco para o menor */
    var quentes = [];
    ord.forEach(function (t) { t.sinais.forEach(function (s) { quentes.push({ s: s, risco: t.risco, cor: t.cor }); }); });
    quentes.sort(function (a, b) { return (a.s.nivel - b.s.nivel) || (b.risco - a.risco); });

    var perfil = (BLOCOS[0] === PERFIL ? PERFIL.perguntas : []).map(function (p) {
      var r = resp[p.id];
      return { id: p.id, curta: p.curta, texto: p.texto, resposta: (typeof r === 'number' ? p.opcoes[r - 1] : 'Não informado') };
    });

    return {
      versao: 'as-1.0',
      geradoEm: new Date().toISOString(),
      nome: extra.nome || '', empresa: extra.empresa || '',
      geral: { indice: geral, risco: riscoGeral, faixa: fg.id, faixaNome: fg.nome, faixaCurta: fg.curto, acao: fg.acao, cor: fg.cor },
      temas: temas,
      ordem: ord.map(function (e) { return e.id; }),
      quentes: quentes.slice(0, 3).map(function (q) { return q.s; }),
      contagem: contar(temas),
      perfil: perfil,
      leadId: extra.leadId || null
    };
  }

  function contar(temas) {
    var c = { n1: 0, n2: 0, n3: 0, n4: 0, ns: 0, na: 0 };
    temas.forEach(function (t) { t.celulas.forEach(function (x) { c[x.classe]++; }); });
    return c;
  }

  /* Respostas legíveis para o CRM */
  function respostasCRM(resp) {
    var o = {};
    BLOCOS.forEach(function (b) {
      b.perguntas.forEach(function (p) {
        var r = resp[p.id], txt;
        if (r === NA) txt = 'Não se aplica';
        else if (r === NS) txt = 'Não sei';
        else if (typeof r === 'number') txt = (b.perfil ? '' : r + '/4 · ') + p.opcoes[r - 1];
        else txt = '—';
        o[b.nome + ' · ' + p.curta] = txt;
      });
    });
    return o;
  }
  function resumoCRM(a) {
    var o = { 'Risco geral': a.geral.risco + '/100 (' + a.geral.faixaNome + ')' };
    a.temas.forEach(function (e) { o[e.nome] = 'risco ' + e.risco + '/100 (' + e.faixaNome + ')'; });
    o['Pontos mais quentes'] = a.quentes.map(function (s) { return s.tema + ': ' + s.curta; });
    return o;
  }

  root.DAS = { BLOCOS: BLOCOS, TEMAS: TEMAS, PERFIL: PERFIL, NA: NA, NS: NS, CELULA: CELULA,
               analisar: analisar, respostasCRM: respostasCRM, resumoCRM: resumoCRM, faixa: faixa };
  if (typeof module !== 'undefined') module.exports = root.DAS;
})(typeof window !== 'undefined' ? window : globalThis);
