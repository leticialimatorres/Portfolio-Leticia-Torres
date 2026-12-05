/**
 * ============================================================================
 * PROJETOS DO PORTFÓLIO — LETÍCIA TORRES
 * ============================================================================
 * Como adicionar ou editar um projeto:
 * 1. Copie um dos objetos dentro do array `PROJECTS` abaixo.
 * 2. Atualize os campos:
 *    - id: identificador único (sem espaços, ex: "meu-projeto")
 *    - number: numeração exibida no card (ex: "01", "02")
 *    - title: título do projeto
 *    - summary: resumo curto exibido no card (1 a 2 linhas)
 *    - focusTags: escolha entre "Pesquisa", "Design System", "UI", "UX/UI", "Brandbook"
 *    - areaTags: área de atuação, ex: "Edtech", "Fintech", "Healthtech", "CRM", etc.
 *    - year: ano ou período (ex: "2025")
 *    - role: seu papel no projeto
 *    - cover: caminho da imagem de capa (ex: "assets/projeto-01-capa.png") ou null para usar o placeholder
 *    - coverCaption: legenda opcional da capa
 *    - intro: objeto com contexto, desafio, solução e métricas/resultados
 *    - blocks: blocos modulares do estudo de caso (texto, imagem, vídeo ou imagem + texto)
 * ============================================================================
 */

const FOCUS_FILTERS = [
  "Todos",
  "UX/UI",
  "Pesquisa",
  "Design System",
  "UI",
  "Brandbook"
];

const PROJECTS = [
  {
    id: "raveno-onboarding",
    number: "01",
    title: "Raveno.AI: Por que um bom onboarding importa?",
    summary:
      "Estratégia de onboarding baseada em psicologia cognitiva e Time-to-Value para um assistente de estudos com IA socrática.",
    focusTags: ["UX/UI", "Pesquisa"],
    areaTags: ["Edtech", "IA"],
    year: "2025 — 2026",
    role: "Product Designer & UX Researcher",
    cover: "assets/raveno/capa.png",
    coverCaption: "Raveno.AI — Do chat direto para a sua memória.",
    intro: {
      overview:
        "Em aplicativos mobile, a janela para gerar valor real e evitar o abandono precoce é curtíssima. Levantamentos de mercado sobre retenção e ativação apontam que a mediana de retenção fica em torno de 25% no Dia 1, 8% no Dia 7 e 4% no Dia 30, o que significa que a maioria dos apps perde cerca de 75% dos usuários já nos primeiros dias após a instalação.",
      challenge:
        "Análises sobre taxas de conclusão de onboarding indicam que fluxos que exigem muito esforço, formulários longos ou permissões e compromissos antes de mostrar valor provocam quedas severas logo no início.",
      outcome:
        "Reduzir etapas desnecessárias, adiar pedidos de compromisso (cadastro e notificações) e tornar a personalização visivelmente útil para aumentar a ativação e a retenção.",
      references: [
        "UXCam — Mobile App Retention Benchmarks by Industry (2026)",
        "Digia — App Onboarding Rate: Measure User Activation Success",
        "web2wave — Average Onboarding Completion Rate for Mobile Apps"
      ],
      metrics: [
        { label: "Retenção Dia 1 (Mercado)", value: "~25% mediana" },
        { label: "Abandono Precoce", value: "~75% nos primeiros dias" },
        { label: "Princípio-Chave", value: "Valor antes do cadastro" }
      ]
    },
    blocks: [
      {
        type: "split",
        title: "Sobre o App",
        paragraphs: [
          "O Raveno.app é um assistente de estudos com IA guiado por método socrático e acompanhado pelo mascote Raveno. Em vez de entregar respostas prontas, ele conduz o aluno por perguntas, explicações contextuais e conversão de conceitos em flashcards para facilitar a retenção.",
          "Frente a um mercado de ferramentas genéricas de IA para estudos, o desafio do onboarding é convencer o usuário do diferencial dessa abordagem personalizada logo nos primeiros minutos de interação, mostrando na prática como a conversa guiada se adapta ao ritmo dele antes de pedir qualquer compromisso."
        ],
        mediaType: "image",
        portrait: true,
        src: "assets/raveno/raveno-palavras-grifadas.png",
        caption: "Mascote Raveno orientando a descoberta progressiva nas palavras grifadas."
      },
      {
        type: "text",
        title: "Efeito de posse (Endowment Effect) e Relevância Percebida",
        paragraphs: [
          "Cada escolha molda o ambiente para aquele estudante específico, fazendo o produto parecer dele antes mesmo da primeira conversa."
        ]
      },
      {
        type: "text",
        title: "Redução de Carga Cognitiva e Lei de Hick",
        paragraphs: [
          "Quebrar decisões em escolhas visuais curtas (chunking) evita a paralisia da página em branco e acelera o avanço sem cansar o usuário."
        ]
      },
      {
        type: "gallery",
        title: "Etapas de Personalização no App",
        items: [
          {
            src: "assets/raveno/onboarding-1-nivel.png",
            caption: "1. Seleção de nível de estudo"
          },
          {
            src: "assets/raveno/onboarding-2-especialidade.png",
            caption: "2. Escolha da especialidade"
          },
          {
            src: "assets/raveno/chat-1-inicio.png",
            caption: "3. Ambiente pronto para a 1ª dúvida"
          }
        ]
      },
      {
        type: "text",
        title: "Valor Antes do Compromisso (Time-to-Value)",
        paragraphs: [
          "Conduzir o usuário pelo fluxo de conversa e recursos contextuais (como interações guiadas, termos/apoios no chat e descoberta progressiva) antes de travar tudo atrás de barreiras burocráticas.",
          "Demonstrar como o tutor socrático ajuda a raciocinar, cria motivação intrínseca e prova utilidade prática antes de pedir conta ou permissão."
        ]
      },
      {
        type: "gallery",
        title: "Fluxo Guiado no Chat até o Primeiro Flashcard",
        items: [
          {
            src: "assets/raveno/chat-2-digitando.png",
            caption: "Entrada do tema no chat"
          },
          {
            src: "assets/raveno/chat-3-resposta.png",
            caption: "Explicação com termos grifados"
          },
          {
            src: "assets/raveno/chat-5-membrana-sheet.png",
            caption: "Menu contextual do termo"
          },
          {
            src: "assets/raveno/chat-6-flashcard.png",
            caption: "Conversão em flashcard"
          }
        ]
      },
      {
        type: "split",
        title: "Efeito de Progresso Dotado e Lei do Fechamento (Closure)",
        paragraphs: [
          "Mostrar o sistema \"preparando\" o ambiente com base nas escolhas anteriores dá senso de construção personalizada; a tela de \"pronto\" marca o encerramento da configuração e cria um gatilho positivo para começar a usar."
        ],
        mediaType: "video",
        portrait: true,
        src: "assets/raveno/raveno-carregando.mov",
        caption: "Gravação de tela: transição de preparação personalizada do Raveno."
      },
      {
        type: "split",
        title: "Cadastro — Compromisso gradual e esforço envolvido",
        paragraphs: [
          "Posicionar a tela de continuar/autenticar após o usuário já ter entrado no fluxo e entendido o propósito da experiência, oferecendo opções rápidas de continuidade.",
          "Apresentar o resultado de uma personalização aumenta o efeito de posse e a probabilidade de cadastro para não perder algo em que foi colocado esforço."
        ],
        mediaType: "image",
        portrait: true,
        src: "assets/raveno/cadastro-continuar-com.png",
        caption: "Convite ao cadastro após o flashcard já estar pronto."
      },
      {
        type: "split",
        title: "Ativação de Notificações",
        paragraphs: [
          "Solicitar permissão de notificações de forma contextualizada, explicando o benefício prático para a rotina de estudo em vez de disparar um pedido genérico sem contexto.",
          "Usuários tendem a rejeitar notificações quando não veem o ganho claro ou sentem que serão interrompidos à toa. Conectar o aviso a um benefício concreto (como retomar um raciocínio ou acompanhar o ritmo de estudo) aumenta a aceitação e respeita a autonomia do usuário."
        ],
        mediaType: "image",
        portrait: true,
        src: "assets/raveno/ativar-notificacoes.png",
        caption: "Pedido de permissão conectado ao momento ideal de revisão."
      }
    ]
  },
  {
    id: "upfit-discovery-alta-fidelidade",
    number: "02",
    title: "Upfit: Do Discovery ao protótipo de alta fidelidade",
    summary:
      "Plataforma para personal trainers prescreverem treinos com agilidade, acompanhamento próximo e gamificação para engajar alunos.",
    focusTags: ["UX/UI", "Pesquisa", "UI"],
    areaTags: ["Healthtech", "Fitness"],
    year: "2024",
    role: "UX/UI Designer & Researcher",
    cover: "assets/upfit/cover_upfit.png",
    coverCaption: "Upfit — Plataforma online para personal trainers: mantenha o foco dos seus alunos gamificando o treino.",
    intro: {
      overview:
        "A Upfit é uma plataforma online criada para auxiliar personal trainers a prescrever treinos para seus alunos de maneira fácil e rápida, aproximando profissionais e alunos com acompanhamento pelo aplicativo e mantendo a motivação por meio da gamificação.",
      challenge:
        "Personais enfrentam dificuldade em dar a atenção necessária a todos os alunos, falta de empenho dos alunos, falta de agilidade na montagem de treinos e ausência de uma visão holística das áreas financeira e de serviços.",
      outcome:
        "Estruturação completa seguindo o Double Diamond — da Matriz CSD e pesquisas quantitativas à definição de personas, ideação do MVP, wireframes de média fidelidade, testes de usabilidade no Maze com 5 personais e redesenho em alta fidelidade.",
      metrics: [
        { label: "Metodologia", value: "Double Diamond" },
        { label: "Pesquisa Quantitativa", value: "8 personais + 11 alunos" },
        { label: "Teste de Usabilidade", value: "5 personais (Maze, 4 tarefas)" }
      ]
    },
    blocks: [
      {
        type: "text",
        title: "01. Problema, Solução & Processo de Design",
        paragraphs: [
          "Na etapa inicial de enquadramento, mapeamos quatro dores centrais dos personal trainers: dificuldade em dar atenção necessária aos alunos, falta de empenho entre os alunos, falta de agilidade no dia a dia e falta de visão holística das áreas financeiras e de serviços.",
          "Como resposta, a solução proposta combina construção rápida de treinos com acompanhamento das metas individuais, gamificação para sustentar a motivação, biblioteca de templates (com possibilidade de criar novos templates) e gestão financeira com gráficos inteligentes para apoiar decisões.",
          "Todo o projeto seguiu o processo Double Diamond (Discover, Define, Value Proposition, Develop e Deliver)."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/designprocess.png",
        caption: "Processo de Design — Double Diamond (Discover, Define, Value Proposition, Develop e Deliver)."
      },
      {
        type: "text",
        title: "02. Descobrir — Matriz CSD",
        paragraphs: [
          "A primeira dinâmica de Discovery foi a criação de uma Matriz CSD (Certezas, Suposições e Dúvidas), essencial para alinhar o nível de conhecimento sobre o mercado fitness e mapear os problemas que cercam a consultoria online feita por personais."
        ]
      },
      {
        type: "gallery",
        plain: true,
        items: [
          {
            src: "assets/upfit/certezas.png",
            caption: "Certezas — O que já sabemos a respeito"
          },
          {
            src: "assets/upfit/suposicoes.png",
            caption: "Suposições — Hipóteses levantadas"
          },
          {
            src: "assets/upfit/duvidas.png",
            caption: "Dúvidas — Perguntas para validar"
          }
        ]
      },
      {
        type: "text",
        title: "03. Descobrir — Pesquisa Quantitativa (Personal Trainers)",
        paragraphs: [
          "Aplicamos um questionário quantitativo com personal trainers (8 respostas): mais de 65% atuavam há mais de 6 meses na área, 100% possuíam acesso à internet durante os treinos e 85,7% relataram dificuldade em se manter ativos nas redes sociais.",
          "Quanto ao volume de atendimento, 50% atendiam entre 10 e 20 alunos, 25% entre 6 e 10 alunos e 25% acima de 20 alunos. Na prescrição de treinos, 50% ainda usavam planilhas, 38% aplicativos e 12% caderno; nas modalidades, 62,5% atuavam presencialmente, 25% igualmente e 12,5% de forma remota."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/descobrir_quantitativa_personal.png",
        caption: "Resultados da pesquisa quantitativa com Personal Trainers."
      },
      {
        type: "text",
        title: "04. Descobrir — Pesquisa Quantitativa (Alunos)",
        paragraphs: [
          "Pelo lado dos alunos (11 respostas), mais de 54% tinham entre 20 e 30 anos, mais de 36% faziam acompanhamento há mais de 6 meses e mais de 60% treinavam na modalidade híbrida, com 72,7% tendo acesso à internet durante os treinos.",
          "O acesso às fichas acontecia via aplicativo (72,7%), PDF (27,3%) e WhatsApp (18,2%). Entre as maiores dificuldades relatadas pelos alunos estavam alimentação (75%), constância (50%) e execução dos exercícios (25%)."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/descobrir_pesquisaquantitativa.png",
        caption: "Resultados da pesquisa quantitativa com Alunos."
      },
      {
        type: "text",
        title: "05. Definir — Personas (Amanda Lima & Matheus Sousa)",
        paragraphs: [
          "A partir dos dados coletados, consolidamos duas personas principais para guiar as decisões de produto:",
          "Amanda Lima (Aluna, 25 anos, Administração) pratica academia há 3 anos e treina com personal há 10 meses. Busca manter constância, melhorar estética e saúde, e precisa de acompanhamento próximo para não desanimar."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/definir_persona_aluno.png",
        caption: "Persona Aluna — Amanda Lima."
      },
      {
        type: "text",
        paragraphs: [
          "Matheus Sousa (Personal Trainer, 27 anos, Educação Física, 5 anos de experiência e 15 alunos ativos) precisa ganhar agilidade na prescrição de treinos, organizar sua gestão financeira e manter seus alunos engajados."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/definir_persona_personal.png",
        caption: "Persona Personal Trainer — Matheus Sousa."
      },
      {
        type: "text",
        title: "06. Definir — Mapa de Empatia (Matheus Sousa)",
        paragraphs: [
          "Para aprofundar o entendimento sobre a rotina do personal trainer, estruturamos o Mapa de Empatia de Matheus Sousa — detalhando o que ele pensa e sente, o que vê no mercado, o que escuta dos alunos, o que fala e faz, além de suas principais dores e ganhos esperados."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/mapa_de_empatia.png",
        caption: "Mapa de Empatia completo de Matheus Sousa."
      },
      {
        type: "text",
        title: "07. Idear — Matriz Eliminar–Elevar–Reduzir–Criar & MVP",
        paragraphs: [
          "Na fase de Ideação, utilizamos a Matriz Eliminar – Elevar – Reduzir – Criar para diferenciar a Upfit das planilhas manuais e dos aplicativos concorrentes, priorizando as funcionalidades essenciais do MVP antes de avançar para os wireframes."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/idear_matriz_eerc.png",
        caption: "Matriz Eliminar–Elevar–Reduzir–Criar."
      },
      {
        type: "text",
        title: "08. Prototipar — Protótipo de Média Fidelidade",
        paragraphs: [
          "Desenvolvemos o protótipo de média fidelidade (então chamado upfitpersonal) cobrindo a arquitetura principal: Home com indicadores rápidos (5 Alunos Ativos, 2 Fichas a Vencer, 3 Alunos em Perigo), lista de Alunos, calendário de Feedbacks (Pré e Pós-treino), Avaliações e o fluxo em 3 etapas para Criar Anamnese."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/prototipar_media_fidelidade.png",
        caption: "Wireframes de média fidelidade: Home, Alunos, Feedbacks, Avaliações e Criar Anamnese."
      },
      {
        type: "text",
        title: "09. Teste — Teste de Usabilidade no Maze",
        paragraphs: [
          "Validamos o protótipo de média fidelidade no Maze com 5 personal trainers realizando 4 tarefas principais:",
          "• Criar aluno: 80% de sucesso direto, 0% não finalizado, 76,1% de misclick (impactado por cliques em campos de texto) e tempo médio de 41s.",
          "• Criar anamnese: 0% de sucesso direto, 20% não finalizado, 66,9% de misclick e tempo médio de 211,7s — revelando o maior gargalo de navegação e fluxo.",
          "• Criar exercício: 60% de sucesso direto, 0% não finalizado, 64,1% de misclick e tempo médio de 51,2s.",
          "• Criar ficha de treino: 80% de sucesso direto, 0% não finalizado, 77,8% de misclick e tempo médio de 103,7s.",
          "Além das métricas, as entrevistas pós-teste trouxeram insights sobre comparações com o MFIT e a fricção de migração para personais com 20 a 40 alunos versus quem ainda utiliza planilhas."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/descobrir_teste_de_usabilidade.png",
        caption: "Resultados do Teste de Usabilidade no Maze (4 tarefas + Outros Insights)."
      },
      {
        type: "text",
        title: "10. Prototipar — Protótipo em Alta Fidelidade",
        paragraphs: [
          "Com base nos gargalos descobertos no teste de usabilidade — especialmente na tarefa de Criar Anamnese — evoluímos a interface para alta fidelidade já com a identidade visual da Upfit.",
          "A nova Home ganhou atalhos diretos (+ Ficha de treino e + Aluno), acesso rápido a Avaliações e Finanças, além do Ranking de gamificação visível logo na tela inicial. No fluxo de Anamnese, o menu central (+) facilita iniciar ações, selecionar o aluno e escolher entre Preencher na hora ou Solicitar preenchimento diretamente ao aluno, encerrando com a confirmação \"Solicitação enviada!\"."
        ]
      },
      {
        type: "media",
        mediaType: "image",
        src: "assets/upfit/prototipar_alta_fidelidade.png",
        caption: "Telas finais em alta fidelidade do fluxo de Criar Anamnese e tela inicial com Ranking."
      }
    ]
  },
  {
    id: "dados-pesquisa-posthog",
    number: "03",
    title: "Decisões baseadas em dados: pesquisa qualitativa e posthog",
    summary:
      "Cruzamento de métricas de comportamento no PostHog (193 sessões de 58 estudantes) com 10 entrevistas presenciais para diagnosticar o drop-off após a 1ª sessão e calibrar a experiência conversacional.",
    focusTags: ["Pesquisa", "UX/UI"],
    areaTags: ["Edtech", "IA"],
    year: "2026",
    role: "UX Researcher & Product Designer",
    cover: null,
    coverHtml: `
      <div class="dv-cover" aria-hidden="true">
        <div class="dv-cover-grid-bg"></div>
        <div class="dv-cover-top">
          <span class="dv-cover-pill">
            <span class="dv-neon-dot"></span>
            POSTHOG + QUALI
          </span>
          <span class="dv-cover-meta">193 sessões · 10 entrevistas</span>
        </div>
        <div class="dv-cover-center">
          <div>
            <h4 class="dv-cover-title">
              Cruzando <span class="dv-cover-highlight">dados</span> e escuta real
            </h4>
            <p class="dv-cover-sub">Raveno.AI · Escola A vs. Escola B (2 sedes)</p>
          </div>
          <div class="dv-cover-bars">
            <div class="dv-cover-bar is-neon" style="height: 82%;"></div>
            <div class="dv-cover-bar" style="height: 98%;"></div>
            <div class="dv-cover-bar is-neon" style="height: 44%;"></div>
            <div class="dv-cover-bar" style="height: 28%;"></div>
            <div class="dv-cover-bar is-neon" style="height: 64%;"></div>
            <div class="dv-cover-bar" style="height: 20%;"></div>
          </div>
        </div>
      </div>
    `,
    coverCaption: "Estudo misto (PostHog + Pesquisa Qualitativa) — nome fictício Raveno.AI adotado por confidencialidade.",
    intro: {
      overview:
        "Com o uso massivo de IAs generativas para pegar respostas prontas, estudantes tendem a delegar o raciocínio em vez de praticar ativamente, gerando queda de retenção e atrofia cognitiva a longo prazo. Para preservar a confidencialidade do produto real analisado neste piloto, utilizo o nome fictício Raveno.AI e identifico as instituições participantes como Escola A e Escola B (esta última com 2 sedes).",
      challenge:
        "Ao acompanhar os dados no PostHog durante o piloto com turmas olímpicas do 8º ano do Ensino Fundamental, observei uma queda acentuada de uso (drop-off) logo após a primeira sessão com o tutor — levantando a hipótese de que o atrito estava na própria experiência da conversa.",
      outcome:
        "O cruzamento de 193 sessões válidas de 58 estudantes no PostHog com 10 entrevistas semiestruturadas presenciais revelou os gargalos reais da abordagem socrática, diferenças de retenção entre a Escola A e a Escola B (2 sedes) e direcionou ajustes concretos de prompt, voz e UX.",
      metrics: [
        { label: "Taxa de Conclusão (PostHog)", value: "42% (273 de ~650 sessões)" },
        { label: "Sessões Válidas", value: "193 sessões / 58 alunos" },
        { label: "Ruído de Áudio (ASR)", value: "85% das sessões (518 ocorrências)" }
      ]
    },
    blocks: [
      {
        type: "text",
        title: "01. O Problema & Hipótese no PostHog",
        paragraphs: [
          "O piloto foi conduzido com estudantes do 8º ano do Ensino Fundamental (Turma Olímpica) da Escola A e da Escola B (2 sedes), avaliando como o Raveno.AI (nome fictício criado para este estudo) se integrava à rotina de estudos e gerava retenção real.",
          "Ao monitorar os funis e gravações de sessão no PostHog, observei que apenas 42% das sessões chegavam até o final (273 sessões concluídas, das quais 193 válidas entre 58 estudantes), enquanto 58% abandonavam antes da etapa final — com um drop-off acentuado logo após a primeira sessão.",
          "Além disso, a telemetria revelou 518 ocorrências de erro de transcrição de áudio (ASR) em 232 das 273 sessões (85%). Para investigar as causas por trás desses números, conduzi 10 entrevistas semiestruturadas presenciais (3 meninas e 7 meninos, totalizando ~100 minutos de conversa)."
        ]
      },
      {
        type: "dataviz",
        variant: "kpi-strip",
        kicker: "Escopo do Estudo Misto",
        title: "Dados Quantitativos (PostHog) + Pesquisa Qualitativa",
        badge: "Piloto 8º Ano · Turma Olímpica",
        items: [
          {
            value: "42%",
            countTo: 42,
            suffix: "%",
            label: "Taxa de conclusão",
            note: "273 sessões até o fim (58% saíram antes)",
            accent: true
          },
          {
            value: "193",
            countTo: 193,
            label: "Sessões válidas / 58 alunos",
            note: "Escola A (103) e Escola B — 2 sedes (90)"
          },
          {
            value: "85%",
            countTo: 85,
            suffix: "%",
            label: "Sessões com ruído de áudio",
            note: "518 ocorrências de falha de transcrição",
            accent: true
          },
          {
            value: "50%",
            countTo: 50,
            suffix: "%",
            label: "Relataram corte abrupto",
            note: "10 entrevistas presenciais (~100 min)"
          }
        ]
      },
      {
        type: "text",
        title: "02. Duração Ideal da Sessão & Comportamento por Disciplina",
        paragraphs: [
          "Cruzando duração de sessão no PostHog com aproveitamento, identificamos um ponto ótimo claro entre 6 e 10 minutos (+32% de ganho percebido em 52 sessões). Sessões curtas demais (< 3 min) não davam tempo de desenvolver o diálogo (+15%), e conversas acima de 10 minutos dispersavam o estudante (+22%). Como a média do piloto ficou em 5,8 minutos (123 sessões entre 3 e 6 min), havia espaço claro para reduzir atritos e sustentar a conversa até a faixa ideal.",
          "Nas entrevistas, ficou evidente que alunos de turma olímpica operam em alta performance e usam Gemini e ChatGPT para resumos e dúvidas rápidas. Em Humanas e Linguagens, o diálogo fluiu melhor (90% estudaram); em Exatas (60%), a falta de apoio visual/algébrico gerou fricção."
        ]
      },
      {
        type: "dataviz",
        variant: "subject-bars",
        kicker: "Engajamento por Disciplina & Faixa de Duração",
        title: "Adoção por Área e Ponto Ótimo de Sessão (6–10 min)",
        badge: "Média do piloto: 5,8 min",
        bars: [
          { label: "Humanas / Linguagens (% alunos que estudaram)", pct: 90, muted: false },
          { label: "Exatas — Matemática e Química (% alunos)", pct: 60, muted: true },
          { label: "Faixa ideal 6–10 min (52 sessões · +32% aproveitamento)", pct: 32, muted: false },
          { label: "Faixa 3–6 min (123 sessões · +29% aproveitamento)", pct: 29, muted: true },
          { label: "Faixa > 10 min (14 sessões · +22% — início de dispersão)", pct: 22, muted: true }
        ],
        quote: {
          tag: "Relato de aluno em entrevista",
          text: "Pedi para solucionar uma equação de estequiometria e ele perguntou tudo, o que era ácido, o que era base, mas não resolveu a equação."
        }
      },
      {
        type: "text",
        title: "03. Retenção Semanal: Escola A vs. Escola B (2 sedes)",
        paragraphs: [
          "Ao comparar as instituições no PostHog, vimos um contraste entre volume recorrente e uso disperso: a Escola A somou 142 sessões (26 alunos, 103 válidas) e sustentou hábito real ao longo das 4 semanas (118 → 32 → 57 → 44) porque ancorou a plataforma em tarefas pedagógicas concretas e revisão pré-prova.",
          "Já a Escola B (2 sedes) somou 131 sessões (32 alunos, 90 válidas — sendo 80 sessões / 15 alunos na Sede 1 e 51 sessões / 17 alunos na Sede 2), com pico inicial maior (145 sessões na Semana 1), mas queda contínua (20 → 18 → 14) por uso disperso em mais de 75 tópicos únicos.",
          "O dado contraintuitivo: quando os alunos da Escola B concluíam a sessão, a eficiência era até maior (+32% no agregado vs. +27% na Escola A). Isso provou que o gargalo da Escola B nunca foi a qualidade da conversa concluída, mas sim a falta de ancoragem de rotina para gerar recorrência."
        ]
      },
      {
        type: "dataviz",
        variant: "weekly-chart",
        kicker: "PostHog · Sessões por Semana",
        title: "Quem criou hábito vs. quem evaporou",
        badge: "4 semanas de acompanhamento",
        labelA: "Escola A (uso ancorado em tarefas)",
        labelB: "Escola B — 2 sedes (uso disperso)",
        weeks: [
          { label: "Sem. 1 (Kickoff)", schoolA: 118, schoolB: 145 },
          { label: "Sem. 2", schoolA: 32, schoolB: 20 },
          { label: "Sem. 3", schoolA: 57, schoolB: 18 },
          { label: "Sem. 4", schoolA: 44, schoolB: 14 }
        ],
        insights: [
          {
            title: "Escola A",
            text: "Formou hábito real ao ancorar o Raveno.AI em tarefas pedagógicas concretas e revisão pré-prova.",
            accent: true
          },
          {
            title: "Escola B (2 sedes)",
            text: "Mais de 75 tópicos únicos sem contexto de tarefa escolar levaram à queda contínua de frequência."
          }
        ]
      },
      {
        type: "text",
        title: "04. Achados Críticos de Experiência & Arquitetura",
        paragraphs: [
          "Além da diferença entre disciplinas e escolas, a análise das gravações de sessão no PostHog combinada aos relatos revelou três pontos de atrito técnico e de UX que explicavam o abandono pós-primeira sessão."
        ]
      },
      {
        type: "dataviz",
        variant: "friction-grid",
        kicker: "Diagnóstico Quali + Gravações",
        title: "Principais Gargalos Identificados",
        badge: "Causas do drop-off",
        columns: 3,
        cards: [
          {
            tag: "50% dos alunos",
            title: "Encerramento abrupto da conversa",
            desc: "Metade dos entrevistados relatou que o agente finalizava a conversa sozinho ('Por hoje é isso', 'Tchau') para cumprir o pós-teste, quebrando a fluidez e impedindo o aprofundamento."
          },
          {
            tag: "Contexto de uso",
            title: "Choque socrático no início do zero",
            desc: "Estudantes tentando tirar dúvida pontual ou aprender um assunto inédito se frustravam com perguntas em cadeia, enquanto na revisão pré-prova a abordagem gerava valor claro."
          },
          {
            tag: "Bugs & Mecânica",
            title: "Atritos de voz, timer e XP",
            desc: "Botão de mutar sem funcionar, timer gerando pressão fora da questão desafio e distorção de XP: alunos migravam para o quiz apenas por perceberem que dava mais pontos que a conversa."
          }
        ]
      },
      {
        type: "text",
        title: "05. Solução: Calibração do Agente & Direcionamento de Produto",
        paragraphs: [
          "Com as hipóteses validadas por dados reais, atuei na calibração das diretrizes do agente e estruturei ajustes de UX para resolver os atritos sem perder o propósito pedagógico do método socrático."
        ]
      },
      {
        type: "dataviz",
        variant: "solution-matrix",
        kicker: "Plano de Ação Baseado em Evidências",
        title: "Do Achado à Decisão de Produto",
        badge: "4 frentes de evolução",
        columns: 2,
        cards: [
          {
            tag: "Prompt & Turma Olímpica",
            title: "Flexibilizar nível de conteúdo e 'Não sei'",
            desc: "Remover travas que limitavam temas acima do 8º ano padrão e incluir micro-scaffolding com pergunta binária após um 'não sei', reduzindo a carga cognitiva antes de entregar a explicação."
          },
          {
            tag: "Experiência de Voz & Fluxo",
            title: "Push-to-talk e fim dos cortes bruscos",
            desc: "Com 85% das sessões afetadas por ruído de áudio (518 ocorrências), priorizamos push-to-talk, tratamento de hesitações/interrupções e remoção do encerramento automático."
          },
          {
            tag: "Disciplinas Exatas",
            title: "Apoio visual e foco em resolução",
            desc: "Prever suporte visual/algébrico para exibição de fórmulas e ajustar o prompt em Exatas para guiar a resolução de questões passo a passo."
          },
          {
            tag: "Estratégia & Retenção",
            title: "Consolidação pré-prova + papel do professor",
            desc: "Reposicionar o uso para revisão e consolidação de conteúdo, envolvendo o professor como peça central de ativação para evitar uso pulverizado e recalibrar o XP entre conversa e quiz."
          }
        ]
      }
    ]
  }
];
