import type { TrailPreset } from "./types";

// Roteiro de lei seca para o concurso de Auditor Federal de Finanças e Controle da CGU
// (Edital nº 1 – CGU – AFFC, de 8/10/2026, Cebraspe; provas objetivas e discursiva em 13/12/2026).
//
// O edital é conceitual: cita poucas leis pelo número (Lei 12.813/2013, arts. 3º a 5º, 8º e 10;
// Lei 9.784/1999, arts. 18 a 21; LAI e LGPD), mas cada tópico de "Direito público aplicado, controle
// e responsabilização", "Transparência, ouvidoria e participação", "Governança, riscos e integridade",
// "Finanças públicas" e "Auditoria de contratações" corresponde a um bloco de legislação. Os trechos
// abaixo foram escolhidos para cobrir esses tópicos em 12 dias, com cerca de 1 hora de leitura por dia.
//
// Os conceitos e os itens certo/errado foram redigidos para o Legis a partir do texto legal; não
// reproduzem material de cursos.

export const CGU_AFFC_2026: TrailPreset = {
  slug: "cgu-affc-2026",
  title: "Especial CGU · Auditor Federal de Finanças e Controle",
  subtitle: "Lei seca do edital em 12 dias, com conceitos e itens no estilo Cebraspe",
  examDate: "2026-12-13",
  examLabel: "Provas objetivas e discursiva em 13/12/2026 (domingo)",
  pace: "normal",
  intro:
    "O edital da CGU cobra a lei pelo que ela resolve na prática: quem controla, quem apura, quem pune, o que é público e o que é protegido. Por isso a trilha segue a ordem do ciclo de controle: primeiro a arquitetura (controle externo e interno), depois os princípios e o processo, a transparência e a proteção de dados, e por fim a responsabilização de servidores, de empresas e as contratações. Cada dia traz o trecho exato da lei, os conceitos do edital que ele sustenta e alguns itens certo/errado para treinar o olhar da banca.",
  highlightsLabel: "destaque do seu material comentado",
  editalArticles: {
    "LEI-12813-2013": ["3", "4", "5", "8", "10"],
    "LEI-9784-1999": ["18", "19", "20", "21"],
  },
  // Artigos sinalizados como de maior incidência em provas no material comentado que você enviou
  // (Legislação 360: Legislação Administrativa 2026.3 e CF e Legislação Extravagante 2026.1).
  // Só os números dos artigos são usados aqui; os comentários do material não são copiados.
  highlights: {
    "CF-1988": ["1", "2", "3", "4", "5", "37", "38", "39", "40", "41", "70", "71", "73", "74", "163", "165", "166", "167", "167-B", "167-F", "168", "169", "173"],
    "LEI-9784-1999": ["2", "4", "6", "9", "12", "13", "15", "18", "20", "24", "29", "31", "42", "49-A", "49-B", "49-F", "50", "51", "53", "54", "56", "64-A", "69-A"],
    "LEI-8112-1990": ["116", "117", "120", "122", "123", "124", "126", "127", "129", "130", "131", "132", "133", "135", "137", "141", "142", "145", "146", "149", "151", "152", "167", "174"],
    "LEI-8429-1992": ["1", "2", "3", "7", "8", "8-A", "9", "10", "11", "12", "13", "16", "17", "17-B", "17-C", "18", "18-A", "21", "23"],
    "LEI-14133-2021": ["5", "11", "18", "72", "74", "75", "155", "156", "160", "163", "169"],
    "LEI-13460-2017": ["2", "4", "5", "6", "7", "12", "13", "18", "23"],
    "DEC-9492-2018": ["3", "5", "10", "11", "12", "13", "16", "22", "23"],
    "LEI-13303-2016": ["1", "2", "3", "4", "6", "8", "11", "12", "13", "14", "15", "16", "18"],
    "LEI-12846-2013": ["1", "2", "3", "4", "5", "6", "7", "8", "10", "13", "14", "16", "19", "21", "25", "28"],
    "LEI-12527-2011": ["1", "2", "3", "4", "6", "7", "8-A", "10", "11", "12", "13", "15", "16", "17", "18", "21", "23", "24", "25", "27", "29", "31", "32", "33", "34", "35"],
  },
  days: [
    // ——————————————————————————— DIA 1 ———————————————————————————
    {
      date: "2026-12-01",
      kind: "leitura",
      title: "A arquitetura do controle: TCU, controle interno e o lugar da CGU",
      edital: [
        "Complementares · Direito público aplicado, item 3 (funções de controle; inserção da CGU; complementaridade com o TCU)",
        "Complementares · Auditoria governamental e atuação integrada da CGU, item 1",
        "Específicos · Auditoria governamental: avaliação, consultoria e apuração, item 1.5",
      ],
      readings: [
        { norm: "CF-1988", from: "70", to: "75" },
        { norm: "LEI-10180-2001", from: "19", to: "24" },
        { norm: "DEC-3591-2000" },
        { norm: "DEC-5480-2005" },
      ],
      concepts: [
        {
          title: "Controle externo, interno e social",
          text: "A Constituição divide a fiscalização contábil, financeira, orçamentária, operacional e patrimonial em dois sistemas: o controle externo, titularizado pelo Congresso Nacional com o auxílio do TCU, e o sistema de controle interno de cada Poder. O controle social é exercido pelo cidadão, por partidos, associações e sindicatos, que podem denunciar irregularidades ao TCU (art. 74, § 2º).\n\nOs parâmetros da fiscalização são legalidade, legitimidade e economicidade, além da aplicação das subvenções e da renúncia de receitas. Presta contas qualquer pessoa, física ou jurídica, pública ou privada, que utilize, arrecade, guarde, gerencie ou administre dinheiros, bens e valores públicos.",
          base: "CF, arts. 70 e 74",
        },
        {
          title: "Finalidades do controle interno (as quatro do art. 74)",
          text: "1) avaliar o cumprimento das metas do PPA e a execução dos programas e orçamentos; 2) comprovar a legalidade e avaliar os resultados, quanto à eficácia e eficiência, da gestão orçamentária, financeira e patrimonial, inclusive da aplicação de recursos por entidades privadas; 3) controlar operações de crédito, avais, garantias, direitos e haveres; 4) apoiar o controle externo.\n\nA mesma lista se repete na Lei 10.180/2001 (art. 20) e no Decreto 3.591/2000 (art. 2º). Se o responsável pelo controle interno souber de irregularidade e não der ciência ao TCU, responde solidariamente.",
          base: "CF, art. 74, I a IV e § 1º; Lei 10.180/2001, art. 20",
        },
        {
          title: "TCU: o que ele julga e o que ele só aprecia",
          text: "As contas anuais do Presidente da República são apreciadas mediante parecer prévio (em 60 dias do recebimento); quem julga é o Congresso. Já as contas dos administradores e demais responsáveis por dinheiros públicos são julgadas pelo próprio TCU.\n\nAto ilegal: o TCU assina prazo e, se não atendido, susta o ato. Contrato: a sustação é do Congresso; se em 90 dias nem o Congresso nem o Executivo agirem, o TCU decide. Decisões do TCU que imputem débito ou multa têm eficácia de título executivo.",
          base: "CF, art. 71, I, II, IX, X e §§ 1º a 3º",
        },
        {
          title: "Quem é o órgão central do controle interno do Executivo federal",
          text: "Pegadinha clássica. A Lei 10.180/2001 (art. 22) ainda diz que o órgão central é a Secretaria Federal de Controle Interno. O Decreto 3.591/2000, com a redação atual, diz que o órgão central é a Controladoria-Geral da União, e que a SFC desempenha as funções operacionais do órgão central. Os órgãos setoriais (Casa Civil, AGU, Relações Exteriores e Defesa) ficam sob orientação normativa e supervisão técnica do órgão central, sem deixar de estar subordinados ao ministério em que estão.",
          base: "Lei 10.180/2001, art. 22; Decreto 3.591/2000, art. 8º",
        },
        {
          title: "Avaliação, consultoria e apuração",
          text: "São as três formas de atuação da auditoria interna governamental. Avaliação é a opinião independente sobre governança, riscos, controles e resultados, com base em critérios e evidências. Consultoria é assessoramento pactuado com o gestor (objetivos, escopo e produto combinados), sem que o auditor assuma responsabilidade de gestão. Apuração é o exame de atos e fatos com indícios de ilegalidade ou irregularidade na aplicação de recursos federais, competência própria do sistema de controle interno (Lei 10.180, art. 24, VII).\n\nApurar no controle interno não é o mesmo que investigar no correcional nem que punir: a auditoria reúne elementos e comunica às instâncias competentes; quem instaura sindicância, PAD ou PAR é a área correcional.",
          base: "Lei 10.180/2001, art. 24; Decreto 5.480/2005, art. 1º",
        },
        {
          title: "Sistema de Correição",
          text: "Organiza as atividades de prevenção e apuração de irregularidades no Executivo federal. O órgão central é a CGU, por meio da Corregedoria-Geral da União; as unidades setoriais são as corregedorias dos órgãos e entidades. Instrumentos: investigação preliminar, inspeção, sindicância, processo administrativo geral e PAD.\n\nA CGU pode instaurar ou avocar procedimentos quando o órgão de origem não tiver condições, pela complexidade e relevância da matéria, pela autoridade envolvida ou quando houver servidores de mais de um órgão, e pode requisitar para reexame processos julgados há menos de cinco anos.",
          base: "Decreto 5.480/2005, arts. 1º, 2º e 4º",
        },
        {
          title: "As três linhas",
          text: "No modelo do IIA, a primeira linha é a gestão, dona dos riscos e dos controles do dia a dia; a segunda são as funções de apoio (riscos, conformidade, controles internos de gestão); a terceira é a auditoria interna, com avaliação e assessoria independentes ao órgão de governança. Atenção: a Lei 14.133 usa a expressão “linhas de defesa” com outra composição, que você verá no dia 10.",
        },
      ],
      ce: [
        {
          stmt: "Compete ao TCU julgar as contas prestadas anualmente pelo Presidente da República.",
          ok: false,
          why: "O TCU apenas aprecia, mediante parecer prévio. O julgamento é do Congresso Nacional (CF, arts. 49, IX, e 71, I).",
        },
        {
          stmt: "Os responsáveis pelo controle interno que tomarem conhecimento de irregularidade e não derem ciência ao TCU respondem solidariamente.",
          ok: true,
          why: "Texto do art. 74, § 1º, da CF.",
        },
        {
          stmt: "No caso de contrato, a sustação é adotada diretamente pelo TCU, que comunicará a decisão ao Congresso Nacional.",
          ok: false,
          why: "Para contratos, a sustação cabe ao Congresso; o TCU só decide se, em 90 dias, Congresso e Executivo não efetivarem as medidas (art. 71, §§ 1º e 2º).",
        },
      ],
    },

    // ——————————————————————————— DIA 2 ———————————————————————————
    {
      date: "2026-12-02",
      kind: "leitura",
      title: "Ordem constitucional, administração pública e decisão com consequências",
      edital: [
        "Básicos · Estado, democracia e direitos, item 4 (fundamentos e objetivos da República; direitos; princípios da administração)",
        "Complementares · Direito público aplicado, item 1 (competência, motivação, proporcionalidade, consequências e segurança jurídica)",
        "Específicos · Integridade, transparência e responsabilização, item 1.3",
      ],
      readings: [
        { norm: "CF-1988", from: "1", to: "5" },
        { norm: "CF-1988", from: "37", to: "41" },
        { norm: "DL-4657-1942", from: "20", to: "30" },
      ],
      concepts: [
        {
          title: "Fundamentos x objetivos da República",
          text: "Fundamentos (art. 1º) são o que a República já é: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa e pluralismo político. Objetivos (art. 3º) são o que ela busca, e por isso começam por verbo: construir uma sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; promover o bem de todos, sem preconceitos.\n\nA banca costuma trocar um pelo outro. Dica: se a frase tem verbo de ação, é objetivo.",
          base: "CF, arts. 1º e 3º",
        },
        {
          title: "Princípios expressos da administração (LIMPE) e seus desdobramentos",
          text: "Legalidade, impessoalidade, moralidade, publicidade e eficiência valem para todos os Poderes e esferas. A publicidade de atos e campanhas deve ter caráter educativo, informativo ou de orientação social, sem nomes, símbolos ou imagens que caracterizem promoção pessoal (§ 1º).\n\nO § 16 do art. 37 obriga os órgãos e entidades a avaliar as políticas públicas, divulgando o objeto e os resultados: é a base constitucional do tópico de avaliação de políticas do edital.",
          base: "CF, art. 37, caput, § 1º e § 16",
        },
        {
          title: "Improbidade e responsabilidade civil do Estado na Constituição",
          text: "O § 4º do art. 37 lista as consequências da improbidade: suspensão dos direitos políticos, perda da função pública, indisponibilidade dos bens e ressarcimento ao erário, sem prejuízo da ação penal. O § 6º fixa a responsabilidade objetiva das pessoas jurídicas de direito público e das privadas prestadoras de serviço público pelos danos que seus agentes causarem a terceiros, com direito de regresso contra o agente que agiu com dolo ou culpa.",
          base: "CF, art. 37, §§ 4º a 6º",
        },
        {
          title: "Estabilidade",
          text: "O servidor nomeado para cargo efetivo em virtude de concurso adquire estabilidade após três anos de efetivo exercício, condicionada à avaliação especial de desempenho por comissão. O estável só perde o cargo por sentença judicial transitada em julgado, por processo administrativo com ampla defesa ou por avaliação periódica de desempenho, na forma de lei complementar.",
          base: "CF, art. 41",
        },
        {
          title: "LINDB e a decisão administrativa (arts. 20 a 30)",
          text: "É o coração do item 1 de Direito público aplicado. Não se decide com base em valores jurídicos abstratos sem considerar as consequências práticas, e a motivação deve demonstrar a necessidade e a adequação da medida, inclusive diante das alternativas (art. 20). Ao invalidar ato ou contrato, a decisão indica as consequências jurídicas e administrativas (art. 21).\n\nNa interpretação de normas de gestão pública, consideram-se os obstáculos e as dificuldades reais do gestor (art. 22). O agente público responde pessoalmente por suas decisões ou opiniões técnicas apenas em caso de dolo ou erro grosseiro (art. 28). Há ainda o regime de transição para nova interpretação (art. 23) e o compromisso com os interessados para eliminar incerteza jurídica (art. 26).",
          base: "Decreto-Lei 4.657/1942 (LINDB), arts. 20 a 30",
        },
        {
          title: "Proporcionalidade e motivação",
          text: "Proporcionalidade se decompõe em adequação (o meio alcança o fim), necessidade (não há meio menos gravoso igualmente eficaz) e proporcionalidade em sentido estrito (o benefício compensa o sacrifício). Motivação é a exposição dos fatos e fundamentos jurídicos da decisão; sem ela não há como controlar a proporcionalidade. O edital pede exatamente essa leitura aplicada: resposta de controle proporcional ao risco e à capacidade do órgão.",
        },
      ],
      ce: [
        {
          stmt: "Erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais é fundamento da República Federativa do Brasil.",
          ok: false,
          why: "É objetivo fundamental (art. 3º, III), não fundamento (art. 1º).",
        },
        {
          stmt: "Segundo a LINDB, o agente público responde pessoalmente por suas decisões ou opiniões técnicas em caso de dolo ou erro grosseiro.",
          ok: true,
          why: "Literal do art. 28 da LINDB.",
        },
        {
          stmt: "A responsabilidade objetiva do Estado alcança o agente causador do dano, que responde perante a vítima independentemente de culpa.",
          ok: false,
          why: "A vítima aciona a pessoa jurídica (responsabilidade objetiva); o agente responde apenas em regresso e se tiver agido com dolo ou culpa (art. 37, § 6º).",
        },
      ],
    },

    // ——————————————————————————— DIA 3 ———————————————————————————
    {
      date: "2026-12-03",
      kind: "leitura",
      title: "Orçamento, execução da despesa e responsabilidade fiscal",
      edital: [
        "Básicos · Administração pública e políticas públicas, item 4 (PPA, LDO e LOA)",
        "Específicos · Finanças públicas, orçamento e contabilidade pública, itens 1.2, 2 e 3",
        "Básicos · Estado e modelos de desenvolvimento, item 9.4 (fundamentos constitucionais da atuação econômica do Estado)",
      ],
      readings: [
        { norm: "CF-1988", from: "163", to: "169" },
        { norm: "CF-1988", from: "173", to: "173" },
        { norm: "LEI-4320-1964", from: "35", to: "36" },
        { norm: "LEI-4320-1964", from: "58", to: "70" },
        { norm: "LC-101-2000", from: "1", to: "9" },
        { norm: "LC-101-2000", from: "48", to: "59" },
      ],
      concepts: [
        {
          title: "PPA, LDO e LOA",
          text: "O PPA estabelece, de forma regionalizada, diretrizes, objetivos e metas da administração para as despesas de capital e outras delas decorrentes e para os programas de duração continuada. A LDO traz as metas e prioridades, orienta a elaboração da LOA, dispõe sobre alterações na legislação tributária e a política das agências financeiras oficiais de fomento. A LOA compreende o orçamento fiscal, o de investimento das empresas em que a União detenha a maioria do capital com direito a voto e o da seguridade social.",
          base: "CF, art. 165",
        },
        {
          title: "Créditos adicionais e vedações orçamentárias",
          text: "Suplementares reforçam dotação existente; especiais atendem despesa sem dotação específica; ambos dependem de autorização legislativa e indicação de recursos. Extraordinários atendem despesas imprevisíveis e urgentes (guerra, comoção interna ou calamidade pública) e são abertos por medida provisória.\n\nEntre as vedações do art. 167: iniciar programa não incluído na LOA, realizar despesa que exceda os créditos, operações de crédito acima das despesas de capital (a chamada regra de ouro, salvo autorização por maioria absoluta) e vincular receita de impostos a órgão, fundo ou despesa, com as ressalvas constitucionais.",
          base: "CF, art. 167; Lei 4.320/1964, art. 41",
        },
        {
          title: "Empenho, liquidação e pagamento",
          text: "Empenho é o ato de autoridade competente que cria para o Estado obrigação de pagamento pendente ou não de implemento de condição, e é vedada despesa sem prévio empenho. Liquidação é a verificação do direito adquirido pelo credor com base nos títulos e documentos comprobatórios (o que se deve, a quem e quanto). Pagamento só ocorre após regular liquidação, por ordem de pagamento de autoridade competente.\n\nPara a auditoria, a liquidação é o ponto de checagem da conexão físico-financeira (o bem foi entregue? o serviço foi medido?).",
          base: "Lei 4.320/1964, arts. 58, 60, 62, 63 e 64",
        },
        {
          title: "Regime orçamentário e restos a pagar",
          text: "Pertencem ao exercício financeiro as receitas nele arrecadadas e as despesas nele legalmente empenhadas (regime misto). Restos a pagar são as despesas empenhadas e não pagas até 31 de dezembro: processados, quando já liquidadas, e não processados, quando ainda não.",
          base: "Lei 4.320/1964, arts. 35 e 36",
        },
        {
          title: "Gestão fiscal responsável e contingenciamento",
          text: "A LRF pressupõe ação planejada e transparente, prevenção de riscos e correção de desvios capazes de afetar o equilíbrio das contas, cumprimento de metas de resultado entre receitas e despesas e obediência a limites. Se, ao fim de um bimestre, a receita puder não comportar as metas de resultado primário ou nominal, os Poderes promovem limitação de empenho e movimentação financeira nos 30 dias seguintes.\n\nResultado primário: receitas menos despesas não financeiras (exclui juros). Resultado nominal: inclui os juros da dívida.",
          base: "LC 101/2000, arts. 1º, § 1º, e 9º",
        },
        {
          title: "Transparência fiscal e fiscalização",
          text: "São instrumentos de transparência: planos, orçamentos e LDO; prestações de contas e o parecer prévio; o RREO e o RGF, e suas versões simplificadas, com ampla divulgação inclusive em meio eletrônico e incentivo à participação popular. A fiscalização do cumprimento da LRF cabe ao Legislativo, diretamente ou com o tribunal de contas, ao sistema de controle interno de cada Poder e ao Ministério Público.",
          base: "LC 101/2000, arts. 48, 48-A, 49 e 59",
        },
        {
          title: "Atuação direta do Estado na economia",
          text: "A exploração direta de atividade econômica pelo Estado só é permitida quando necessária aos imperativos da segurança nacional ou a relevante interesse coletivo. A lei (hoje a Lei 13.303/2016) estabelece o estatuto jurídico das empresas públicas e sociedades de economia mista, com fiscalização pelo Estado e pela sociedade. Isso conecta com o tópico de governança das estatais (dia 10).",
          base: "CF, art. 173, caput e § 1º",
        },
      ],
      ce: [
        {
          stmt: "Os créditos extraordinários destinam-se a despesas imprevisíveis e urgentes, como as decorrentes de guerra, comoção interna ou calamidade pública.",
          ok: true,
          why: "CF, art. 167, § 3º.",
        },
        {
          stmt: "A liquidação consiste no ato emanado de autoridade competente que cria para o Estado obrigação de pagamento.",
          ok: false,
          why: "Essa é a definição de empenho (Lei 4.320, art. 58). Liquidação é a verificação do direito adquirido pelo credor (art. 63).",
        },
        {
          stmt: "Restos a pagar não processados correspondem a despesas empenhadas e ainda não liquidadas até o encerramento do exercício.",
          ok: true,
          why: "Lei 4.320, art. 36: distinguem-se as processadas (liquidadas) das não processadas.",
        },
      ],
    },

    // ——————————————————————————— DIA 4 ———————————————————————————
    {
      date: "2026-12-04",
      kind: "leitura",
      title: "Processo administrativo, imparcialidade e conflito de interesses",
      edital: [
        "Básicos · Ética pública, item 3 (Lei 12.813/2013, arts. 3º a 5º, 8º e 10; Lei 9.784/1999, arts. 18 a 21)",
        "Complementares · Direito público aplicado, itens 1 e 2 (dever de fundamentação; devido processo, contraditório, defesa e imparcialidade)",
        "Específicos · Integridade aplicada, item 4.4 (conflitos de interesses e exercício de atividade privada)",
      ],
      readings: [
        { norm: "LEI-9784-1999" },
        { norm: "LEI-12813-2013" },
        { norm: "DEC-6029-2007" },
      ],
      concepts: [
        {
          title: "Impedimento x suspeição (cobrança nominal do edital)",
          text: "Impedimento (art. 18) é objetivo e gera presunção absoluta de parcialidade: interesse direto ou indireto na matéria; ter participado ou vir a participar como perito, testemunha ou representante (ou se isso ocorrer com cônjuge, companheiro ou parente até o 3º grau); estar litigando com o interessado ou seu cônjuge. Quem incorre em impedimento deve comunicar o fato e abster-se; a omissão é falta grave para efeitos disciplinares (art. 19).\n\nSuspeição (art. 20) é subjetiva: amizade íntima ou inimizade notória com interessados ou seus cônjuges, companheiros, parentes e afins até o 3º grau. Pode ser arguida; o indeferimento admite recurso sem efeito suspensivo (art. 21).",
          base: "Lei 9.784/1999, arts. 18 a 21",
        },
        {
          title: "Prazos da Lei 9.784 que a banca adora",
          text: "Decisão: até 30 dias após concluída a instrução, prorrogável por igual período motivadamente (art. 49). Recurso: 10 dias da ciência (art. 59), decidido em 30 dias, prorrogáveis; tramita por no máximo três instâncias (art. 57). Anulação de atos favoráveis ao destinatário: decai em 5 anos, salvo má-fé (art. 54). Atos do interessado: em regra, 5 dias, prorrogáveis até o dobro (art. 24).",
          base: "Lei 9.784/1999, arts. 24, 49, 54, 57 e 59",
        },
        {
          title: "Delegação e avocação",
          text: "A competência é irrenunciável, mas pode ser delegada em parte, inclusive a órgão não subordinado hierarquicamente. Não podem ser delegados: a edição de atos normativos, a decisão de recursos administrativos e as matérias de competência exclusiva. A avocação temporária é excepcional e exige motivos relevantes devidamente justificados.",
          base: "Lei 9.784/1999, arts. 11 a 15",
        },
        {
          title: "Recurso, revisão e reformatio in pejus",
          text: "No recurso, a decisão pode ser agravada, mas o recorrente deve ser cientificado para formular alegações antes (art. 64, parágrafo único). Na revisão de processo sancionador, a qualquer tempo, diante de fatos novos ou circunstâncias relevantes, não pode haver agravamento da sanção (art. 65).",
          base: "Lei 9.784/1999, arts. 64 e 65",
        },
        {
          title: "Conflito de interesses e informação privilegiada",
          text: "Conflito de interesses é a situação gerada pelo confronto entre interesses públicos e privados que possa comprometer o interesse coletivo ou influenciar, de maneira imprópria, o desempenho da função pública. Informação privilegiada é a que diz respeito a assuntos sigilosos ou relevantes ao processo de decisão, com repercussão econômica ou financeira, e que não seja de amplo conhecimento público (art. 3º).\n\nO ocupante de cargo deve agir de modo a prevenir ou impedir o conflito e, em caso de dúvida, consultar a Comissão de Ética Pública ou a CGU (art. 4º). A configuração independe de lesão ao patrimônio público ou de ganho do agente (art. 4º, § 2º). O art. 5º lista as hipóteses durante o exercício (ex.: atividade que implique prestação de serviços a quem tenha interesse em decisão do agente; atuar como procurador junto à administração; receber presente de quem tenha interesse).",
          base: "Lei 12.813/2013, arts. 3º a 5º",
        },
        {
          title: "Quarentena e quem decide (CEP x CGU)",
          text: "Depois de deixar o cargo, é sempre vedado usar informação privilegiada; e por 6 meses, salvo autorização, é vedado, por exemplo, prestar serviço a quem se relacionou relevantemente com o agente ou intervir em favor de interesse privado no órgão em que atuou (art. 6º).\n\nA Comissão de Ética Pública cuida dos agentes dos incisos I a IV do art. 2º (ministros, natureza especial, cúpula de autarquias, fundações e estatais e cargos de nível mais alto); a CGU, dos demais (art. 8º, parágrafo único). O art. 10 estende os arts. 4º e 5º e o inciso I do art. 6º (uso de informação privilegiada a qualquer tempo) a todos os agentes públicos do Executivo federal; a quarentena de 6 meses (art. 6º, II) não entra nessa extensão.",
          base: "Lei 12.813/2013, arts. 6º, 8º e 10",
        },
        {
          title: "Sistema de Gestão da Ética",
          text: "O Decreto 6.029/2007 integra a Comissão de Ética Pública, as comissões de ética de cada órgão e as demais instâncias. A apuração ética é distinta da disciplinar: a sanção típica da comissão de ética é a censura (Código de Ética do Decreto 1.171/1994), e o caso pode ser encaminhado à corregedoria quando houver indício de infração disciplinar.",
          base: "Decreto 6.029/2007",
        },
      ],
      ce: [
        {
          stmt: "É impedido de atuar no processo administrativo o servidor que tenha amizade íntima com o interessado.",
          ok: false,
          why: "Amizade íntima é hipótese de suspeição (art. 20), não de impedimento (art. 18).",
        },
        {
          stmt: "A ocorrência de conflito de interesses independe da existência de lesão ao patrimônio público e do recebimento de qualquer ganho pelo agente.",
          ok: true,
          why: "Lei 12.813/2013, art. 4º, § 2º.",
        },
        {
          stmt: "A decisão de recurso administrativo pode ser objeto de delegação, desde que publicada no meio oficial.",
          ok: false,
          why: "Decisão de recursos administrativos é indelegável (Lei 9.784, art. 13, II).",
        },
      ],
    },

    // ——————————————————————————— DIA 5 ———————————————————————————
    {
      date: "2026-12-05",
      kind: "leitura",
      title: "Acesso à informação, ouvidoria e direitos do usuário",
      edital: [
        "Complementares · Transparência, ouvidoria e participação social, itens 1, 3 e 4",
        "Específicos · Integridade aplicada, item 2 (pedidos e recursos de acesso; informação classificada; manifestações de usuários)",
      ],
      readings: [
        { norm: "LEI-12527-2011" },
        { norm: "LEI-13460-2017" },
        { norm: "DEC-9492-2018" },
      ],
      concepts: [
        {
          title: "Transparência ativa x passiva",
          text: "Ativa é a divulgação por iniciativa do próprio órgão, independentemente de pedido, em local de fácil acesso e obrigatoriamente na internet (art. 8º); municípios com até 10 mil habitantes estão dispensados da divulgação obrigatória na internet. Passiva é a resposta a pedidos: qualquer interessado pode pedir, com identificação, e são vedadas exigências relativas aos motivos do pedido (art. 10).\n\nPublicidade é a regra e sigilo, a exceção (art. 3º, I). Toda restrição precisa ser motivada.",
          base: "Lei 12.527/2011, arts. 3º, 8º e 10",
        },
        {
          title: "Prazos do pedido e do recurso",
          text: "Acesso imediato à informação disponível; não sendo possível, até 20 dias, prorrogáveis por mais 10 com justificativa (art. 11). Negado o acesso, recurso em 10 dias à autoridade hierarquicamente superior, que decide em 5 dias (art. 15). No Executivo federal, mantida a negativa, cabe recurso à CGU (art. 16) e, depois, à Comissão Mista de Reavaliação de Informações (art. 35).",
          base: "Lei 12.527/2011, arts. 11, 15, 16 e 35",
        },
        {
          title: "Informação classificada, sigilo legal, informação pessoal e documento preparatório",
          text: "São quatro coisas diferentes, e o edital pede a distinção. Classificada é a imprescindível à segurança da sociedade ou do Estado, em grau ultrassecreto (25 anos), secreto (15) ou reservado (5), contados da produção (art. 24). Sigilos previstos em outras leis (fiscal, bancário, comercial, de justiça) continuam valendo (art. 22).\n\nInformação pessoal é a relativa à pessoa natural identificada ou identificável; a referente à intimidade, vida privada, honra e imagem tem acesso restrito por até 100 anos, salvo consentimento ou hipóteses legais (art. 31). Documento preparatório é o que fundamenta decisão ainda não tomada; o acesso fica assegurado a partir da edição do ato decisório (art. 7º, § 3º).",
          base: "Lei 12.527/2011, arts. 4º, 7º, 22, 24 e 31",
        },
        {
          title: "Acesso parcial",
          text: "Quando só parte da informação é sigilosa, é garantido o acesso à parte não sigilosa, por certidão, extrato ou cópia com ocultação da parte protegida (o tarjamento). Negar o documento inteiro por causa de um trecho é erro.",
          base: "Lei 12.527/2011, art. 7º, § 2º",
        },
        {
          title: "Ouvidoria: manifestações e prazos",
          text: "As manifestações do usuário (reclamação, denúncia, sugestão, elogio e solicitação de providências) são dirigidas à ouvidoria, com identificação do requerente, sem exigências que inviabilizem a manifestação e sem pedir os motivos. A identificação do requerente é informação pessoal protegida (art. 10, § 7º). A ouvidoria encaminha a decisão final em 30 dias, prorrogáveis uma vez por igual período (art. 16).\n\nA ouvidoria acolhe, analisa e encaminha; não apura nem decide a responsabilidade. É a distinção que o edital repete: receber um relato, apurar fatos e decidir sobre responsabilidade.",
          base: "Lei 13.460/2017, arts. 10, 13 e 16",
        },
        {
          title: "Participação: Carta de Serviços e conselhos de usuários",
          text: "Cada órgão divulga a Carta de Serviços ao Usuário, com os serviços prestados, requisitos, prazos e formas de acesso (art. 7º). Os conselhos de usuários acompanham a prestação dos serviços, participam da avaliação e propõem melhorias; têm caráter consultivo (arts. 18 a 22). A recorrência de manifestações é sinal de problema no serviço, e a ausência delas pode ser subnotificação, não ausência de problema.",
          base: "Lei 13.460/2017, arts. 7º e 18 a 22",
        },
        {
          title: "Sistema de Ouvidoria do Executivo federal (SisOuv)",
          text: "O Decreto 9.492/2018 organiza as ouvidorias federais em sistema, com a CGU como órgão central (por meio da Ouvidoria-Geral da União) e as ouvidorias dos órgãos como unidades setoriais. Ele regulamenta o tratamento das manifestações, inclusive a denúncia, e recebeu do Decreto 10.153/2019 as regras de proteção ao denunciante que você lê amanhã.",
          base: "Decreto 9.492/2018",
        },
      ],
      ce: [
        {
          stmt: "O pedido de acesso à informação deve conter a identificação do requerente e a especificação da informação requerida, sendo vedadas exigências relativas aos motivos da solicitação.",
          ok: true,
          why: "LAI, art. 10, caput e § 3º.",
        },
        {
          stmt: "A informação classificada como secreta tem prazo máximo de restrição de 25 anos.",
          ok: false,
          why: "25 anos é a ultrassecreta; secreta, 15; reservada, 5 (art. 24, § 1º).",
        },
        {
          stmt: "Se parte do documento for sigilosa, o órgão deve negar o acesso integral, para preservar o sigilo.",
          ok: false,
          why: "É assegurado o acesso à parte não sigilosa, com ocultação da parte protegida (art. 7º, § 2º).",
        },
      ],
    },

    // ——————————————————————————— DIA 6 ———————————————————————————
    {
      date: "2026-12-06",
      kind: "leitura",
      title: "Dados pessoais, proteção do denunciante, assédio e integridade pública",
      edital: [
        "Complementares · Transparência e proteção de dados, item 2 (dados pessoais e sensíveis; anonimização e reidentificação)",
        "Específicos · Integridade aplicada, itens 2.1, 3 e 4.5 (LAI e LGPD; proteção do denunciante; assédio e discriminação)",
        "Complementares · Governança, riscos e integridade, item 3 (integridade pública)",
      ],
      readings: [
        { norm: "LEI-13709-2018", from: "1", to: "23" },
        { norm: "LEI-13608-2018", from: "4-A", to: "4-C" },
        { norm: "DEC-10153-2019" },
        { norm: "LEI-14540-2023" },
        { norm: "DEC-11529-2023" },
      ],
      concepts: [
        {
          title: "Dado pessoal, sensível, anonimizado e pseudonimizado",
          text: "Dado pessoal é a informação relacionada a pessoa natural identificada ou identificável. Sensível é o dado sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou organização religiosa, filosófica ou política, saúde ou vida sexual, genético ou biométrico (art. 5º, II).\n\nDado anonimizado não é dado pessoal, salvo quando o processo puder ser revertido com esforços razoáveis (art. 12): é aí que entra o risco de reidentificação, por cruzamento com outras bases. Pseudonimização é a troca do identificador por um código que só quem tem a chave consegue associar à pessoa; o dado continua pessoal (art. 13, § 4º).",
          base: "Lei 13.709/2018, arts. 5º, 12 e 13",
        },
        {
          title: "Bases legais no setor público",
          text: "O consentimento é só uma das dez bases do art. 7º e não é a base típica da administração. O poder público trata dados para cumprir obrigação legal ou regulatória e para executar políticas públicas previstas em lei ou contrato, sempre para atender sua finalidade pública e executar competências legais (art. 23). Os princípios do art. 6º (finalidade, adequação, necessidade, transparência, segurança, prevenção, não discriminação, responsabilização) continuam valendo.",
          base: "Lei 13.709/2018, arts. 6º, 7º e 23",
        },
        {
          title: "LAI e LGPD juntas",
          text: "A LGPD não revogou a LAI. Publicidade continua sendo a regra; a proteção recai sobre a informação pessoal, não sobre o documento inteiro. Na prática: divulga-se o que é de interesse público (ex.: remuneração de servidor, contratos, pagamentos), tarjam-se os dados pessoais que não interessam ao controle (CPF completo, endereço, saúde) e avalia-se o risco de reidentificação antes de abrir bases em formato aberto.",
          base: "Lei 12.527/2011, art. 31; Lei 13.709/2018, art. 23",
        },
        {
          title: "Proteção do denunciante",
          text: "O informante tem direito à preservação da identidade, que só é revelada por relevante interesse público ou interesse concreto para a apuração, e apenas com comunicação prévia e concordância formal dele (Lei 13.608, art. 4º-B). Retaliação é falta disciplinar grave, sujeita à demissão a bem do serviço público; o dano material é ressarcido em dobro, e pode haver recompensa de até 5% do valor recuperado (art. 4º-C).\n\nNo Executivo federal, o Decreto 10.153/2019 manda preservar os elementos de identificação desde o recebimento da denúncia, com pseudonimização quando ela segue para a área de apuração e acesso restrito a quem precisa conhecer.",
          base: "Lei 13.608/2018, arts. 4º-A a 4º-C; Decreto 10.153/2019",
        },
        {
          title: "Assédio: acolher, proteger, apurar",
          text: "A Lei 14.540/2023 instituiu o programa de prevenção e enfrentamento do assédio sexual e de outros crimes contra a dignidade sexual na administração pública, com capacitação, divulgação de canais e acolhimento da vítima. O edital insiste em separar três momentos: acolhimento (escuta sem revitimização e sem pré-julgamento), medidas de proteção (afastar o risco de retaliação ou de novo contato) e apuração (correcional, com contraditório e defesa). Quem acolhe não decide a culpa.",
          base: "Lei 14.540/2023",
        },
        {
          title: "Sistema de Integridade, Transparência e Acesso à Informação (Sitai)",
          text: "O Decreto 11.529/2023 organiza em sistema as unidades de integridade da administração federal, com a CGU como órgão central, e define a política de transparência e acesso à informação: transparência ativa, o Portal da Transparência (mantido pela CGU) e o Portal Brasileiro de Dados Abertos. Programa de integridade é o conjunto de princípios, normas, procedimentos e mecanismos de prevenção, detecção e remediação de corrupção, fraude, irregularidades e desvios éticos e de conduta; o plano de integridade organiza essas medidas por período e é aprovado pela autoridade máxima. Na administração direta, as unidades setoriais do Sitai são as assessorias especiais de controle interno (art. 5º, § 1º).",
          base: "Decreto 11.529/2023",
        },
      ],
      ce: [
        {
          stmt: "Dados referentes à filiação a sindicato são considerados dados pessoais sensíveis.",
          ok: true,
          why: "LGPD, art. 5º, II.",
        },
        {
          stmt: "No setor público, o consentimento do titular é condição indispensável para o tratamento de dados pessoais.",
          ok: false,
          why: "A administração trata dados com base no cumprimento de obrigação legal e na execução de políticas públicas (arts. 7º, II e III, e 23), sem depender de consentimento.",
        },
        {
          stmt: "A identidade do informante poderá ser revelada em caso de relevante interesse público, independentemente de sua concordância.",
          ok: false,
          why: "A revelação exige comunicação prévia e concordância formal do informante (Lei 13.608, art. 4º-B, parágrafo único).",
        },
      ],
    },

    // ——————————————————————————— DIA 7 ———————————————————————————
    {
      date: "2026-12-07",
      kind: "questionario",
      title: "Questionário da primeira semana",
      edital: ["Revisão ativa dos dias 1 a 6"],
      readings: [],
      reviewOf: [1, 2, 3, 4, 5, 6],
      concepts: [
        {
          title: "Como usar este dia",
          text: "As 10 questões saem do texto oficial que você leu nos dias 1 a 6. Depois de responder, volte aos artigos errados e releia os itens certo/errado de cada dia: a banca costuma repetir as mesmas trocas (fundamento x objetivo, apreciar x julgar, impedimento x suspeição, secreta x ultrassecreta).",
        },
      ],
    },

    // ——————————————————————————— DIA 8 ———————————————————————————
    {
      date: "2026-12-08",
      kind: "leitura",
      title: "Responsabilização de empresas: Lei Anticorrupção, PAR e leniência",
      edital: [
        "Específicos · Integridade aplicada, itens 5 e 6 (admissibilidade; responsabilidade objetiva da PJ; PAR; dosimetria; leniência)",
        "Complementares · Governança, riscos e integridade, item 4 (integridade privada: existência, implementação e efetividade)",
        "Complementares · Direito público aplicado, item 4.2",
      ],
      readings: [
        { norm: "LEI-12846-2013" },
        { norm: "DEC-11129-2022", from: "1", to: "57" },
      ],
      concepts: [
        {
          title: "Responsabilidade objetiva da pessoa jurídica",
          text: "A empresa responde objetivamente, nas esferas administrativa e civil, pelos atos lesivos praticados em seu interesse ou benefício, exclusivo ou não (art. 2º). Basta o ato lesivo e o interesse ou benefício; não se discute culpa da empresa. Os dirigentes respondem na medida da sua culpabilidade, e a responsabilização da empresa independe da deles (art. 3º).",
          base: "Lei 12.846/2013, arts. 1º a 3º",
        },
        {
          title: "Sanções administrativas e judiciais",
          text: "Administrativas: multa de 0,1% a 20% do faturamento bruto do exercício anterior à instauração, nunca inferior à vantagem auferida (ou de R$ 6 mil a R$ 60 milhões se não houver como usar o faturamento), e publicação extraordinária da decisão (art. 6º). Judiciais: perdimento de bens, suspensão ou interdição parcial de atividades, dissolução compulsória e proibição de receber incentivos e empréstimos públicos de 1 a 5 anos (art. 19). Nenhuma sanção afasta o dever de reparar integralmente o dano.",
          base: "Lei 12.846/2013, arts. 6º e 19",
        },
        {
          title: "Dosimetria e programa de integridade",
          text: "O art. 7º lista o que pesa na sanção: gravidade, vantagem, consumação, grau de lesão, efeito negativo, situação econômica, cooperação, valor dos contratos e a existência de mecanismos internos de integridade. No Decreto 11.129, a multa é calculada somando e subtraindo percentuais sobre o faturamento (agravantes e atenuantes) e o programa de integridade efetivo é atenuante.\n\nO edital pede a diferença entre existência documental (o código está no papel), implementação (as rotinas acontecem) e efetividade (o programa preveniu ou detectou o ato lesivo). O art. 57 do Decreto traz os 15 parâmetros de avaliação, a começar pelo comprometimento da alta direção.",
          base: "Lei 12.846/2013, art. 7º; Decreto 11.129/2022, arts. 20 a 27, 56 e 57",
        },
        {
          title: "Admissibilidade, investigação preliminar e PAR",
          text: "Ao saber de possível ato lesivo, a corregedoria faz o juízo de admissibilidade: abre investigação preliminar (sigilosa e não punitiva, para buscar indícios de autoria e materialidade), recomenda a instauração de PAR ou o arquivamento (Decreto, art. 3º).\n\nO PAR é instaurado pela autoridade máxima do órgão ou entidade, com delegação vedada a subdelegação; no Executivo federal, a CGU tem competência concorrente e pode avocar (Lei, art. 8º). É conduzido por comissão de dois ou mais servidores estáveis, com prazo de 180 dias prorrogável, e a empresa tem 30 dias para defesa (arts. 10 e 11).",
          base: "Lei 12.846/2013, arts. 8º a 15; Decreto 11.129/2022, arts. 3º a 18",
        },
        {
          title: "Acordo de leniência",
          text: "Requisitos cumulativos: a empresa é a primeira a manifestar interesse, cessa o envolvimento e admite a participação, cooperando plena e permanentemente. Resultados que o acordo precisa trazer: identificação dos demais envolvidos, quando couber, e obtenção célere de provas.\n\nEfeitos: isenta da publicação extraordinária e da proibição de receber incentivos, e reduz a multa em até 2/3; não exime da reparação integral do dano; interrompe a prescrição. Proposta rejeitada não importa confissão. Descumprido o acordo, a empresa fica 3 anos impedida de celebrar outro. No Executivo federal e nos atos contra administração estrangeira, a competência é da CGU.",
          base: "Lei 12.846/2013, art. 16; Decreto 11.129/2022, arts. 32 a 55",
        },
        {
          title: "Prescrição, cadastros e coordenação entre instâncias",
          text: "As infrações prescrevem em 5 anos da ciência (ou do fim da infração permanente), e a instauração do processo interrompe a prescrição (art. 25). As sanções vão para o CNEP e para o CEIS (arts. 22 e 23). Quando o mesmo ato é ato lesivo da Lei 12.846 e infração da Lei 14.133, a apuração é conjunta, nos mesmos autos (Lei 14.133, art. 159), e a Lei de Improbidade não se aplica à pessoa jurídica pelo ato já sancionado como ato lesivo (LIA, art. 3º, § 2º).",
          base: "Lei 12.846/2013, arts. 22, 23 e 25",
        },
      ],
      ce: [
        {
          stmt: "A responsabilização da pessoa jurídica pela Lei Anticorrupção depende da comprovação de dolo ou culpa de seus dirigentes.",
          ok: false,
          why: "A responsabilidade da PJ é objetiva e independe da responsabilização individual dos dirigentes (arts. 2º e 3º).",
        },
        {
          stmt: "A celebração do acordo de leniência reduz em até dois terços o valor da multa e isenta a pessoa jurídica da obrigação de reparar o dano.",
          ok: false,
          why: "Reduz a multa em até 2/3, mas não exime da reparação integral do dano (art. 16, §§ 2º e 3º).",
        },
        {
          stmt: "A investigação preliminar tem caráter sigiloso e não punitivo.",
          ok: true,
          why: "Decreto 11.129/2022, art. 3º, § 1º.",
        },
      ],
    },

    // ——————————————————————————— DIA 9 ———————————————————————————
    {
      date: "2026-12-09",
      kind: "leitura",
      title: "Responsabilização de agentes públicos: regime disciplinar e improbidade",
      edital: [
        "Complementares · Direito público aplicado, item 4 (indício, falha, irregularidade e responsabilidade; processo disciplinar)",
        "Específicos · Integridade aplicada, itens 5.2, 6.1, 6.2 e 6.5 (regimes; PAD; prescrição e dosimetria; coordenação entre instâncias)",
      ],
      readings: [
        { norm: "LEI-8112-1990", from: "116", to: "182" },
        { norm: "LEI-8429-1992" },
      ],
      concepts: [
        {
          title: "Penalidades e quem aplica",
          text: "Advertência, suspensão (até 90 dias, convertível em multa de 50% por dia), demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e de função comissionada (art. 127). Na dosimetria, pesam a natureza e a gravidade, os danos, as agravantes e atenuantes e os antecedentes (art. 128). Os registros de advertência e suspensão são cancelados após 3 e 5 anos sem nova infração, sem efeito retroativo (art. 131).",
          base: "Lei 8.112/1990, arts. 127 a 131 e 141",
        },
        {
          title: "Prescrição disciplinar",
          text: "5 anos para demissão, cassação e destituição; 2 anos para suspensão; 180 dias para advertência, contados da data em que o fato se tornou conhecido. Se a infração também for crime, valem os prazos da lei penal. A abertura de sindicância ou PAD interrompe a prescrição até a decisão final.",
          base: "Lei 8.112/1990, art. 142",
        },
        {
          title: "Sindicância e PAD",
          text: "Da sindicância pode resultar arquivamento, advertência ou suspensão de até 30 dias, ou instauração de PAD; prazo de 30 dias, prorrogável por igual período (art. 145). O PAD é obrigatório quando a penalidade possível for suspensão acima de 30 dias, demissão, cassação ou destituição (art. 146).\n\nComissão de três servidores estáveis (art. 149), prazo de 60 dias prorrogável por igual prazo (art. 152), fases de instauração, inquérito (instrução, defesa e relatório) e julgamento (art. 151). Afastamento preventivo por até 60 dias, prorrogável por igual prazo, sem prejuízo da remuneração (art. 147). A falta de advogado no PAD não ofende a Constituição (Súmula Vinculante 5).",
          base: "Lei 8.112/1990, arts. 143 a 182",
        },
        {
          title: "Independência das instâncias",
          text: "As responsabilidades civil, penal e administrativa são independentes e podem se cumular (art. 125). A administrativa só cai se a absolvição criminal negar a existência do fato ou a sua autoria (art. 126). Nenhum servidor pode ser responsabilizado por dar ciência à autoridade de informação sobre crime ou improbidade (art. 126-A).",
          base: "Lei 8.112/1990, arts. 121 a 126-A",
        },
        {
          title: "Improbidade depois da Lei 14.230/2021",
          text: "Só há improbidade dolosa: dolo é a vontade livre e consciente de alcançar o resultado ilícito, não bastando a voluntariedade do agente; mera divergência de interpretação da lei não configura improbidade (art. 1º, §§ 1º a 3º e 8º). Três espécies: enriquecimento ilícito (art. 9º), lesão ao erário, que exige perda patrimonial efetiva e comprovada (art. 10), e violação de princípios, agora em rol taxativo (art. 11).\n\nSanções (art. 12): art. 9º, suspensão dos direitos políticos até 14 anos e proibição de contratar até 14 anos; art. 10, até 12 anos; art. 11, multa de até 24 vezes a remuneração e proibição de contratar até 4 anos, sem perda da função nem suspensão dos direitos políticos. As sanções só se executam após o trânsito em julgado.",
          base: "Lei 8.429/1992, arts. 1º, 9º a 12",
        },
        {
          title: "Ação, acordo e prescrição na improbidade",
          text: "A ação segue o procedimento comum do CPC. O texto da lei fala em legitimidade do Ministério Público, mas o STF (ADIs 7.042 e 7.043) reconheceu também a legitimidade da pessoa jurídica interessada. O acordo de não persecução civil exige ressarcimento integral e reversão da vantagem (art. 17-B).\n\nPrescrição: 8 anos do fato (ou do fim da permanência), suspensa por até 180 dias pela instauração de inquérito civil ou processo administrativo; interrompida pelos marcos do § 4º, recomeça pela metade (4 anos), o que dá a prescrição intercorrente (art. 23).",
          base: "Lei 8.429/1992, arts. 17, 17-B e 23",
        },
      ],
      ce: [
        {
          stmt: "A absolvição criminal por insuficiência de provas afasta a responsabilidade administrativa do servidor pelo mesmo fato.",
          ok: false,
          why: "Só afasta a absolvição que negue a existência do fato ou a autoria (Lei 8.112, art. 126).",
        },
        {
          stmt: "Após a Lei 14.230/2021, admite-se ato de improbidade culposo apenas na modalidade de lesão ao erário.",
          ok: false,
          why: "Todas as modalidades exigem dolo (art. 1º, §§ 1º a 3º, e art. 10, caput).",
        },
        {
          stmt: "O prazo para conclusão do PAD não excederá 60 dias, admitida prorrogação por igual prazo.",
          ok: true,
          why: "Lei 8.112, art. 152.",
        },
      ],
    },

    // ——————————————————————————— DIA 10 ———————————————————————————
    {
      date: "2026-12-10",
      kind: "leitura",
      title: "Contratações públicas e governança das estatais",
      edital: [
        "Específicos · Auditoria de contratações, transferências e execução de recursos, itens 1, 2, 4 e 5",
        "Específicos · Finanças públicas, item 7 (governança e finalidade pública das empresas estatais; carta anual)",
        "Complementares · Governança, riscos e integridade, itens 1 e 2",
      ],
      readings: [
        { norm: "LEI-14133-2021", from: "5", to: "5" },
        { norm: "LEI-14133-2021", from: "11", to: "11" },
        { norm: "LEI-14133-2021", from: "18", to: "18" },
        { norm: "LEI-14133-2021", from: "72", to: "75" },
        { norm: "LEI-14133-2021", from: "155", to: "163" },
        { norm: "LEI-14133-2021", from: "169", to: "171" },
        { norm: "LEI-13303-2016", from: "1", to: "18" },
      ],
      concepts: [
        {
          title: "Objetivos da licitação e governança das contratações",
          text: "O processo licitatório busca a proposta apta a gerar o resultado mais vantajoso, considerando o ciclo de vida do objeto; tratamento isonômico e justa competição; evitar sobrepreço, preços manifestamente inexequíveis e superfaturamento; e incentivar a inovação e o desenvolvimento nacional sustentável (art. 11). A alta administração responde pela governança das contratações, com gestão de riscos e controles internos (art. 11, parágrafo único).",
          base: "Lei 14.133/2021, arts. 5º e 11",
        },
        {
          title: "Fase preparatória e estudo técnico preliminar",
          text: "É na fase preparatória que nascem os riscos de direcionamento e restrição indevida: descrição da necessidade, estudo técnico preliminar, especificação, orçamento estimado (pesquisa de preços), condições de participação e matriz de riscos (art. 18). O ETP demonstra o problema a resolver e a melhor solução; quando a solução escolhida for muito específica, o auditor pergunta se a especificação restringe a competição sem justificativa técnica.",
          base: "Lei 14.133/2021, art. 18",
        },
        {
          title: "Inexigibilidade x dispensa",
          text: "Inexigibilidade é inviabilidade de competição: fornecedor exclusivo, artista consagrado, serviço técnico especializado de natureza predominantemente intelectual com profissional ou empresa de notória especialização, credenciamento e imóvel cujas características tornem necessária a escolha (art. 74). Dispensa é competição possível, mas afastada pela lei, em rol taxativo: baixo valor, emergência ou calamidade (contrato de até 1 ano, vedadas prorrogação e recontratação), licitação deserta ou fracassada há menos de 1 ano, entre outras (art. 75).\n\nFracionamento: para os limites de valor, soma-se o que a unidade gestora gasta no exercício com objetos da mesma natureza (art. 75, § 1º). Contratação direta indevida com dolo, fraude ou erro grosseiro gera responsabilidade solidária de contratado e agente (art. 73).",
          base: "Lei 14.133/2021, arts. 72 a 75",
        },
        {
          title: "Sanções e processo de responsabilização",
          text: "Advertência (só para inexecução parcial de menor gravidade), multa (de 0,5% a 30% do valor do contrato), impedimento de licitar e contratar (até 3 anos, no âmbito do ente que sancionou) e declaração de inidoneidade (de 3 a 6 anos, em todos os entes). Impedimento e inidoneidade exigem processo conduzido por comissão de dois ou mais servidores estáveis; prescrição em 5 anos da ciência (art. 158).\n\nReabilitação exige reparação integral, multa paga, prazo mínimo (1 ano no impedimento, 3 na inidoneidade) e, para fraude e corrupção, programa de integridade (art. 163).",
          base: "Lei 14.133/2021, arts. 155 a 163",
        },
        {
          title: "As linhas de defesa da Lei 14.133 (atenção à composição)",
          text: "Primeira linha: servidores, agentes de licitação e autoridades da governança do órgão. Segunda linha: assessoramento jurídico e controle interno do próprio órgão. Terceira linha: órgão central de controle interno (a CGU, no Executivo federal) e tribunal de contas (art. 169).\n\nDiante de impropriedade formal, saneia-se e melhora-se o controle preventivo; diante de irregularidade com dano, apura-se a infração e comunica-se o Ministério Público quando houver indício de crime (art. 169, § 3º). Note a diferença em relação ao modelo do IIA, em que a terceira linha é a auditoria interna.",
          base: "Lei 14.133/2021, arts. 169 a 171",
        },
        {
          title: "Estatais: governança, controle e carta anual",
          text: "A Lei 13.303 exige das empresas públicas e sociedades de economia mista regras de gestão de riscos e controle interno: prática cotidiana de controle pelos administradores e empregados, área de conformidade e riscos e auditoria interna vinculada ao conselho de administração, além do Comitê de Auditoria Estatutário e de um Código de Conduta e Integridade com canal de denúncias e proteção contra retaliação (art. 9º).\n\nA carta anual, subscrita pelos membros do conselho de administração, explicita os compromissos de políticas públicas com definição clara dos recursos e dos impactos econômico-financeiros (art. 8º, I). Os administradores têm requisitos de experiência e formação e uma série de vedações para evitar captura (art. 17).",
          base: "Lei 13.303/2016, arts. 6º a 9º e 17",
        },
      ],
      ce: [
        {
          stmt: "A contratação de profissional com notória especialização para serviço técnico de natureza predominantemente intelectual é hipótese de dispensa de licitação.",
          ok: false,
          why: "É hipótese de inexigibilidade, por inviabilidade de competição (art. 74, III).",
        },
        {
          stmt: "Segundo a Lei 14.133/2021, o tribunal de contas integra a terceira linha de defesa das contratações públicas.",
          ok: true,
          why: "Art. 169, III: órgão central de controle interno e tribunal de contas.",
        },
        {
          stmt: "A declaração de inidoneidade para licitar ou contratar impede o responsável de licitar ou contratar apenas no âmbito do ente federativo que a aplicou.",
          ok: false,
          why: "A limitação ao ente é do impedimento; a inidoneidade vale para todos os entes (art. 156, §§ 4º e 5º).",
        },
      ],
    },

    // ——————————————————————————— DIA 11 ———————————————————————————
    {
      date: "2026-12-11",
      kind: "questionario",
      title: "Questionário da reta final",
      edital: ["Revisão ativa dos dias 8 a 10"],
      readings: [],
      reviewOf: [8, 9, 10],
      concepts: [
        {
          title: "Foco nos números",
          text: "Responsabilização é a parte da lei seca mais cheia de prazos e percentuais. Antes de responder, faça de cabeça o quadro: PAR (180 dias; defesa em 30), leniência (até 2/3 da multa; 3 anos de impedimento se descumprir), prescrição (12.846: 5 anos; 8.112: 5/2 anos/180 dias; LIA: 8 anos e 4 intercorrente; 14.133: 5 anos), sindicância (30 + 30) e PAD (60 + 60).",
        },
      ],
    },

    // ——————————————————————————— DIA 12 ———————————————————————————
    {
      date: "2026-12-12",
      kind: "revisao",
      title: "Véspera: revisão leve dos destaques",
      edital: ["Revisão dos dias 1 a 10"],
      readings: [],
      reviewOf: [1, 2, 3, 4, 5, 6, 8, 9, 10],
      concepts: [
        {
          title: "O que reler hoje",
          text: "Nada de conteúdo novo. Passe pelos artigos marcados como destaque e pelos citados no edital, releia os itens certo/errado em que você hesitou e durma cedo. A prova objetiva tem 5 horas pela manhã; a discursiva traz uma questão de conhecimentos complementares e uma situação-problema de específicos, em que vale a pena citar a base legal (artigo e lei) sempre que ela sustentar o argumento.",
        },
        {
          title: "Discursiva: estrutura que funciona",
          text: "1) Identifique o problema (o que o caso pede: avaliar, apurar, punir, proteger, divulgar?). 2) Separe as instâncias (auditoria, ouvidoria, correição, ética, TCU, Ministério Público) e diga o que cada uma faz e o que não faz. 3) Fundamente com a lei (ex.: LAI, art. 7º, § 2º; Lei 13.608, art. 4º-B; Lei 12.846, art. 16). 4) Proponha medida proporcional, com garantias (contraditório, proteção do denunciante, motivação).",
        },
      ],
    },
  ],
};
