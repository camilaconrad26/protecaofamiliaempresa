/* Camila Conrad · Advocacia Patrimonial — Diagnóstico 180 (versão 2, dez/2026)
   ----------------------------------------------------------
   Perguntas, escala de maturidade e leitura consultiva por eixo.
   Formato: abertura de percepção (Sim / Não / Não sei) + 4 eixos com 6 perguntas cada,
   cada uma com 4 níveis de maturidade (1 = mais frágil, 4 = mais estruturado),
   "Não sei" e, quando faz sentido, "Não se aplica".

   Cálculo: nível 1 = 0, 2 = 33, 3 = 67, 4 = 100 de proteção; "Não sei" = 0; "Não se aplica" fica fora.
   O que se mostra ao cliente é o NÍVEL DE RISCO = 100 − proteção (quanto maior, pior), para leitura leiga.
   Faixas de risco: 61–100 alto · 31–60 moderado · 0–30 baixo.

   Linguagem informativa e preventiva (Provimento CFOAB 205/2021): descreve o que pode
   acontecer; não promete resultado nem substitui a análise do caso concreto.

   Para ajustar textos ou perguntas, edite BLOCOS e LEITURAS abaixo. */
(function (root) {
  'use strict';

  var NA = 'na', NS = 'ns';

  var BLOCOS = [
    {
      id: 'abertura', nome: 'Abertura', percepcao: true,
      intro: 'Primeiro, a sua percepção. Responda com o que você sente hoje.',
      perguntas: [
        { id: 'A1', curta: 'Afastamento de 3 meses', eixo: 'empresarial',
          texto: 'Se você precisasse se afastar por três meses a partir de amanhã, a empresa continuaria cumprindo o que promete aos clientes?' },
        { id: 'A2', curta: 'Clareza sobre titularidade', eixo: 'familia',
          texto: 'Você sabe dizer, sem consultar ninguém, o que está no seu nome, no nome da empresa e no nome de familiares?' },
        { id: 'A3', curta: 'Sócios e família sem impasse', eixo: 'societario',
          texto: 'Se surgisse hoje uma divergência séria entre sócios ou familiares, a empresa conseguiria seguir decidindo sem travar?' },
        { id: 'A4', curta: 'Conversa sobre sucessão', eixo: 'familia',
          texto: 'A sua família já conversou abertamente sobre o que acontece com o patrimônio e com a empresa quando você não estiver mais à frente?' },
        { id: 'A5', curta: 'Liquidez para a sucessão', eixo: 'familia',
          texto: 'Se um inventário fosse aberto hoje, a família teria dinheiro disponível para o imposto e as custas sem precisar vender bens?' },
        { id: 'A6', curta: 'Estrutura acompanha o patrimônio', eixo: 'governanca',
          texto: 'Você sente que a estrutura jurídica de hoje acompanha o tamanho que o seu patrimônio e a sua empresa têm hoje?' }
      ]
    },

    /* ======================= EMPRESARIAL ======================= */
    {
      id: 'empresarial', nome: 'Empresarial', sub: 'Continuidade, representação e separação de riscos',
      intro: 'Pense na empresa funcionando no dia a dia.',
      perguntas: [
        { id: 'E1', curta: 'Representação da empresa',
          texto: 'Se você não pudesse assinar, quem teria poder para representar a empresa, assinar contratos e movimentar as contas?',
          opcoes: [
            'Ninguém além de mim. Sem a minha assinatura, a empresa para.',
            'Há procurações ou um gerente com alguns poderes, mas sem regra clara para a minha ausência.',
            'O contrato social prevê um administrador substituto, mas ele não está preparado e os bancos não foram atualizados.',
            'Há administrador substituto previsto, com poderes definidos, cadastros bancários atualizados, e ele já participa das decisões.'
          ],
          sinal: 'A representação da empresa depende de uma única pessoa. Em afastamento, incapacidade ou falecimento, procurações perdem efeito e contas podem ser bloqueadas.',
          cenario: 'Imagine uma internação de algumas semanas: fornecedores sem pagamento, folha atrasada e o banco recusando qualquer pessoa que não seja você. Em caso de falecimento, as procurações deixam de valer no mesmo dia.',
          movimento: 'Prever administrador substituto no contrato social e revisar procurações e cadastros bancários.' },
        { id: 'E2', curta: 'Informações críticas',
          texto: 'Onde estão hoje as informações sobre contratos, senhas, contas, dívidas e compromissos da empresa?',
          opcoes: [
            'Comigo: na minha memória e no meu celular.',
            'Espalhadas entre contador, e-mails e pastas, sem ninguém com a visão do todo.',
            'Reunidas em um só lugar, mas só eu tenho acesso.',
            'Reunidas, atualizadas e com uma pessoa de confiança que sabe acessar e usar se for preciso.'
          ],
          sinal: 'Informações críticas estão concentradas ou dispersas. Em uma ausência, prazos vencem e bens deixam de ser localizados.',
          cenario: 'Quem fica precisa descobrir, sob pressão, quais contratos existem, quais dívidas vencem e quais senhas abrem o quê. Bens e créditos que ninguém conhece podem simplesmente se perder.',
          movimento: 'Montar um mapa documental da empresa e definir quem acessa em caso de necessidade.' },
        { id: 'E3', curta: 'Titularidade dos bens usados pela empresa',
          texto: 'Os imóveis, veículos e equipamentos que a empresa usa estão registrados em nome de quem, e com que documento?',
          opcoes: [
            'Está tudo misturado: parte no meu nome, parte da empresa, sem nenhum contrato entre nós.',
            'Sei em nome de quem está cada bem, mas não há contrato de locação, comodato ou uso.',
            'Os bens principais têm contrato, mas sem revisão recente.',
            'Cada bem tem titular escolhido de propósito, com contrato, e a separação protege o patrimônio da família dos riscos do negócio.'
          ],
          naoAplica: 'A empresa não usa bens relevantes',
          sinal: 'Bens da família e da empresa se misturam sem contrato, o que facilita que dívidas de um lado alcancem o outro.',
          cenario: 'Uma dívida trabalhista ou tributária da empresa pode alcançar o imóvel onde a família mora, e um problema pessoal pode travar um bem que a empresa usa todos os dias.',
          movimento: 'Definir a titularidade de cada bem e formalizar contratos de uso entre família e empresa.' },
        { id: 'E4', curta: 'Processos e garantias pessoais',
          texto: 'Como você lida com processos, dívidas da empresa e garantias pessoais como aval e fiança?',
          opcoes: [
            'Há processos ou dívidas relevantes e já assinei garantias pessoais sem medir o impacto.',
            'Conheço os processos e as garantias, mas nunca medi quanto disso pode chegar ao meu patrimônio pessoal.',
            'Acompanho processos e garantias com apoio jurídico quando surge algo.',
            'Acompanho processos e garantias, tenho limite para garantias pessoais, e o patrimônio da família está separado dos riscos da operação.'
          ],
          sinal: 'Garantias pessoais e passivos da empresa podem alcançar bens da família, inclusive por desconsideração da personalidade jurídica.',
          cenario: 'Um aval assinado anos atrás pode ser cobrado do seu patrimônio pessoal. Com processos em curso, credores costumam buscar bens dos sócios quando o patrimônio da empresa não basta.',
          movimento: 'Mapear garantias e passivos e organizar a separação entre patrimônio pessoal e empresarial.' },
        { id: 'E5', curta: 'Prontidão documental',
          texto: 'Se aparecesse amanhã um comprador, um investidor ou um novo sócio, em que estado estaria a documentação da empresa?',
          opcoes: [
            'Teríamos de começar do zero: contratos, registros e licenças estão desatualizados.',
            'Parte está em dia, mas haveria pendências importantes antes de avançar.',
            'A maior parte está em ordem, com pendências pontuais que conhecemos.',
            'Contrato social, registros, contratos e licenças estão em dia e poderiam ser apresentados em poucos dias.'
          ],
          sinal: 'A documentação da empresa não está pronta para uma operação societária, uma venda ou uma sucessão.',
          cenario: 'Um bom negócio, uma venda ou um novo sócio podem ser perdidos por pendências que levam meses para resolver. Na sucessão, os herdeiros herdam também essas pendências.',
          movimento: 'Fazer uma auditoria documental e resolver as pendências por ordem de impacto.' },
        { id: 'E6', curta: 'Revisão da estrutura jurídica',
          texto: 'Com que frequência a estrutura jurídica da empresa é revista por um profissional, e não só alterada quando surge uma necessidade?',
          opcoes: [
            'Nunca foi revista. Só fazemos alterações quando o contador pede.',
            'Foi revista uma vez, há mais de três anos.',
            'Foi revista nos últimos três anos, mas sem rotina.',
            'É revista periodicamente ou a cada mudança relevante, como novo sócio, casamento ou aquisição.'
          ],
          sinal: 'A estrutura jurídica não acompanhou as mudanças da empresa e da família.',
          cenario: 'Casamentos, novos sócios, imóveis e mudanças na lei se acumularam sobre um contrato que não acompanhou nada disso. As falhas costumam aparecer no pior momento: na crise, na separação ou na sucessão.',
          movimento: 'Agendar uma revisão integral e definir gatilhos para as próximas revisões.' }
      ]
    },

    /* ======================= FAMÍLIA ======================= */
    {
      id: 'familia', nome: 'Família', sub: 'Regime de bens, patrimônio pessoal e sucessão',
      intro: 'Agora, a família e o patrimônio pessoal.',
      perguntas: [
        { id: 'F1', curta: 'Regime de bens e empresa',
          texto: 'Como a sua relação conjugal está formalizada em relação ao patrimônio e às quotas da empresa?',
          opcoes: [
            'Vivo em união estável sem nada escrito.',
            'Sou casado(a) ou tenho contrato, mas não sei exatamente o que o regime de bens significa para as quotas.',
            'Conheço o regime e o efeito dele nas quotas, mas não há cláusula específica sobre a empresa.',
            'O pacto antenupcial ou o contrato de união estável trata expressamente das quotas, dos lucros e da valorização da empresa.'
          ],
          naoAplica: 'Sou solteiro(a), viúvo(a) ou divorciado(a) sem nova união',
          sinal: 'O regime de bens pode colocar quotas, lucros ou a valorização da empresa em discussão numa separação ou na sucessão.',
          cenario: 'Numa separação ou no falecimento, o cônjuge ou companheiro pode ter direito a uma parte das quotas ou da valorização da empresa, e a discussão sobre isso pode levar anos e exigir perícia.',
          movimento: 'Ler o regime de bens junto com a estrutura societária e, se cabível, formalizar pacto ou contrato.' },
        { id: 'F2', curta: 'Mapa patrimonial',
          texto: 'Se fosse preciso abrir um inventário hoje, quanto a sua família saberia sobre o que existe e onde está?',
          opcoes: [
            'Quase nada. Eu concentro todas as informações.',
            'Conhecem os bens principais, mas não contas, investimentos, dívidas e participações.',
            'Sabem o que existe, mas não como acessar nem quem decide.',
            'Há um mapa patrimonial atualizado e pelo menos uma pessoa preparada para conduzir.'
          ],
          sinal: 'A família não tem o mapa do patrimônio. O inventário começa com a busca pelo que existe.',
          cenario: 'O inventário começa por uma busca: contas que ninguém conhece, investimentos esquecidos, dívidas que aparecem depois. Enquanto isso, prazos e multas continuam correndo.',
          movimento: 'Montar e manter atualizado um mapa patrimonial, com quem conduz em caso de necessidade.' },
        { id: 'F3', curta: 'Planejamento da transmissão',
          texto: 'Como os seus imóveis, investimentos e participações estão organizados para passar à próxima geração?',
          opcoes: [
            'Tudo está em nome da pessoa física, sem nenhum planejamento.',
            'Já pensei em holding, doação ou testamento, mas nada foi feito.',
            'Parte foi organizada, mas sem revisão recente ou sem cálculo de impostos e custos.',
            'A transmissão foi planejada com custos e impostos estimados, considerando regime de bens e herdeiros, e é revista.'
          ],
          sinal: 'Sem planejamento, cada bem passa por inventário e ITCMD e, depois, por condomínio entre os herdeiros.',
          cenario: 'Cada bem passa por inventário, ITCMD, custas e honorários, que podem consumir de 10% a 20% do patrimônio. Depois, os herdeiros viram condôminos de tudo e precisam concordar para vender ou alugar.',
          movimento: 'Avaliar instrumentos de transmissão (doação com reserva de usufruto, holding, testamento) com estimativa de custos.' },
        { id: 'F4', curta: 'Herdeiros em situação sensível',
          texto: 'Há herdeiros menores, com necessidades especiais ou em situações que preocupam você, como casamento recente ou dívidas? Como isso está tratado?',
          opcoes: [
            'Existe essa situação e nunca foi tratada.',
            'Existe, já pensei no assunto, mas não há nada escrito.',
            'Há alguma proteção, como uma cláusula em doação, mas incompleta.',
            'Há testamento e cláusulas de proteção (incomunicabilidade, administração, tutela) que tratam dessas situações.'
          ],
          naoAplica: 'Não há herdeiros nessas situações',
          sinal: 'Herdeiros em situação sensível ficam expostos: bens sob controle judicial, comunicação com cônjuges ou penhora por credores.',
          cenario: 'Bens de um herdeiro menor ficam sob controle judicial até a maioridade. Sem cláusulas de proteção, o que um filho herda pode se comunicar com o cônjuge dele ou ser penhorado por dívidas dele.',
          movimento: 'Prever em testamento e nas doações as cláusulas de proteção adequadas a cada herdeiro.' },
        { id: 'F5', curta: 'Liquidez para a sucessão',
          texto: 'Se a família tivesse de pagar o ITCMD e as custas de um inventário no próximo mês, de onde viria o dinheiro?',
          opcoes: [
            'Não sei. Provavelmente seria preciso vender bens.',
            'Haveria algum dinheiro, mas não sei se cobriria o custo total.',
            'Tenho uma estimativa do custo e parte da liquidez reservada.',
            'O custo da sucessão está estimado e há liquidez prevista para pagá-lo, por reserva, seguro ou estrutura.'
          ],
          sinal: 'A sucessão pode consumir de 10% a 20% do patrimônio, e a falta de liquidez obriga a vender bens às pressas.',
          cenario: 'Sem dinheiro disponível, a família pode ter de vender imóveis ou participações às pressas, abaixo do valor, só para pagar o imposto e liberar o restante.',
          movimento: 'Estimar o custo da sucessão e prever a liquidez para pagá-lo.' },
        { id: 'F6', curta: 'Diálogo familiar',
          texto: 'Como a sua família lida com conversas sobre herança, papéis na empresa e o futuro do patrimônio?',
          opcoes: [
            'É um assunto que evitamos.',
            'Já conversamos, mas cada um saiu com uma ideia diferente.',
            'Há um entendimento comum, mas nada está escrito.',
            'As decisões foram conversadas, registradas e todos os envolvidos conhecem as regras.'
          ],
          sinal: 'Sem diálogo e sem registro, cada herdeiro chega à sucessão com uma expectativa diferente.',
          cenario: 'Cada herdeiro chega ao inventário com uma lembrança diferente do que foi combinado. É assim que famílias unidas acabam em disputas judiciais que duram anos.',
          movimento: 'Conduzir uma conversa familiar estruturada e registrar o que for decidido.' }
      ]
    },

    /* ======================= SOCIETÁRIO ======================= */
    {
      id: 'societario', nome: 'Societário', sub: 'Contrato social, sócios, saída e herdeiros',
      intro: 'Agora, as regras da sociedade.',
      perguntas: [
        { id: 'S1', curta: 'Cláusulas de falecimento e saída',
          texto: 'O que o contrato social prevê para falecimento, incapacidade, divórcio ou saída de um sócio?',
          opcoes: [
            'Não sei o que ele diz sobre isso.',
            'Tem cláusulas genéricas, de modelo padrão.',
            'Trata de parte dessas situações, mas sem critério de cálculo e pagamento dos haveres.',
            'Trata de todas essas situações, com critério de avaliação das quotas, prazo e forma de pagamento.'
          ],
          sinal: 'Sem cláusula própria, a regra legal pode levar à liquidação das quotas e ao pagamento dos haveres com o caixa da empresa.',
          cenario: 'Se um sócio falecer, a regra geral pode obrigar a empresa a pagar aos herdeiros a parte dele, em dinheiro, calculada por perícia. Muitas empresas não têm esse caixa.',
          movimento: 'Revisar o contrato social com cláusulas de sucessão, incapacidade, retirada e apuração de haveres.' },
        { id: 'S2', curta: 'Acordo de sócios',
          texto: 'Além do contrato social, existe algum acordo escrito entre os sócios?',
          opcoes: [
            'Não existe.',
            'Existe um combinado verbal.',
            'Existe acordo escrito, mas desatualizado ou sem regras de saída e sucessão.',
            'Existe acordo escrito e atualizado, com regras de voto, saída, entrada de herdeiros e solução de impasses.'
          ],
          naoAplica: 'Sou o único sócio',
          sinal: 'Sem acordo de sócios, divergências sobre voto, saída ou herdeiros tendem a ser resolvidas no Judiciário.',
          cenario: 'Uma divergência sobre lucro, investimento ou venda pode paralisar a empresa, e a saída costuma ser a Justiça, com anos de processo e o negócio no meio da disputa.',
          movimento: 'Elaborar acordo de sócios com regras de decisão, saída, avaliação e sucessão.' },
        { id: 'S3', curta: 'Valor da parte de quem sai',
          texto: 'Se um sócio quisesse sair amanhã, como seria definido o valor da parte dele?',
          opcoes: [
            'Não sabemos. Provavelmente acabaria na Justiça.',
            'Usaríamos o balanço contábil, sem considerar o valor real do negócio.',
            'Há um critério previsto, mas nunca foi testado nem atualizado.',
            'Há critério de avaliação, prazo e forma de pagamento definidos e compatíveis com o caixa da empresa.'
          ],
          naoAplica: 'Sou o único sócio',
          sinal: 'Sem critério de avaliação, a saída de um sócio pode virar perícia, litígio e desembolso que a empresa não suporta.',
          cenario: 'Cada lado defende um valor diferente para as quotas. A discussão vai para perícia judicial, e a empresa pode ter de pagar uma quantia alta de uma só vez.',
          movimento: 'Definir critério de avaliação das quotas e forma de pagamento compatível com o caixa.' },
        { id: 'S4', curta: 'Herdeiros na sociedade',
          texto: 'Quando o herdeiro de um sócio passa a ter direito às quotas, o que acontece com a gestão da empresa?',
          opcoes: [
            'Nunca pensamos nisso.',
            'Imaginamos que o herdeiro entra, mas não sabemos com que poderes.',
            'O contrato diz se o herdeiro entra ou não, mas não trata de gestão e voto.',
            'Está definido se o herdeiro entra, com que direitos e quem administra, separando propriedade e gestão.'
          ],
          sinal: 'Herdeiros podem entrar na sociedade sem regra de gestão, ou a empresa pode ter de pagar a parte deles de uma vez.',
          cenario: 'O herdeiro pode entrar na sociedade com voto e poder de decisão sem conhecer o negócio, ou a empresa pode ter de comprar a parte dele de uma vez.',
          movimento: 'Prever a entrada ou não de herdeiros, com regras de voto e administração.' },
        { id: 'S5', curta: 'Cônjuges e credores dos sócios',
          texto: 'Como a sociedade se protege quando um sócio se casa, se divorcia ou tem dívidas pessoais?',
          opcoes: [
            'Não há nenhuma proteção.',
            'Confiamos no regime de bens de cada um.',
            'Há alguma regra no contrato, mas incompleta.',
            'Contrato e acordo tratam de cônjuges, credores pessoais e penhora de quotas, com preferência entre os sócios.'
          ],
          sinal: 'O divórcio ou a dívida pessoal de um sócio podem trazer terceiros para dentro da sociedade.',
          cenario: 'O ex-cônjuge de um sócio ou um credor pessoal dele pode passar a ter direitos sobre as quotas, trazendo para dentro da empresa alguém que ninguém escolheu.',
          movimento: 'Incluir regras sobre cônjuges, penhora de quotas e direito de preferência.' },
        { id: 'S6', curta: 'Revisão do contrato social',
          texto: 'Quando foi a última vez que o contrato social foi revisto cláusula por cláusula?',
          opcoes: [
            'Nunca. É o contrato da abertura, com alterações pontuais.',
            'Há mais de três anos.',
            'Nos últimos três anos.',
            'No último ano ou depois da última mudança relevante na sociedade.'
          ],
          sinal: 'Contratos de abertura com alterações pontuais costumam ter cláusulas genéricas que não refletem a sociedade de hoje.',
          cenario: 'Nos momentos difíceis, valem as cláusulas do modelo padrão, que raramente refletem o que os sócios combinaram de verdade.',
          movimento: 'Revisar e reestruturar o contrato social.' }
      ]
    },

    /* ======================= GOVERNANÇA ======================= */
    {
      id: 'governanca', nome: 'Governança', sub: 'Decisões, dinheiro, família na empresa e próxima geração',
      intro: 'Por fim, como as decisões e o dinheiro circulam.',
      perguntas: [
        { id: 'G1', curta: 'Decisões e registro',
          texto: 'Como as decisões importantes da empresa são tomadas e registradas?',
          opcoes: [
            'No dia a dia, sem registro.',
            'Em conversas entre sócios ou familiares, registradas só quando a lei exige.',
            'Em reuniões com registro, mas sem regra de quem decide o quê.',
            'Em reuniões periódicas com ata e com regra escrita de alçadas: quem decide o quê e até que valor.'
          ],
          sinal: 'Sem registro e sem alçadas, decisões passadas podem ser questionadas e cada sócio tem a sua versão.',
          cenario: 'Sem registro, decisões antigas podem ser questionadas por um sócio, por um herdeiro ou na Justiça, e vale a palavra de um contra a do outro.',
          movimento: 'Instituir reuniões periódicas com ata e uma matriz de alçadas.' },
        { id: 'G2', curta: 'Retiradas e lucros',
          texto: 'Como se define quanto cada sócio ou familiar retira da empresa?',
          opcoes: [
            'Cada um retira quando precisa.',
            'Há um costume, mas nada escrito.',
            'Há regra escrita, mas nem sempre seguida.',
            'Há política escrita que separa pró-labore, distribuição de lucros e reinvestimento, e ela é cumprida.'
          ],
          sinal: 'Retiradas sem regra geram conflito entre sócios e podem caracterizar confusão patrimonial.',
          cenario: 'Retiradas desiguais geram ressentimento entre sócios e familiares e, num processo, podem ser usadas como prova de confusão entre o dinheiro da empresa e o pessoal.',
          movimento: 'Aprovar uma política de pró-labore, distribuição de lucros e reinvestimento.' },
        { id: 'G3', curta: 'Separação de contas',
          texto: 'O dinheiro da empresa e o dinheiro da família circulam separados?',
          opcoes: [
            'Não. Despesas pessoais são pagas pela empresa com frequência.',
            'Na maior parte, mas ainda há misturas.',
            'Sim, com exceções que ficam registradas.',
            'Totalmente separados, e qualquer uso de bem da empresa pela família tem contrato.'
          ],
          sinal: 'A mistura de contas é um dos principais fundamentos para credores alcançarem bens pessoais.',
          cenario: 'A mistura de contas é um dos principais argumentos usados por credores para cobrar dívidas da empresa no patrimônio pessoal dos sócios.',
          movimento: 'Separar contas e formalizar qualquer uso de recursos ou bens da empresa pela família.' },
        { id: 'G4', curta: 'Familiares trabalhando na empresa',
          texto: 'Como funciona a entrada de familiares para trabalhar na empresa?',
          opcoes: [
            'Não há regra. Entra quem é da família e quer.',
            'Há combinados verbais, decididos caso a caso.',
            'Há regras escritas, mas cargos e salários não seguem os critérios usados com os demais profissionais.',
            'Há protocolo familiar com critérios de entrada, cargos, remuneração e avaliação.'
          ],
          naoAplica: 'Nenhum familiar trabalha ou pretende trabalhar na empresa',
          sinal: 'Sem regras para familiares, as relações pessoais passam a decidir cargos, salários e conflitos.',
          cenario: 'Cargos e salários definidos pelo parentesco geram comparação, ciúme e conflito, e um desentendimento familiar passa a afetar a empresa no dia a dia.',
          movimento: 'Construir um protocolo familiar com critérios de entrada, cargos e remuneração.' },
        { id: 'G5', curta: 'Preparo da próxima geração',
          texto: 'Como a próxima geração está sendo preparada para o papel que vai ter: sócia, gestora ou apenas herdeira?',
          opcoes: [
            'O assunto nunca foi tratado.',
            'Acompanham a empresa de forma informal.',
            'Alguns participam de reuniões ou formações, sem um plano.',
            'Há um plano de preparo para cada um, conforme o papel que vai ter.'
          ],
          naoAplica: 'Não há próxima geração na família',
          sinal: 'Sem preparo, a sucessão encontra herdeiros sem condições ou sem interesse de conduzir o que receberão.',
          cenario: 'Na sucessão, a empresa pode cair nas mãos de quem não está preparado ou não quer conduzi-la. Muitas empresas familiares não passam da segunda geração por esse motivo.',
          movimento: 'Definir os papéis esperados e um plano de preparo para cada herdeiro.' },
        { id: 'G6', curta: 'Olhar externo nas decisões',
          texto: 'Alguém de fora da família e da sociedade participa das decisões estratégicas, como advogado, contador ou conselheiro?',
          opcoes: [
            'Não. As decisões ficam entre nós.',
            'Consultamos quando surge um problema.',
            'Há assessoria recorrente, mas ela só valida decisões já tomadas.',
            'Há conselho ou assessoria com reuniões periódicas, pauta e registro, que questiona as propostas.'
          ],
          sinal: 'Sem olhar externo, decisões relevantes dependem só de quem já está envolvido nelas.',
          cenario: 'Decisões grandes ficam sem ninguém que as questione antes. Erros que um olhar externo veria cedo só aparecem quando já custaram caro.',
          movimento: 'Instituir uma rotina de assessoria ou conselho consultivo com pauta e registro.' }
      ]
    }
  ];

  /* ---------- leitura consultiva por eixo e faixa ---------- */
  var LEITURAS = {
    empresarial: {
      risco: {
        curto: 'Se você precisar se afastar, a empresa tende a parar e os bens da família ficam expostos às dívidas do negócio.',
        titulo: 'Empresarial com risco alto: a empresa depende de quem está à frente',
        situacao: 'As respostas indicam que a representação, as informações e os bens da empresa estão concentrados em uma pessoa ou misturados com o patrimônio da família. A operação funciona enquanto essa pessoa está presente.',
        importa: 'É na ausência, temporária ou definitiva, que a estrutura é testada. Sem quem assine, sem acesso às informações e sem separação de bens, a empresa para e os riscos da operação alcançam a família.',
        seNaoAgir: 'Contas bloqueadas, contratos sem quem os cumpra e bens pessoais respondendo por dívidas da empresa, justamente quando a família mais precisa de renda e de decisões rápidas.'
      },
      atencao: {
        curto: 'A empresa tem alguma preparação, mas ainda falham pontos importantes para seguir sem você.',
        titulo: 'Empresarial com risco moderado: há base, mas a continuidade ainda não está garantida',
        situacao: 'Parte da estrutura existe, como procurações, informações organizadas ou contratos sobre bens, mas ela ainda não cobre a ausência de quem decide nem separa por completo os riscos do negócio.',
        importa: 'Estruturas parciais costumam falhar no ponto que ninguém revisou. A diferença entre continuar operando e parar está nos detalhes: poderes, cadastros e contratos atualizados.',
        seNaoAgir: 'Em uma ausência ou numa crise, as lacunas aparecem de uma vez e passam a ser resolvidas sob pressão.'
      },
      estruturado: {
        curto: 'A empresa está preparada para seguir funcionando e separa os riscos do negócio dos bens da família.',
        titulo: 'Empresarial com risco baixo: a empresa está preparada para seguir',
        situacao: 'As respostas indicam representação definida, informações acessíveis e separação entre os bens da família e os riscos da operação.',
        importa: 'Essa base permite crescer, receber sócios ou investidores e atravessar ausências sem paralisar a empresa.',
        seNaoAgir: 'O principal risco é a estrutura envelhecer: mudanças na família e no negócio pedem revisões periódicas.'
      }
    },
    familia: {
      risco: {
        curto: 'Hoje, a herança seguiria as regras gerais da lei: inventário demorado, impostos altos e risco de vender bens.',
        titulo: 'Família com risco alto: a sucessão hoje seguiria as regras da lei, não as suas',
        situacao: 'As respostas indicam que o patrimônio está em nome da pessoa física, sem mapa, sem planejamento da transmissão e sem previsão de liquidez. O regime de bens e a situação dos herdeiros não foram considerados.',
        importa: 'A transmissão do patrimônio sem estrutura pode consumir de 10% a 20% do seu valor entre ITCMD, custas e honorários, e o inventário pode levar anos, com os bens parados.',
        seNaoAgir: 'Inventário longo e caro, bens vendidos para pagar impostos, condomínio entre herdeiros e conflitos que atravessam gerações.'
      },
      atencao: {
        curto: 'O planejamento da família começou, mas está incompleto e pode não funcionar como você espera.',
        titulo: 'Família com risco moderado: o tema já entrou na pauta, mas falta concluir',
        situacao: 'Há consciência do tema e algumas medidas pontuais, como uma doação, um pacto ou uma conversa, mas a transmissão ainda não está planejada com custos, liquidez e proteção dos herdeiros.',
        importa: 'Medidas isoladas podem até gerar efeitos indesejados, como impostos antecipados sem benefício ou cláusulas que não conversam entre si.',
        seNaoAgir: 'O planejamento fica pela metade e a sucessão acaba sendo resolvida, em grande parte, pelas regras gerais da lei.'
      },
      estruturado: {
        curto: 'A transmissão do patrimônio está pensada, com custos previstos e proteção para os herdeiros.',
        titulo: 'Família com risco baixo: a transmissão está pensada',
        situacao: 'As respostas indicam regime de bens compatível com a empresa, mapa patrimonial, transmissão planejada e liquidez prevista.',
        importa: 'Isso dá previsibilidade de custos e prazos e reduz a chance de conflito entre herdeiros.',
        seNaoAgir: 'Casamentos, nascimentos, novos bens e mudanças na lei pedem revisão periódica do planejamento.'
      }
    },
    societario: {
      risco: {
        curto: 'O contrato não diz o que acontece se um sócio sair, falecer ou se divorciar: quem decide é a lei, e pode custar caro.',
        titulo: 'Societário com risco alto: as regras da sociedade não cobrem os momentos difíceis',
        situacao: 'As respostas indicam contrato social genérico ou desconhecido, sem acordo de sócios e sem critério para saída, falecimento, divórcio ou entrada de herdeiros.',
        importa: 'Quando o contrato não diz, quem decide é a lei. E a regra geral pode significar liquidar as quotas e pagar os haveres com o caixa da própria empresa.',
        seNaoAgir: 'Impasses que travam a empresa, herdeiros ou ex-cônjuges dentro da sociedade e apuração de haveres decidida em perícia judicial.'
      },
      atencao: {
        curto: 'Há regras entre os sócios, mas com brechas que podem virar discussão sobre valores e herdeiros.',
        titulo: 'Societário com risco moderado: existem regras, mas com lacunas relevantes',
        situacao: 'O contrato ou o acordo trata de parte das situações, mas sem critério de avaliação, forma de pagamento ou regras para herdeiros e cônjuges.',
        importa: 'Cláusulas incompletas costumam gerar mais discussão do que a ausência de cláusula, porque cada parte as interpreta de um jeito.',
        seNaoAgir: 'Na primeira saída, falecimento ou divórcio, a lacuna vira disputa sobre valor e forma de pagamento.'
      },
      estruturado: {
        curto: 'A sociedade tem regras claras para saída, falecimento, divórcio e entrada de herdeiros.',
        titulo: 'Societário com risco baixo: a sociedade tem regras para o que pode acontecer',
        situacao: 'As respostas indicam contrato e acordo atualizados, com critérios de avaliação, saída, sucessão e proteção contra terceiros.',
        importa: 'Regras claras permitem que a sociedade atravesse mudanças sem paralisar a empresa.',
        seNaoAgir: 'Mudanças na composição societária ou no negócio pedem atualização das regras.'
      }
    },
    governanca: {
      risco: {
        curto: 'Decisões e dinheiro circulam sem regra escrita, o que gera conflito e expõe bens pessoais.',
        titulo: 'Governança com risco alto: decisões e dinheiro circulam sem regra',
        situacao: 'As respostas indicam decisões sem registro, retiradas sem política, contas misturadas e família na empresa sem critérios.',
        importa: 'Sem governança, conflitos de família viram conflitos de empresa e a confusão patrimonial abre espaço para credores alcançarem bens pessoais.',
        seNaoAgir: 'Desgaste entre sócios e familiares, decisões questionadas e patrimônio pessoal exposto aos riscos do negócio.'
      },
      atencao: {
        curto: 'Existem práticas, mas informais: funcionam enquanto todos concordam.',
        titulo: 'Governança com risco moderado: há práticas, mas ainda pouco formais',
        situacao: 'Existem costumes e algumas regras, mas sem registro sistemático, sem alçadas claras e sem preparo planejado da próxima geração.',
        importa: 'A governança informal funciona enquanto há acordo entre todos. É no desacordo que a falta de regra escrita pesa.',
        seNaoAgir: 'As regras informais deixam de valer exatamente quando são mais necessárias.'
      },
      estruturado: {
        curto: 'As decisões, as retiradas e a participação da família seguem regras conhecidas.',
        titulo: 'Governança com risco baixo: a empresa decide com método',
        situacao: 'As respostas indicam decisões registradas, política financeira, separação de contas e regras para a família na empresa.',
        importa: 'Isso protege as relações familiares e dá segurança às decisões e à sucessão.',
        seNaoAgir: 'Manter as rotinas vivas e revisá-las a cada nova geração ou mudança relevante.'
      }
    }
  };

  /* faixas pelo NÍVEL DE RISCO (0–100, maior = pior) */
  var FAIXAS = [
    { min: 61, id: 'risco',       nome: 'Risco alto',     curto: 'Alto',     cor: '#A8452D', acao: 'Agir primeiro' },
    { min: 31, id: 'atencao',     nome: 'Risco moderado', curto: 'Moderado', cor: '#C08A1E', acao: 'Planejar ajustes' },
    { min: 0,  id: 'estruturado', nome: 'Risco baixo',    curto: 'Baixo',    cor: '#2F6B4B', acao: 'Manter e revisar' }
  ];
  function faixa(risco) { for (var i = 0; i < FAIXAS.length; i++) if (risco >= FAIXAS[i].min) return FAIXAS[i]; return FAIXAS[2]; }

  var EIXOS = BLOCOS.filter(function (b) { return !b.percepcao; });

  /* respostas: { E1: 1..4 | 'ns' | 'na', A1: 'Sim'|'Não'|'Não sei', ... } */
  function analisar(resp, extra) {
    resp = resp || {}; extra = extra || {};
    var eixos = EIXOS.map(function (b) {
      var soma = 0, n = 0, sinais = [], fortes = [], naoSei = 0;
      b.perguntas.forEach(function (p) {
        var r = resp[p.id];
        if (r === NA) return;
        var v = (typeof r === 'number') ? Math.round((r - 1) / 3 * 100) : 0;
        if (r === NS || r == null) naoSei++;
        soma += v; n++;
        if (typeof r === 'number' && r >= 4) fortes.push(p.curta);
        if (r == null || r === NS || r <= 2) {
          sinais.push({ id: p.id, curta: p.curta, nivel: (typeof r === 'number' ? r : 0), naoSei: r === NS || r == null,
                        sinal: p.sinal, cenario: p.cenario, movimento: p.movimento });
        }
      });
      var indice = n ? Math.round(soma / n) : 0;
      var risco = 100 - indice;
      var f = faixa(risco);
      sinais.sort(function (a, c) { return a.nivel - c.nivel; });
      return {
        id: b.id, nome: b.nome, sub: b.sub, indice: indice, risco: risco, faixa: f.id, faixaNome: f.nome, faixaCurta: f.curto, acao: f.acao, cor: f.cor,
        leitura: LEITURAS[b.id][f.id], sinais: sinais, fortes: fortes, naoSei: naoSei, respondidas: n
      };
    });
    var geral = Math.round(eixos.reduce(function (s, e) { return s + e.indice; }, 0) / eixos.length);
    var riscoGeral = 100 - geral;
    var fg = faixa(riscoGeral);
    var ord = eixos.slice().sort(function (a, b) { return b.risco - a.risco; });   // do maior para o menor risco

    /* percepção (abertura) x retrato */
    var abertura = BLOCOS[0].perguntas.map(function (p) {
      var r = resp[p.id] || 'Não respondida';
      var e = eixos.filter(function (x) { return x.id === p.eixo; })[0];
      var contraste = null;
      if (r === 'Sim' && e && e.risco >= 61) contraste = 'Você respondeu que sim, mas a área ' + e.nome + ' ficou com risco alto (' + e.risco + ' de 100). Vale conferir se a percepção corresponde à estrutura.';
      if (r === 'Não' && e && e.risco <= 30) contraste = 'Você respondeu que não, mas a área ' + e.nome + ' ficou com risco baixo (' + e.risco + ' de 100). A estrutura pode estar melhor do que parece.';
      return { id: p.id, texto: p.texto, resposta: r, eixo: e ? e.nome : '', contraste: contraste };
    });

    return {
      versao: '2.1',
      geradoEm: new Date().toISOString(),
      nome: extra.nome || '', empresa: extra.empresa || '',
      geral: { indice: geral, risco: riscoGeral, faixa: fg.id, faixaNome: fg.nome, faixaCurta: fg.curto, acao: fg.acao, cor: fg.cor },
      eixos: eixos,
      atencao: ord.filter(function (e) { return e.risco > 30; }),
      alavanca: ord[ord.length - 1],
      ordem: ord.map(function (e) { return e.id; }),
      abertura: abertura,
      leadId: extra.leadId || null
    };
  }

  /* Respostas legíveis para o CRM (respostas jsonb, limite de 20 mil caracteres) */
  function respostasCRM(resp) {
    var o = {};
    BLOCOS.forEach(function (b) {
      b.perguntas.forEach(function (p) {
        var r = resp[p.id], txt;
        if (b.percepcao) txt = r || '—';
        else if (r === NA) txt = 'Não se aplica';
        else if (r === NS) txt = 'Não sei';
        else if (typeof r === 'number') txt = r + '/4 · ' + p.opcoes[r - 1];
        else txt = '—';
        o[b.nome + ' · ' + p.curta] = txt;
      });
    });
    return o;
  }
  function resumoCRM(a) {
    var o = { 'Risco geral': a.geral.risco + '/100 (' + a.geral.faixaNome + ')' };
    a.eixos.forEach(function (e) { o[e.nome] = 'risco ' + e.risco + '/100 (' + e.faixaNome + ')'; });
    o['Sinais principais'] = a.atencao.slice(0, 3).map(function (e) { return e.nome + ': ' + (e.sinais[0] ? e.sinais[0].curta : '—'); });
    return o;
  }

  root.D180 = { BLOCOS: BLOCOS, EIXOS: EIXOS, NA: NA, NS: NS, analisar: analisar, respostasCRM: respostasCRM, resumoCRM: resumoCRM, faixa: faixa };
  if (typeof module !== 'undefined') module.exports = root.D180;
})(typeof window !== 'undefined' ? window : globalThis);
