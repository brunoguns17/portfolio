/* ==========================================================================
   Dados dos projetos — edite aqui para adicionar/alterar projetos.
   Campos:
     id, name, repo (nome no GitHub), year, category (desktop|mobile|web|academico)
     featured (bool), summary (1 frase), description (array de parágrafos)
     highlights (lista de pontos, opcional), tech (array — ver TECH abaixo)
     images (array {src, alt, fit?}) — se vazio, uma capa é gerada com `cover`
     cover: { hue, code } ou { hue, wave: true }
     live (URL publicada, opcional), extra ({label, url}, opcional)
   ========================================================================== */

const GH = "https://github.com/brunoguns17";

/* Grupo de cada tecnologia (seção "Stack"), cor do marcador e ícone.
   icon: arquivo em assets/img/tech/<icon>.svg
   mono: true = ícone monocromático (é pintado com a cor do texto, funciona nos dois temas) */
window.TECH = {
  "C++":              { group: "Linguagens", color: "#f34b7d", icon: "cpp" },
  "C":                { group: "Linguagens", color: "#a8b9cc", icon: "c" },
  "Python":           { group: "Linguagens", color: "#3572a5", icon: "python" },
  "JavaScript":       { group: "Linguagens", color: "#f1e05a", icon: "javascript" },
  "TypeScript":       { group: "Linguagens", color: "#3178c6", icon: "typescript" },
  "Kotlin":           { group: "Linguagens", color: "#7f52ff", icon: "kotlin" },
  "HTML":             { group: "Linguagens", color: "#e34c26", icon: "html" },
  "CSS":              { group: "Linguagens", color: "#663399", icon: "css" },
  "PowerShell":       { group: "Linguagens", color: "#5391fe", icon: "powershell" },

  "JUCE":             { group: "Frameworks & bibliotecas", color: "#8dc63f", icon: "juce", mono: true },
  "React Native":     { group: "Frameworks & bibliotecas", color: "#61dafb", icon: "react" },
  "Expo":             { group: "Frameworks & bibliotecas", color: "#a0a0a0", icon: "expo", mono: true },
  "Jetpack Compose":  { group: "Frameworks & bibliotecas", color: "#4285f4", icon: "compose" },
  "CameraX":          { group: "Frameworks & bibliotecas", color: "#3ddc84", icon: "android" },
  "ML Kit":           { group: "Frameworks & bibliotecas", color: "#4285f4" },
  "PDFBox":           { group: "Frameworks & bibliotecas", color: "#d22128" },
  "Capacitor":        { group: "Frameworks & bibliotecas", color: "#119eff", icon: "capacitor" },
  "React Navigation": { group: "Frameworks & bibliotecas", color: "#8b5cf6" },
  "Zustand":          { group: "Frameworks & bibliotecas", color: "#c08a3e" },
  "Reanimated":       { group: "Frameworks & bibliotecas", color: "#782afe" },
  "Tailwind CSS":     { group: "Frameworks & bibliotecas", color: "#38bdf8", icon: "tailwind" },
  "Bootstrap":        { group: "Frameworks & bibliotecas", color: "#7952b3", icon: "bootstrap" },
  "Tkinter":          { group: "Frameworks & bibliotecas", color: "#ffd43b", icon: "python" },
  "Pillow":           { group: "Frameworks & bibliotecas", color: "#3572a5", icon: "python" },
  "Turtle":           { group: "Frameworks & bibliotecas", color: "#4caf50", icon: "python" },

  "VST3":             { group: "Sistemas & áudio", color: "#c8102e", icon: "steinberg", mono: true },
  "ASIO SDK":         { group: "Sistemas & áudio", color: "#e2001a", icon: "steinberg", mono: true },
  "WASAPI":           { group: "Sistemas & áudio", color: "#0078d4", icon: "windows" },
  "COM":              { group: "Sistemas & áudio", color: "#5c2d91", icon: "windows" },
  "Win32 API":        { group: "Sistemas & áudio", color: "#00a4ef", icon: "windows" },
  "MMCSS":            { group: "Sistemas & áudio", color: "#2b88d8", icon: "windows" },
  "FFmpeg":           { group: "Sistemas & áudio", color: "#007808", icon: "ffmpeg", mono: true },
  "expo-av":          { group: "Sistemas & áudio", color: "#f59e0b", icon: "expo", mono: true },
  "DSP":              { group: "Sistemas & áudio", color: "#a78bfa" },

  "Realm":            { group: "Dados & APIs", color: "#39477f", icon: "realm", mono: true },
  "AsyncStorage":     { group: "Dados & APIs", color: "#61dafb", icon: "react" },
  "REST API":         { group: "Dados & APIs", color: "#5ee08f" },
  "pytubefix":        { group: "Dados & APIs", color: "#ff0000", icon: "youtube", mono: true },
  "Geolocalização":   { group: "Dados & APIs", color: "#34a853" },

  "CMake":            { group: "Build, deploy & ferramentas", color: "#064f8c", icon: "cmake" },
  "MSVC":             { group: "Build, deploy & ferramentas", color: "#68217a", icon: "msvc" },
  "Inno Setup":       { group: "Build, deploy & ferramentas", color: "#264de4" },
  "GitHub Releases":  { group: "Build, deploy & ferramentas", color: "#8b949e", icon: "github", mono: true },
  "PyInstaller":      { group: "Build, deploy & ferramentas", color: "#3572a5", icon: "python" },
  "EAS Build":        { group: "Build, deploy & ferramentas", color: "#a0a0a0", icon: "expo", mono: true },
  "Vercel":           { group: "Build, deploy & ferramentas", color: "#ededed", icon: "vercel", mono: true },
  "Git":              { group: "Build, deploy & ferramentas", color: "#f05032", icon: "git" },

  "Java":             { group: "Linguagens", color: "#b07219", icon: "java" },
  "Haskell":          { group: "Linguagens", color: "#5e5086", icon: "haskell" },
  "Node.js":          { group: "Frameworks & bibliotecas", color: "#5fa04e", icon: "nodejs" },
  "Express":          { group: "Frameworks & bibliotecas", color: "#ededed", icon: "express", mono: true },
  "React":            { group: "Frameworks & bibliotecas", color: "#61dafb", icon: "react" },
  "Vite":             { group: "Build, deploy & ferramentas", color: "#646cff", icon: "vite" },
  "Axios":            { group: "Dados & APIs", color: "#5a29e4", icon: "axios" },
  "JWT":              { group: "Dados & APIs", color: "#d63aff", icon: "jwt", mono: true },
  "PostgreSQL":       { group: "Bancos de dados", color: "#336791", icon: "postgresql" },
  "MySQL":            { group: "Bancos de dados", color: "#00618a", icon: "mysql" },
  "SQLite":           { group: "Bancos de dados", color: "#0f80cc", icon: "sqlite" },
  "GitHub":           { group: "Build, deploy & ferramentas", color: "#8b949e", icon: "github", mono: true },
  "VS Code":          { group: "Build, deploy & ferramentas", color: "#007acc", icon: "vscode" },
  "Windows":          { group: "Sistemas & áudio", color: "#0078d4", icon: "windows" },

  "Metaheurísticas":  { group: "Conceitos", color: "#3ddc97" },
  "POO":              { group: "Conceitos", color: "#9c9a90" },
  "CRUD":             { group: "Conceitos", color: "#9c9a90" },
  "Multithreading":   { group: "Conceitos", color: "#9c9a90" },
  "Tempo real":       { group: "Conceitos", color: "#ff6b5e" },
};

/* Mural de ícones do painel do topo: tudo com que já programei
   (inclui tecnologias de repositórios privados, como o backend Node/Express + PostgreSQL). */
window.MURAL = [
  // Linguagens
  "C++", "C", "Python", "Java", "Kotlin", "JavaScript", "TypeScript", "Haskell", "HTML", "CSS",
  // Frameworks & bibliotecas
  "Node.js", "Express", "React", "React Native", "Expo", "Jetpack Compose", "Capacitor", "JUCE", "Tailwind CSS", "Bootstrap", "Axios",
  // Bancos de dados
  "PostgreSQL", "MySQL", "SQLite", "Realm",
  // Versionamento
  "Git",
];

window.CATEGORIES = {
  desktop:   "Desktop & sistemas",
  mobile:    "Mobile",
  web:       "Web",
  academico: "Acadêmico",
};

window.PROJECTS = [
  {
    id: "fullstacklab",
    name: "Full Stack Lab",
    repo: null,              // código privado: sem links para o repositório
    private: true,
    year: 2026,
    category: "desktop",
    featured: true,
    summary: "Plugin de guitarra (VST3 e Standalone) com a cadeia completa de 7 amplificadores, pedais, gabinete com IRs e efeitos, tudo numa janela só.",
    description: [
      "Simulador de rig de guitarra para Windows, distribuído como plugin VST3 e como aplicativo Standalone com suporte a ASIO. A cadeia de sinal tem 9 blocos, cada um ligado por um footswitch, como numa pedaleira: Drop + Gate, compressor, overdrive, amplificador, EQ de 7 bandas, carregador de IR, modulação, delay com solo boost e reverb.",
      "São 7 amplificadores inspirados em clássicos do rock e do metal (Dual Rectifier, JCM800, JMP-1, Friedman, Jubilee, SVT e Bogner), 6 overdrives/distorções, 31 respostas de impulso (IRs) de fábrica para os gabinetes e suporte a IRs próprios em .wav, além de afinador, presets e zoom da interface.",
      "Desenhei a interface para reproduzir os painéis dos equipamentos reais e escrevi o processamento de áudio (DSP) do zero, em C++ com o framework JUCE.",
    ],
    highlights: [
      "Cadeia de 9 blocos com footswitches, afinador e presets",
      "7 amps, 6 drives, modulações, delay com solo boost e reverbs",
      "Cab simulator com 31 IRs de fábrica + carregamento de IR .wav",
      "Plugin VST3 e app Standalone com ASIO, build via CMake",
    ],
    tech: ["C++", "JUCE", "VST3", "DSP", "Tempo real", "CMake"],
    images: [
      { src: "assets/img/projects/fullstacklab-rectifier.jpg", alt: "Janela do Full Stack Lab com a cadeia de efeitos no topo, cabeçote Dual Rectifier e footswitches" },
      { src: "assets/img/projects/fullstacklab-amp2.jpg", alt: "Full Stack Lab com outro modelo de amplificador selecionado" },
      { src: "assets/img/projects/fullstacklab-amp3.jpg", alt: "Full Stack Lab exibindo mais um amplificador da coleção" },
      { src: "assets/img/projects/fullstacklab-amp4.jpg", alt: "Full Stack Lab com amplificador e cadeia de pedais" },
      { src: "assets/img/projects/fullstacklab-pedais.jpg", alt: "Todos os pedais e amplificadores do Full Stack Lab lado a lado", fit: "contain" },
    ],
  },
  {
    id: "nanoaudio",
    name: "nanoAudio Driver",
    repo: "nanoAudioDriver",
    year: 2026,
    category: "desktop",
    featured: true,
    summary: "Driver ASIO universal para Windows, feito sobre o WASAPI Low Latency, como alternativa moderna ao ASIO4ALL.",
    description: [
      "Driver ASIO escrito em C++ (servidor COM in-process 64 e 32 bits) para Windows 10 e 11, construído sobre a API nativa WASAPI e compatível com a especificação binária do Steinberg ASIO SDK 2.3.",
      "Com ele dá para usar uma DAW (Reaper, FL Studio, Ableton) e o áudio do Windows (YouTube, Spotify, Discord) ao mesmo tempo, com latência ultrabaixa. A placa de som não fica presa a um programa só, e o \"X vermelho\" do ASIO4ALL não aparece.",
      "Tem painel de controle gráfico em Win32, atualizador automático que consulta as releases do GitHub e instalador gráfico feito com Inno Setup.",
    ],
    highlights: [
      "Loop event-driven sem alocações na thread de tempo real, registrado no MMCSS com perfil \"Pro Audio\"",
      "Calibração automática de buffer conforme o hardware e FIFO de entrada com reamostrador sinc + Kaiser",
      "Conversão automática de sample rate (44,1 ↔ 48 kHz) e compensação de volume do Windows",
      "Build com CMake/MSVC e instalador de um clique (.bat + Inno Setup)",
    ],
    tech: ["C++", "WASAPI", "ASIO SDK", "COM", "Win32 API", "MMCSS", "DSP", "Tempo real", "Multithreading", "CMake", "MSVC", "Inno Setup", "PowerShell", "GitHub Releases"],
    images: [],
    cover: { hue: 262, wave: true },
    extra: { label: "Baixar instalador", url: `${GH}/nanoAudioDriver/releases/latest` },
  },
  {
    id: "smartslp",
    name: "SmartSLP",
    repo: "FerramentaSLP",
    year: 2026,
    category: "desktop",
    featured: true,
    summary: "Aplicação desktop de engenharia para planejar e otimizar layouts de fábrica com SLP e metaheurísticas.",
    description: [
      "Ferramenta para engenharia de produção que aplica o método SLP (Systematic Layout Planning) no projeto de layouts industriais: cadastro de setores e máquinas, matriz de restrições, diagrama de proximidade e desenho do galpão/canteiro.",
      "Um módulo de otimização por metaheurística gera e compara automaticamente alternativas de arranjo, ranqueadas por custo de eficiência. O projeto também tem uma landing page publicada na Vercel para download do instalador e contato.",
    ],
    highlights: [
      "Fluxo em 5 etapas: Elementos → Restrições → Diagrama SLP → Projeto → Otimização",
      "Busca metaheurística com intensidade ajustável e comparação de múltiplos layouts",
      "Landing page responsiva com Tailwind CSS e deploy contínuo na Vercel",
    ],
    tech: ["Metaheurísticas", "HTML", "Tailwind CSS", "JavaScript", "Vercel"],
    images: [
      { src: "assets/img/projects/smartslp-otimizacao.jpg", alt: "Tela de otimização de layout do SmartSLP mostrando setores posicionados no canteiro" },
      { src: "assets/img/projects/smartslp-elementos.jpg", alt: "Tela de cadastro de elementos do SmartSLP com tabela de setores e dimensões" },
    ],
    live: "https://ferramenta-slp.vercel.app",
  },
  {
    id: "scanner-docs",
    name: "Scanner Docs",
    repo: null,              // repositório privado: sem links
    private: true,
    year: 2026,
    category: "mobile",
    featured: true,
    summary: "App Android nativo que escaneia papéis com a câmera, reconhece o texto no próprio aparelho e edita PDF e Word.",
    description: [
      "Scanner de documentos para Android 9 ou mais novo, escrito em Kotlin com Jetpack Compose. A câmera mostra o contorno da folha ao vivo e dispara sozinha quando a página está firme. Depois dá para ajustar o recorte, aplicar filtros e salvar em PDF com texto pesquisável ou em Word.",
      "O app também abre documentos prontos: no PDF, dá para selecionar palavras, marcar em 4 cores, alterar, apagar e copiar texto. No editor, há negrito, itálico, sublinhado e localizar e substituir. Ele lê ainda DOC, ODT, RTF, HTML, XLSX e PPTX, e salva uma cópia do texto em Word.",
      "O reconhecimento de texto e as conversões rodam no celular. A detecção da folha, os filtros de imagem e a leitura dos formatos de documento são código Kotlin meu, coberto por testes.",
    ],
    highlights: [
      "Detecção de bordas ao vivo, disparo automático e correção de perspectiva",
      "OCR no aparelho e PDF com texto pesquisável",
      "Marca-texto e edição de texto direto no PDF",
      "10 opções de filtro, incluindo a que remove sombras e deixa o papel branco",
    ],
    tech: ["Kotlin", "Jetpack Compose", "CameraX", "ML Kit", "PDFBox"],
    images: [
      { src: "assets/img/projects/scannerdocs-capa.jpg", alt: "Três telas do Scanner Docs: recorte da folha, filtros e PDF com palavras marcadas" },
      { src: "assets/img/projects/scannerdocs-recorte.jpg", alt: "Scanner Docs com as bordas de uma folha fotografada detectadas automaticamente" },
      { src: "assets/img/projects/scannerdocs-filtros.jpg", alt: "Filtro Escaneado aplicado à foto, com o papel branco e sem sombras" },
      { src: "assets/img/projects/scannerdocs-pdf.jpg", alt: "PDF aberto no Scanner Docs com palavras marcadas em amarelo e verde" },
      { src: "assets/img/projects/scannerdocs-lista.jpg", alt: "Lista de documentos do Scanner Docs com prévia da primeira página" },
    ],
  },
  {
    id: "agenda-estudio",
    name: "Agenda do Estúdio",
    repo: null,              // código não publicado: sem links
    private: true,
    year: 2026,
    category: "mobile",
    featured: true,
    summary: "App Android para tatuadores: sessões, clientes, pagamentos e relatórios, tudo offline e guardado no próprio celular.",
    description: [
      "Agenda para estúdio de tatuagem que acompanha projetos feitos em várias sessões: quantas faltam, quanto já foi pago e quando é a próxima. O app não deixa marcar dois clientes no mesmo horário e já conta o tempo de higienização da bancada.",
      "Não tem servidor nem mensalidade. Os dados ficam em um banco SQLite no aparelho, com backup em arquivo e bloqueio opcional por digital ou PIN. O lembrete toca mesmo com o app fechado e abre o WhatsApp com a mensagem do cliente pronta para enviar.",
      "A interface é feita em React e TypeScript e vira app Android com o Capacitor. Um roteador local responde às telas como se fosse uma API, e as regras de negócio têm testes automatizados.",
    ],
    highlights: [
      "Projetos com várias sessões, progresso e controle de pagamento",
      "Lembretes pelo alarme do Android e mensagem pronta no WhatsApp",
      "Relatórios por período, com exportação em PDF",
      "Funciona offline, com backup e bloqueio por digital ou PIN",
    ],
    tech: ["TypeScript", "React", "Capacitor", "SQLite", "Vite"],
    images: [
      { src: "assets/img/projects/agendaestudio-capa.jpg", alt: "Três telas da Agenda do Estúdio: agenda do dia, projeto e relatórios, com dados fictícios" },
      { src: "assets/img/projects/agendaestudio-agenda.jpg", alt: "Agenda do dia com três sessões de tatuagem marcadas" },
      { src: "assets/img/projects/agendaestudio-projeto.jpg", alt: "Projeto de tatuagem com duas de quatro sessões finalizadas e valor já pago" },
      { src: "assets/img/projects/agendaestudio-sessao.jpg", alt: "Detalhes de uma sessão com horário, cliente e pagamento" },
      { src: "assets/img/projects/agendaestudio-relatorios.jpg", alt: "Relatório mensal com total faturado e divisão por forma de pagamento" },
    ],
  },
  {
    id: "samplepads",
    name: "Sample Pads",
    repo: "Sample-Pads",
    year: 2025,
    category: "mobile",
    featured: true,
    summary: "App de pads para disparar samples ao vivo. Feito por músicos, para músicos.",
    description: [
      "App para disparar samples ao vivo sem falhar no meio do show. Você carrega o som, toca, e ele funciona.",
      "Tem motor de áudio próprio em um hook (useAudioEngine), mixer master, projetos salvos no aparelho, cores personalizáveis para os pads e navegação por drawer.",
    ],
    highlights: [
      "Motor de áudio com expo-av e importação de arquivos do aparelho",
      "Estado global com Zustand e persistência com AsyncStorage",
      "Arquitetura organizada em components, hooks, services e constants",
      "Build e distribuição configurados com EAS",
    ],
    tech: ["React Native", "Expo", "JavaScript", "expo-av", "Zustand", "AsyncStorage", "React Navigation", "Reanimated", "EAS Build"],
    images: [
      { src: "assets/img/projects/samplepads.jpg", alt: "Logo do Sample Pads em neon rosa e roxo" },
    ],
  },
  {
    id: "social-stigma",
    name: "Social Stigma",
    repo: "site-social-stigma",
    year: 2026,
    category: "web",
    summary: "Site oficial da minha banda de nu metal, com vídeos, fotos, agenda e contato para shows.",
    description: [
      "Site da Social Stigma, banda de nu metal de Jaguaruana (CE) em que toco baixo. Quem quer contratar encontra vídeos ao vivo, os formatos de show, fotos, agenda e contato em uma página só.",
      "Fiz em HTML, CSS e JavaScript puros, sem framework. Vídeos, agenda e integrantes ficam em um arquivo de configuração, e um script em Python prepara as fotos da galeria. O site tem dados estruturados, sitemap e llms.txt para buscadores e assistentes de IA.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Python", "Pillow", "Vercel"],
    images: [
      { src: "assets/img/projects/socialstigma-topo.jpg", alt: "Topo do site da Social Stigma com o logo da banda sobre foto de show" },
      { src: "assets/img/projects/socialstigma-videos.jpg", alt: "Seção Ao vivo do site com vídeos da banda" },
      { src: "assets/img/projects/socialstigma-shows.jpg", alt: "Seção Escolha o show com três formatos de apresentação" },
      { src: "assets/img/projects/socialstigma-fotos.jpg", alt: "Galeria de fotos de shows da banda" },
    ],
    live: "https://www.socialstigma.com.br",
  },
  {
    id: "agenda-shows",
    name: "Agenda de Shows",
    repo: "agenda-shows",
    year: 2025,
    category: "mobile",
    summary: "App para organizar shows e eventos com local, imagens e informações essenciais.",
    description: [
      "App para cadastrar, editar e consultar shows e eventos.",
      "Usa o banco local Realm para funcionar offline, pega a localização do evento, permite escolher imagens e tem campos com máscara de entrada.",
    ],
    tech: ["TypeScript", "React Native", "Expo", "Realm", "Geolocalização", "React Navigation"],
    images: [],
    cover: { hue: 280, code: `<span class="k">const</span> show = realm.<span class="k">create</span>(<span class="s">"Show"</span>, {\n  local, data, cache,\n  coords: <span class="k">await</span> getLocation(),\n});` },
  },
  {
    id: "pytubesaver",
    name: "pyTubeSaver",
    repo: "pyTubeSaver",
    year: 2025,
    category: "desktop",
    summary: "App desktop em Python para baixar vídeos e áudios do YouTube, com escolha de qualidade.",
    description: [
      "Aplicação desktop com interface gráfica em Tkinter para baixar vídeos ou apenas o áudio do YouTube: cole o link, escolha a qualidade e a pasta de destino, e baixe.",
      "Os downloads rodam em uma thread separada para manter a interface responsiva, o FFmpeg junta as faixas de áudio e vídeo em alta qualidade e o app é empacotado como executável para Windows com PyInstaller.",
    ],
    tech: ["Python", "Tkinter", "pytubefix", "FFmpeg", "Pillow", "Multithreading", "PyInstaller"],
    images: [
      { src: "assets/img/projects/pytube.jpg", alt: "Janela do PyTube com campo de link, opção vídeo ou apenas áudio, qualidade e pasta de destino", fit: "contain" },
    ],
  },
  {
    id: "meu-site",
    name: "Meu primeiro site",
    repo: "meu-site",
    year: 2022,
    category: "web",
    summary: "Primeira versão do meu site pessoal, com projetos, sobre mim e depoimentos.",
    description: [
      "Site pessoal estático com apresentação, vitrine de projetos mobile, seção sobre mim e depoimentos. Construído com HTML e Bootstrap e publicado na Vercel.",
    ],
    tech: ["HTML", "CSS", "Bootstrap", "Vercel"],
    images: [],
    cover: { hue: 210, code: `&lt;<span class="k">section</span> class=<span class="s">"jumbotron"</span>&gt;\n  &lt;<span class="k">h1</span>&gt;Bruno Gustavo&lt;/<span class="k">h1</span>&gt;\n  &lt;<span class="k">p</span>&gt;Software Developer&lt;/<span class="k">p</span>&gt;\n&lt;/<span class="k">section</span>&gt;` },
  },
  {
    id: "imhere",
    name: "imhere",
    repo: "imhere",
    year: 2022,
    category: "mobile",
    summary: "App de lista de presença para eventos, feito na trilha React Native do Ignite.",
    description: [
      "Aplicativo de controle de participantes de um evento: adicionar e remover pessoas da lista, com validações e feedback por alertas.",
      "Projeto do primeiro módulo da trilha de React Native do Ignite (Rocketseat), com foco em componentes, estado e listas performáticas.",
    ],
    tech: ["TypeScript", "React Native", "Expo"],
    images: [
      { src: "assets/img/projects/imhere.gif", alt: "Demonstração em vídeo do app imhere rodando no Expo Go" },
    ],
    cover: { hue: 150, code: `<span class="k">function</span> handleParticipantAdd() {\n  <span class="k">if</span> (participants.includes(name))\n    <span class="k">return</span> Alert.alert(<span class="s">"Já existe"</span>);\n  setParticipants(p =&gt; [...p, name]);\n}` },
    coverFirst: true,
  },
  {
    id: "urlshortener",
    name: "URLshortener",
    repo: "URLshortener",
    year: 2021,
    category: "mobile",
    summary: "Encurtador de links mobile com apelido personalizado e cópia rápida.",
    description: [
      "Aplicativo que encurta links consumindo a API do cutt.ly, permitindo escolher um apelido personalizado para a URL curta e copiá-la para a área de transferência.",
    ],
    tech: ["React Native", "Expo", "JavaScript", "REST API"],
    images: [
      { src: "assets/img/projects/urlshortener.jpg", alt: "Tela do URLshortener encurtando um link", fit: "contain" },
    ],
  },
  {
    id: "password-generator",
    name: "Gerador de Senhas",
    repo: "password-generator-react-native-expo",
    year: 2021,
    category: "mobile",
    summary: "Gera senhas fortes com tamanho ajustável e cópia em um toque.",
    description: [
      "Gerador automático de senhas seguras: o usuário escolhe o tamanho em um slider e copia a senha gerada para a área de transferência com um toque.",
    ],
    tech: ["React Native", "Expo", "JavaScript"],
    images: [],
    cover: { hue: 120, code: `<span class="k">const</span> charset = <span class="s">"abc…XYZ0123456789"</span>;\n<span class="k">for</span> (<span class="k">let</span> i = 0; i &lt; size; i++)\n  pass += charset[rand(n)];\nClipboard.<span class="k">setString</span>(pass);` },
  },
  {
    id: "eer",
    name: "App EER",
    repo: "App_EER_React-native-expo",
    year: 2020,
    category: "mobile",
    summary: "App de nutrição que calcula a Necessidade Energética Estimada (EER) em kcal.",
    description: [
      "App de nutrição que calcula a Necessidade Energética Estimada (EER) em quilocalorias a partir de sexo, idade, coeficiente de atividade física (CAF), peso e altura.",
      "Meu primeiro app com React Native e Expo.",
    ],
    tech: ["React Native", "Expo", "JavaScript"],
    images: [
      { src: "assets/img/projects/eer.jpg", alt: "Tela do App EER com formulário e resultado em kcal", fit: "contain" },
      { src: "assets/img/projects/eer-splash.jpg", alt: "Splash screen do App EER", fit: "contain" },
    ],
  },
  {
    id: "pingpow",
    name: "PingPow",
    repo: "Trabalho-Final-FUP-PingPow-game",
    year: 2022,
    category: "academico",
    summary: "Jogo de ping-pong espacial em Python com trilha sonora e efeitos.",
    description: [
      "Trabalho final da disciplina de Fundamentos de Programação (UFC): um jogo de ping-pong com tema espacial feito com o módulo turtle do Python, com telas ilustradas, trilha sonora, torcida e efeitos de impacto.",
    ],
    tech: ["Python", "Turtle"],
    images: [
      { src: "assets/img/projects/pingpow-capa.jpg", alt: "Tela inicial do jogo PingPow com planetas e foguete" },
      { src: "assets/img/projects/pingpow-1.jpg", alt: "Cenário espacial do PingPow com astronauta" },
      { src: "assets/img/projects/pingpow-2.jpg", alt: "Fundo da arena de jogo do PingPow" },
    ],
  },
  {
    id: "turtle-space",
    name: "Turtle Space",
    repo: "Trabalho-01-de-FUP---Geme-Turtle",
    year: 2022,
    category: "academico",
    summary: "Jogo estilo \"snake\" no espaço, feito em Python com turtle.",
    description: [
      "Primeiro trabalho de Fundamentos de Programação: um jogo em que a tartaruga percorre o espaço coletando itens, com placar, sons de início, coleta e game over.",
    ],
    tech: ["Python", "Turtle"],
    images: [
      { src: "assets/img/projects/turtle-space.gif", alt: "Fundo animado de nebulosa do jogo Turtle Space" },
    ],
  },
  {
    id: "cadastro-loja",
    name: "Cadastro de Loja",
    repo: "Trabalho-02-FUP-Cadastro-de-loja",
    year: 2022,
    category: "academico",
    summary: "Sistema de cadastro e login de clientes em terminal, em Python.",
    description: [
      "Sistema de terminal para cadastro de clientes de uma loja, com login, validação de usuário duplicado e saída colorida com códigos ANSI.",
    ],
    tech: ["Python", "CRUD"],
    images: [],
    cover: { hue: 200, code: `<span class="k">def</span> cadastrar():\n  login = input(<span class="s">"Login: "</span>)\n  <span class="k">if</span> login <span class="k">in</span> clientes:\n    print(<span class="s">"Esse login pertence a outro usuário"</span>)` },
  },
  {
    id: "crud-c",
    name: "CRUD LAB (C)",
    repo: "CRUD_LAB",
    year: 2022,
    category: "academico",
    summary: "CRUD em C com structs e módulos separados por operação.",
    description: [
      "Trabalho de Laboratório de Programação: CRUD completo em C, com structs e cada operação (Create, Read, Put, Delete) isolada em seu próprio header.",
    ],
    tech: ["C", "CRUD"],
    images: [],
    cover: { hue: 220, code: `<span class="k">#include</span> <span class="s">"Structs.h"</span>\n<span class="k">#include</span> <span class="s">"Create.h"</span>\n<span class="k">#include</span> <span class="s">"Read.h"</span>\n<span class="k">#include</span> <span class="s">"Put.h"</span>\n<span class="k">#include</span> <span class="s">"Delete.h"</span>` },
  },
  {
    id: "crud-cpp",
    name: "CRUD LAB (C++)",
    repo: "CRUD-LAB-Cpp",
    year: 2022,
    category: "academico",
    summary: "O mesmo CRUD reescrito em C++ com orientação a objetos.",
    description: [
      "Versão em C++ do CRUD de laboratório, reorganizada com classes e programação orientada a objetos.",
    ],
    tech: ["C++", "POO", "CRUD"],
    images: [],
    cover: { hue: 330, code: `<span class="k">class</span> Registro {\n<span class="k">public</span>:\n  <span class="k">void</span> create();  <span class="k">void</span> read();\n  <span class="k">void</span> put();     <span class="k">void</span> remove();\n};` },
  },
];

window.GH = GH;
