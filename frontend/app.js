function resolveApiBase() {
  const fromQuery = new URLSearchParams(window.location.search).get("api");
  if (fromQuery) {
    return fromQuery.replace(/\/+$/, "");
  }

  const host = window.location.hostname;
  const protocol = window.location.protocol;
  const isLocal = host === "localhost" || host === "127.0.0.1";

  if (isLocal) {
    return `${protocol}//${host}:8787`;
  }

  return "https://cyberlingo-api.hi-c21.workers.dev";
}

const API_BASE = resolveApiBase();
const SUPPORTED_LANGUAGES = ["en", "pt", "es"];

const I18N = {
  en: {
    heroEyebrow: "Micro-Learning Journey",
    heroSubtitle: "Learn cybersecurity like a game: short lessons, practical challenges, and a 6-level progression.",
    languagesTitle: "Languages",
    displayLanguage: "Display language",
    learningLanguages: "Learning languages",
    journeyTitle: "Your Journey",
    journeyHint: "Each level has one task per topic (3 questions). Complete all topic tasks to unlock the next level.",
    topicsTitle: "Topics",
    refresh: "Refresh",
    lessonsWord: "lessons",
    complete: "Complete",
    enabled: "Enabled",
    locked: "Locked",
    completeLevelAction: "Complete level",
    progress: "complete",
    noTopics: "No topics available yet.",
    activePrefix: "Display",
    enabledPrefix: "Practice",
    streak: "Streak",
    xp: "XP",
    rank: "Rank",
    rookie: "Cadet",
    agent: "Soldier",
    elite: "Officer",
    patentRecruit: "Recruit",
    patentPrivate: "Private",
    patentSpecialist: "Specialist",
    patentCorporal: "Corporal",
    patentSergeant: "Sergeant",
    patentWarrant: "Warrant Officer",
    patentChief: "Chief Sergeant",
    patentLieutenant: "Lieutenant",
    patentMajor: "Major",
    patentLtColonel: "Lieutenant Colonel",
    patentColonel: "Colonel",
    patentBrigadier: "Brigadier",
    patentCaptain: "Captain",
    patentMajorGeneral: "Major General",
    patentLtGeneral: "Lieutenant General",
    patentMarshal: "Marshal",
    patentGeneral: "General",
    moduleLocked: "Module locked",
    menuLearn: "Learn",
    menuTopics: "Topics",
    menuRanking: "Ranking",
    menuProfile: "Profile",
    rankingTitle: "Ranking",
    profileTitle: "Profile",
    activeLanguageLabel: "Active language",
    unlockedModulesLabel: "Unlocked modules",
    completedLevelsLabel: "Completed levels",
    accountTitle: "Account",
    nameLabel: "Name",
    emailLabel: "Email",
    currentPasswordLabel: "Current password",
    passwordLabel: "Password",
    saveProfile: "Save profile",
    logout: "Logout",
    authSubtitle: "Sign in or create your account to start learning.",
    login: "Login",
    createAccount: "Create Account",
    registerPrompt: "No account yet?",
    backToLogin: "Back to Login",
    registerInfo: "Create your account with email and password to start your learning journey.",
    levelWord: "Level",
    topicsCompleted: "topics completed",
    cidQuestionsLabel: "3 questions",
    taskLabel: "Task: {topic}",
    challengeProgressLabel: "{topic} • Question {index} of {total}",
    challengeCheck: "Check",
    challengeSelectPrompt: "Select an option and press Check.",
    incorrectTeach: "Not this time. Review this concept: {answer}.",
    correctCelebrate: "Great job!",
    correctAlready: "Correct. Already completed.",
    correctWithXp: "Correct! +{xp} XP",
    streakBonusWithXp: "🔥 Streak increased to {streak}! +{xp} XP bonus",
    levelBonusWithXp: "🏆 Level {level} completed! +{xp} XP bonus",
    incorrectNoXp: "Incorrect. No XP for this one.",
    taskDone: "Task completed.",
    taskRetry: "Task finished. Retry to get all answers correct.",
    noRankingData: "No ranking data",
    profileUpdated: "Profile updated.",
    loginFailed: "Login failed.",
    signupFailed: "Sign-up failed.",
    profileUpdateFailed: "Could not update profile.",
    challengeExit: "Exit",
    challengeCloseAria: "Close challenge",
    youSuffix: " (You)"
  },
  pt: {
    heroEyebrow: "Jornada de Micro Aprendizagem",
    heroSubtitle: "Aprenda cibersegurança como um jogo: lições curtas, desafios práticos e progressão em 6 níveis.",
    languagesTitle: "Idiomas",
    displayLanguage: "Idioma de exibição",
    learningLanguages: "Idiomas de estudo",
    journeyTitle: "Sua Jornada",
    journeyHint: "Cada nível tem uma tarefa por tópico (3 questões). Conclua todas as tarefas dos tópicos para liberar o próximo nível.",
    topicsTitle: "Tópicos",
    refresh: "Atualizar",
    lessonsWord: "lições",
    complete: "Concluído",
    enabled: "Liberado",
    locked: "Bloqueado",
    completeLevelAction: "Concluir nível",
    progress: "concluído",
    noTopics: "Nenhum tópico disponível ainda.",
    activePrefix: "Exibição",
    enabledPrefix: "Prática",
    streak: "Sequência",
    xp: "XP",
    rank: "Patente",
    rookie: "Cadete",
    agent: "Soldado",
    elite: "Oficial",
    patentRecruit: "Recruta",
    patentPrivate: "Soldado",
    patentSpecialist: "Especialista",
    patentCorporal: "Cabo",
    patentSergeant: "Sargento",
    patentWarrant: "Suboficial",
    patentChief: "Subtenente",
    patentLieutenant: "Tenente",
    patentMajor: "Major",
    patentLtColonel: "Tenente-Coronel",
    patentColonel: "Coronel",
    patentBrigadier: "Brigadeiro",
    patentCaptain: "Capitão",
    patentMajorGeneral: "Major-General",
    patentLtGeneral: "Tenente-General",
    patentMarshal: "Marechal",
    patentGeneral: "General",
    moduleLocked: "Módulo bloqueado",
    menuLearn: "Aprender",
    menuTopics: "Tópicos",
    menuRanking: "Ranking",
    menuProfile: "Perfil",
    rankingTitle: "Ranking",
    profileTitle: "Perfil",
    activeLanguageLabel: "Idioma ativo",
    unlockedModulesLabel: "Módulos liberados",
    completedLevelsLabel: "Níveis concluídos",
    accountTitle: "Conta",
    nameLabel: "Nome",
    emailLabel: "Email",
    currentPasswordLabel: "Senha atual",
    passwordLabel: "Senha",
    saveProfile: "Salvar perfil",
    logout: "Sair",
    authSubtitle: "Entre ou crie sua conta para começar a aprender.",
    login: "Entrar",
    createAccount: "Criar conta",
    registerPrompt: "Não tem conta?",
    backToLogin: "Voltar ao login",
    registerInfo: "Crie sua conta com email e senha para iniciar sua jornada de aprendizado.",
    levelWord: "Nível",
    topicsCompleted: "tópicos concluídos",
    cidQuestionsLabel: "3 questões",
    taskLabel: "Tarefa: {topic}",
    challengeProgressLabel: "{topic} • Questão {index} de {total}",
    challengeCheck: "Verificar",
    challengeSelectPrompt: "Selecione uma opção e clique em Verificar.",
    incorrectTeach: "Não foi dessa vez. Revise este conceito: {answer}.",
    correctCelebrate: "Boa!",
    correctAlready: "Correto. Já concluído.",
    correctWithXp: "Correto! +{xp} XP",
    streakBonusWithXp: "🔥 Sequência aumentou para {streak}! +{xp} XP de bônus",
    levelBonusWithXp: "🏆 Nível {level} concluído! +{xp} XP de bônus",
    incorrectNoXp: "Incorreto. Sem XP nesta questão.",
    taskDone: "Tarefa concluída.",
    taskRetry: "Tarefa finalizada. Refaça para acertar todas.",
    noRankingData: "Sem dados de ranking",
    profileUpdated: "Perfil atualizado.",
    loginFailed: "Falha no login.",
    signupFailed: "Falha no cadastro.",
    profileUpdateFailed: "Não foi possível atualizar o perfil.",
    challengeExit: "Sair",
    challengeCloseAria: "Fechar desafio",
    youSuffix: " (Você)"
  },
  es: {
    heroEyebrow: "Ruta de Microaprendizaje",
    heroSubtitle: "Aprende ciberseguridad como un juego: lecciones cortas, desafíos prácticos y progreso en 6 niveles.",
    languagesTitle: "Idiomas",
    displayLanguage: "Idioma de visualización",
    learningLanguages: "Idiomas de estudio",
    journeyTitle: "Tu Ruta",
    journeyHint: "Cada nivel tiene una tarea por tema (3 preguntas). Completa todas las tareas de temas para desbloquear el siguiente nivel.",
    topicsTitle: "Temas",
    refresh: "Actualizar",
    lessonsWord: "lecciones",
    complete: "Completo",
    enabled: "Disponible",
    locked: "Bloqueado",
    completeLevelAction: "Completar nivel",
    progress: "completado",
    noTopics: "No hay temas disponibles.",
    activePrefix: "Vista",
    enabledPrefix: "Práctica",
    streak: "Racha",
    xp: "XP",
    rank: "Rango",
    rookie: "Cadete",
    agent: "Soldado",
    elite: "Oficial",
    patentRecruit: "Recluta",
    patentPrivate: "Soldado",
    patentSpecialist: "Especialista",
    patentCorporal: "Cabo",
    patentSergeant: "Sargento",
    patentWarrant: "Suboficial",
    patentChief: "Subteniente",
    patentLieutenant: "Teniente",
    patentMajor: "Mayor",
    patentLtColonel: "Teniente Coronel",
    patentColonel: "Coronel",
    patentBrigadier: "Brigadier",
    patentCaptain: "Capitán",
    patentMajorGeneral: "General de División",
    patentLtGeneral: "Teniente General",
    patentMarshal: "Mariscal",
    patentGeneral: "General",
    moduleLocked: "Módulo bloqueado",
    menuLearn: "Aprender",
    menuTopics: "Temas",
    menuRanking: "Ranking",
    menuProfile: "Perfil",
    rankingTitle: "Ranking",
    profileTitle: "Perfil",
    activeLanguageLabel: "Idioma activo",
    unlockedModulesLabel: "Módulos desbloqueados",
    completedLevelsLabel: "Niveles completados",
    accountTitle: "Cuenta",
    nameLabel: "Nombre",
    emailLabel: "Email",
    currentPasswordLabel: "Contraseña actual",
    passwordLabel: "Contraseña",
    saveProfile: "Guardar perfil",
    logout: "Salir",
    authSubtitle: "Inicia sesión o crea tu cuenta para empezar a aprender.",
    login: "Entrar",
    createAccount: "Crear cuenta",
    registerPrompt: "¿No tienes cuenta?",
    backToLogin: "Volver al inicio de sesión",
    registerInfo: "Crea tu cuenta con correo y contraseña para iniciar tu ruta de aprendizaje.",
    levelWord: "Nivel",
    topicsCompleted: "temas completados",
    cidQuestionsLabel: "3 preguntas",
    taskLabel: "Tarea: {topic}",
    challengeProgressLabel: "{topic} • Pregunta {index} de {total}",
    challengeCheck: "Comprobar",
    challengeSelectPrompt: "Selecciona una opción y pulsa Comprobar.",
    incorrectTeach: "No fue esta vez. Revisa este concepto: {answer}.",
    correctCelebrate: "¡Bien hecho!",
    correctAlready: "Correcto. Ya completado.",
    correctWithXp: "¡Correcto! +{xp} XP",
    streakBonusWithXp: "🔥 ¡Racha aumentó a {streak}! +{xp} XP de bono",
    levelBonusWithXp: "🏆 ¡Nivel {level} completado! +{xp} XP de bono",
    incorrectNoXp: "Incorrecto. Sin XP en esta pregunta.",
    taskDone: "Tarea completada.",
    taskRetry: "Tarea finalizada. Repite para acertar todas.",
    noRankingData: "Sin datos de ranking",
    profileUpdated: "Perfil actualizado.",
    loginFailed: "Error de inicio de sesión.",
    signupFailed: "Error de registro.",
    profileUpdateFailed: "No se pudo actualizar el perfil.",
    challengeExit: "Salir",
    challengeCloseAria: "Cerrar desafío",
    youSuffix: " (Tú)"
  }
};

const TOPIC_I18N = {
  en: {
    programming_languages: {
      name: "Programming",
      summary: "Secure coding fundamentals, automation, and defensive development practices."
    },
    operating_systems: {
      name: "Operating Systems",
      summary: "Secure administration, hardening, logging, and endpoint protection."
    },
    network: {
      name: "Networks",
      summary: "Segmentation, protocols, traffic monitoring, and network defense."
    },
    databases: {
      name: "Databases",
      summary: "Access control, query protection, and data security."
    },
    cryptography: {
      name: "Cryptography",
      summary: "Ciphers, hashes, keys, and secure cryptographic usage."
    },
    system_architecture: {
      name: "System Architecture",
      summary: "Secure system design, resilience, isolation, and continuity."
    }
  },
  pt: {
    programming_languages: {
      name: "Programação",
      summary: "Fundamentos de código seguro, automação e práticas de desenvolvimento defensivo."
    },
    operating_systems: {
      name: "Sistemas Operacionais",
      summary: "Administração segura, hardening, logs e proteção de endpoints."
    },
    network: {
      name: "Redes",
      summary: "Segmentação, protocolos, monitoramento e defesa de tráfego."
    },
    databases: {
      name: "Banco de Dados",
      summary: "Controle de acesso, proteção de consultas e segurança de dados."
    },
    cryptography: {
      name: "Criptografia",
      summary: "Cifras, hashes, chaves e aplicação segura de mecanismos criptográficos."
    },
    system_architecture: {
      name: "Arquitetura de Sistemas",
      summary: "Desenho seguro de sistemas, resiliência, isolamento e continuidade."
    }
  },
  es: {
    programming_languages: {
      name: "Programación",
      summary: "Fundamentos de código seguro, automatización y prácticas de desarrollo defensivo."
    },
    operating_systems: {
      name: "Sistemas Operativos",
      summary: "Administración segura, hardening, registros y protección de endpoints."
    },
    network: {
      name: "Redes",
      summary: "Segmentación, protocolos, monitoreo de tráfico y defensa de red."
    },
    databases: {
      name: "Base de Datos",
      summary: "Control de acceso, protección de consultas y seguridad de datos."
    },
    cryptography: {
      name: "Criptografía",
      summary: "Cifrados, hashes, claves y uso seguro de mecanismos criptográficos."
    },
    system_architecture: {
      name: "Arquitectura de Sistemas",
      summary: "Diseño seguro de sistemas, resiliencia, aislamiento y continuidad."
    }
  }
};

const authScreen = document.getElementById("auth-screen");
const appShell = document.getElementById("app-shell");
const bottomMenu = document.getElementById("bottom-menu");
const authSubtitle = document.getElementById("auth-subtitle");
const authOpenRegister = document.getElementById("auth-open-register");
const authOpenLogin = document.getElementById("auth-open-login");
const authRegisterPrompt = document.getElementById("auth-register-prompt");
const authRegisterInfo = document.getElementById("auth-register-info");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const signupEmail = document.getElementById("signup-email");
const signupPassword = document.getElementById("signup-password");
const authFeedback = document.getElementById("auth-feedback");
const authLoginBtn = document.getElementById("auth-login-btn");
const authSignupBtn = document.getElementById("auth-signup-btn");

const levelTrack = document.getElementById("level-track");
const overallProgress = document.getElementById("overall-progress");
const lessonFeedback = document.getElementById("lesson-feedback");
const challengeScreen = document.getElementById("challenge-screen");
const challengeProgress = document.getElementById("challenge-progress");
const challengeProgressFill = document.getElementById("challenge-progress-fill");
const challengeQuestion = document.getElementById("challenge-question");
const challengeOptions = document.getElementById("challenge-options");
const challengeStatus = document.getElementById("challenge-status");
const challengeCheck = document.getElementById("challenge-check");
const challengeCelebration = document.getElementById("challenge-celebration");
const challengeClose = document.getElementById("challenge-close");
const topicGrid = document.getElementById("topic-grid");
const topicTemplate = document.getElementById("topic-card-template");

const heroEyebrow = document.getElementById("hero-eyebrow");
const heroSubtitle = document.getElementById("hero-subtitle");
const profileLanguagesTitle = document.getElementById("profile-languages-title");
const languageEmojiPicker = document.getElementById("language-emoji-picker");
const journeyTitle = document.getElementById("journey-title");
const topicsTitle = document.getElementById("topics-title");
const journeyHint = document.getElementById("journey-hint");

const hudStreakLabel = document.getElementById("hud-streak-label");
const hudStreakValue = document.getElementById("hud-streak-value");
const hudXpLabel = document.getElementById("hud-xp-label");
const hudXpValue = document.getElementById("hud-xp-value");
const hudRankLabel = document.getElementById("hud-rank-label");
const hudRankValue = document.getElementById("hud-rank-value");

const rankingTitle = document.getElementById("ranking-title");
const rankingList = document.getElementById("ranking-list");

const profileTitle = document.getElementById("profile-title");
const profileAccountTitle = document.getElementById("profile-account-title");
const profileNameInputLabel = document.getElementById("profile-name-input-label");
const profileEmailInputLabel = document.getElementById("profile-email-input-label");
const profileCurrentPasswordInputLabel = document.getElementById("profile-current-password-input-label");
const profilePasswordInputLabel = document.getElementById("profile-password-input-label");
const profileNameInput = document.getElementById("profile-name-input");
const profileEmailInput = document.getElementById("profile-email-input");
const profileCurrentPasswordInput = document.getElementById("profile-current-password-input");
const profilePasswordInput = document.getElementById("profile-password-input");
const profileSaveBtn = document.getElementById("profile-save-btn");
const logoutBtn = document.getElementById("logout-btn");
const profileFeedback = document.getElementById("profile-feedback");

const menuLearn = document.getElementById("menu-learn");
const menuTopics = document.getElementById("menu-topics");
const menuRanking = document.getElementById("menu-ranking");
const menuProfile = document.getElementById("menu-profile");
const learnScreen = document.getElementById("learn-screen");
const topicsScreen = document.getElementById("topics-screen");
const rankingScreen = document.getElementById("ranking-screen");
const profileScreen = document.getElementById("profile-screen");

const FALLBACK_LEVELS_I18N = {
  en: [
    { id: 1, title: "Level 1", stage: "basic", description: "Core cybersecurity foundations", order_index: 1 },
    { id: 2, title: "Level 2", stage: "basic", description: "Basic practical security tasks", order_index: 2 },
    { id: 3, title: "Level 3", stage: "intermediate", description: "Operating systems and scripts", order_index: 3 },
    { id: 4, title: "Level 4", stage: "intermediate", description: "Detection and hardening", order_index: 4 },
    { id: 5, title: "Level 5", stage: "advanced", description: "Offense and defense simulation", order_index: 5 },
    { id: 6, title: "Level 6", stage: "advanced", description: "Advanced incident response strategy", order_index: 6 }
  ],
  pt: [
    { id: 1, title: "Nível 1", stage: "basic", description: "Fundamentos centrais de cibersegurança", order_index: 1 },
    { id: 2, title: "Nível 2", stage: "basic", description: "Tarefas práticas básicas de segurança", order_index: 2 },
    { id: 3, title: "Nível 3", stage: "intermediate", description: "Sistemas operacionais e scripts", order_index: 3 },
    { id: 4, title: "Nível 4", stage: "intermediate", description: "Detecção e hardening", order_index: 4 },
    { id: 5, title: "Nível 5", stage: "advanced", description: "Simulação de ataque e defesa", order_index: 5 },
    { id: 6, title: "Nível 6", stage: "advanced", description: "Estratégia avançada de resposta a incidentes", order_index: 6 }
  ],
  es: [
    { id: 1, title: "Nivel 1", stage: "basic", description: "Fundamentos centrales de ciberseguridad", order_index: 1 },
    { id: 2, title: "Nivel 2", stage: "basic", description: "Tareas prácticas básicas de seguridad", order_index: 2 },
    { id: 3, title: "Nivel 3", stage: "intermediate", description: "Sistemas operativos y scripts", order_index: 3 },
    { id: 4, title: "Nivel 4", stage: "intermediate", description: "Detección y hardening", order_index: 4 },
    { id: 5, title: "Nivel 5", stage: "advanced", description: "Simulación de ataque y defensa", order_index: 5 },
    { id: 6, title: "Nivel 6", stage: "advanced", description: "Estrategia avanzada de respuesta a incidentes", order_index: 6 }
  ]
};

function getFallbackLevels(lang) {
  const list = FALLBACK_LEVELS_I18N[lang] || FALLBACK_LEVELS_I18N.en;
  return list.map((item) => ({ ...item }));
}

function getFallbackTopics(lang) {
  const dict = TOPIC_I18N[lang] || TOPIC_I18N.en;
  return [
    { id: "programming_languages", category: "", name: dict.programming_languages.name, summary: dict.programming_languages.summary, lessons_count: 18, difficulty_focus: "" },
    { id: "operating_systems", category: "", name: dict.operating_systems.name, summary: dict.operating_systems.summary, lessons_count: 18, difficulty_focus: "" },
    { id: "network", category: "", name: dict.network.name, summary: dict.network.summary, lessons_count: 18, difficulty_focus: "" },
    { id: "databases", category: "", name: dict.databases.name, summary: dict.databases.summary, lessons_count: 18, difficulty_focus: "" },
    { id: "cryptography", category: "", name: dict.cryptography.name, summary: dict.cryptography.summary, lessons_count: 18, difficulty_focus: "" },
    { id: "system_architecture", category: "", name: dict.system_architecture.name, summary: dict.system_architecture.summary, lessons_count: 18, difficulty_focus: "" }
  ];
}

const LEARN_LEVEL_COUNT = 6;
const LESSONS_PER_LEVEL = 3;
const XP_PER_CORRECT_LESSON = 40;
const STREAK_DAILY_BONUS_XP = 10;
const LEVEL_COMPLETE_BONUS_XP = 100;
const QUESTIONS_PER_TOPIC = LEARN_LEVEL_COUNT * LESSONS_PER_LEVEL;

const CHALLENGE_BANK = {
  programming_languages: [
    { id: "pl_1", question: "Which practice most reduces injection risks in code?", options: ["String concatenation", "Parameterized queries", "Disabling logs", "Using admin users"], answer: 1 },
    { id: "pl_2", question: "What is the safest default for user input?", options: ["Trust internal users", "Validate and sanitize", "Convert to uppercase", "Store raw input"], answer: 1 },
    { id: "pl_3", question: "In Bash scripts, what is a key hardening step?", options: ["Run as root always", "Quote variables", "Disable error checking", "Store secrets in script"], answer: 1 },
    { id: "pl_4", question: "What does least privilege mean for code execution?", options: ["Use all permissions", "Use minimum required permissions", "Use shared root account", "Disable authentication"], answer: 1 },
    { id: "pl_5", question: "Why avoid `eval` on user-controlled data?", options: ["It improves speed", "It can execute malicious input", "It saves memory", "It encrypts data"], answer: 1 },
    { id: "pl_6", question: "What should happen after failed authentication attempts?", options: ["Ignore failures", "Apply rate limits/lockout", "Grant guest access", "Reset all users"], answer: 1 },
    { id: "pl_7", question: "Best place for secrets in apps is:", options: ["Source code", "Environment/secret manager", "Client-side JS", "Public repo"], answer: 1 },
    { id: "pl_8", question: "What protects sensitive data in transit?", options: ["Plain HTTP", "TLS/HTTPS", "Minified JS", "Long URLs"], answer: 1 },
    { id: "pl_9", question: "Secure error handling should:", options: ["Expose stack traces to users", "Return generic messages to users", "Disable logs", "Ignore exceptions"], answer: 1 },
    { id: "pl_10", question: "What helps prevent command injection?", options: ["Execute raw user input", "Use safe APIs and strict validation", "Disable authentication", "Store scripts publicly"], answer: 1 },
    { id: "pl_11", question: "When handling files from users, you should:", options: ["Trust extension only", "Validate type and content", "Run as root", "Skip antivirus scan"], answer: 1 },
    { id: "pl_12", question: "What is a secure session practice?", options: ["Never expire sessions", "Use secure, httpOnly session cookies", "Store tokens in URL", "Share session IDs"], answer: 1 },
    { id: "pl_13", question: "Input validation should happen:", options: ["Only on client", "On server-side at minimum", "Only in database", "Only after errors"], answer: 1 },
    { id: "pl_14", question: "What reduces XSS risk in web apps?", options: ["Disable logs", "Escape output/context-aware encoding", "Use GET for all actions", "Store HTML unsafely"], answer: 1 },
    { id: "pl_15", question: "Why use dependency scanning?", options: ["To reduce code readability", "To detect vulnerable packages", "To remove tests", "To bypass code review"], answer: 1 },
    { id: "pl_16", question: "Secure API design should include:", options: ["No authentication", "Rate limiting and auth checks", "Public admin endpoints", "Plain text secrets"], answer: 1 },
    { id: "pl_17", question: "What is a secure logging practice?", options: ["Log passwords", "Redact sensitive data", "Disable all logs", "Expose logs publicly"], answer: 1 },
    { id: "pl_18", question: "In code review, security focus includes:", options: ["Only style", "Auth, input handling, and secrets", "Only variable names", "Only comments"], answer: 1 }
  ],
  operating_systems: [
    { id: "os_1", question: "What is a basic Linux hardening action?", options: ["Disable updates", "Apply security patches", "Open all ports", "Run all services as root"], answer: 1 },
    { id: "os_2", question: "On Windows, event logs are mainly used for:", options: ["Gaming performance", "Security auditing", "Changing wallpaper", "Disabling users"], answer: 1 },
    { id: "os_3", question: "Which file permission is safest by default?", options: ["World writable", "Least required access", "Owner/group/everyone full", "No ownership"], answer: 1 },
    { id: "os_4", question: "What is the goal of service hardening?", options: ["Enable unused services", "Reduce attack surface", "Disable authentication", "Run legacy protocols"], answer: 1 },
    { id: "os_5", question: "Why separate admin and user accounts?", options: ["For bigger profiles", "To reduce privilege abuse impact", "To increase CPU speed", "To bypass MFA"], answer: 1 },
    { id: "os_6", question: "A strong endpoint baseline includes:", options: ["No antivirus", "Firewall + patching + least privilege", "Admin rights for all", "Disabled logging"], answer: 1 },
    { id: "os_7", question: "What does account lockout mitigate?", options: ["Brute force attacks", "Disk failure", "Network latency", "Power outage"], answer: 0 },
    { id: "os_8", question: "Which is best for secure remote admin?", options: ["Telnet", "SSH/RDP with MFA", "FTP", "Public VNC"], answer: 1 },
    { id: "os_9", question: "Why keep audit logs immutable?", options: ["To hide incidents", "To preserve forensic integrity", "To reduce storage", "To disable alerts"], answer: 1 },
    { id: "os_10", question: "What is secure boot used for?", options: ["Faster internet", "Verify trusted startup components", "Disable updates", "Increase disk size"], answer: 1 },
    { id: "os_11", question: "Which practice helps prevent privilege escalation?", options: ["Everyone local admin", "Patch kernel and enforce least privilege", "Disable UAC/sudo", "Use shared root"], answer: 1 },
    { id: "os_12", question: "Why disable default accounts/services?", options: ["Reduce attack vectors", "Increase attack vectors", "Improve phishing", "Disable monitoring"], answer: 0 },
    { id: "os_13", question: "For Linux SSH hardening, prefer:", options: ["Root login enabled", "Key-based auth + no root login", "Password '123456'", "Port 22 open to world"], answer: 1 },
    { id: "os_14", question: "What is an EDR tool for?", options: ["Wallpaper management", "Endpoint detection and response", "Printer setup", "File compression"], answer: 1 },
    { id: "os_15", question: "Why centralize logs (SIEM)?", options: ["To lose visibility", "To correlate and detect threats", "To disable alerts", "To remove retention"], answer: 1 },
    { id: "os_16", question: "A secure patch policy should be:", options: ["Ad hoc only", "Risk-based and timely", "Never patch production", "Patch yearly only"], answer: 1 },
    { id: "os_17", question: "Disk encryption protects data when:", options: ["Machine is stolen/offline", "CPU is hot", "Network is slow", "Browser is closed"], answer: 0 },
    { id: "os_18", question: "What improves account security on OS?", options: ["No MFA", "Strong password policy + MFA", "Shared accounts", "No lockout"], answer: 1 }
  ],
  network: [
    { id: "nw_1", question: "What does network segmentation provide?", options: ["Bigger bandwidth", "Containment of lateral movement", "No firewall needed", "No monitoring needed"], answer: 1 },
    { id: "nw_2", question: "Which protocol should replace Telnet?", options: ["FTP", "SSH", "HTTP", "SNMPv1"], answer: 1 },
    { id: "nw_3", question: "What is IDS/IPS used for?", options: ["Patch operating systems", "Detect/prevent malicious traffic", "Manage passwords", "Encrypt backups"], answer: 1 },
    { id: "nw_4", question: "A deny-by-default firewall rule means:", options: ["Allow all first", "Block unless explicitly allowed", "Disable all logging", "Only inspect DNS"], answer: 1 },
    { id: "nw_5", question: "VPN primarily helps with:", options: ["Secure remote network access", "Password storage", "Database indexing", "CPU optimization"], answer: 0 },
    { id: "nw_6", question: "What data helps identify exfiltration?", options: ["Wallpaper changes", "Unusual outbound traffic volume", "Mouse movement", "Font size"], answer: 1 },
    { id: "nw_7", question: "Best DNS protection practice is:", options: ["Use any resolver", "Filter malicious domains", "Disable DNS logs", "Use plain text transfers"], answer: 1 },
    { id: "nw_8", question: "Why disable unused open ports?", options: ["Reduce attack surface", "Increase phishing", "Hide malware", "Avoid encryption"], answer: 0 },
    { id: "nw_9", question: "What secures web traffic?", options: ["HTTP only", "TLS certificates + HTTPS", "Open proxies", "No certificate validation"], answer: 1 },
    { id: "nw_10", question: "Which control limits lateral movement?", options: ["Flat network", "Micro-segmentation", "Open SMB everywhere", "No ACLs"], answer: 1 },
    { id: "nw_11", question: "What is NAC mainly used for?", options: ["Asset admission control", "Email encryption", "DNS hosting", "Disk backup"], answer: 0 },
    { id: "nw_12", question: "Why monitor east-west traffic?", options: ["Only internet traffic matters", "Detect internal attacker movement", "Increase noise", "Disable IDS"], answer: 1 },
    { id: "nw_13", question: "Secure Wi-Fi enterprise typically uses:", options: ["Open network", "WPA2/3-Enterprise with 802.1X", "WEP", "Shared default key"], answer: 1 },
    { id: "nw_14", question: "What does a WAF protect against most?", options: ["Disk failure", "Web application attacks", "Power outages", "CPU throttling"], answer: 1 },
    { id: "nw_15", question: "Why use egress filtering?", options: ["Allow any outbound traffic", "Block malicious outbound traffic", "Disable firewall", "Hide DNS logs"], answer: 1 },
    { id: "nw_16", question: "Zero Trust network principle is:", options: ["Trust internal by default", "Verify explicitly always", "Disable identity", "No encryption"], answer: 1 },
    { id: "nw_17", question: "Packet capture is useful for:", options: ["Deep traffic investigation", "Password generation", "Disk partitioning", "Image editing"], answer: 0 },
    { id: "nw_18", question: "A secure remote access setup needs:", options: ["No MFA", "VPN/ZTNA + MFA + logging", "Open RDP public", "Shared admin creds"], answer: 1 }
  ],
  databases: [
    { id: "db_1", question: "Main defense against SQL injection is:", options: ["Bigger database server", "Parameterized statements", "Longer table names", "Disabling indexes"], answer: 1 },
    { id: "db_2", question: "Database users should have:", options: ["Root privileges", "Least required privileges", "Shared admin login", "No password"], answer: 1 },
    { id: "db_3", question: "Sensitive data at rest should use:", options: ["Plain text", "Encryption", "Base64 only", "CSV exports"], answer: 1 },
    { id: "db_4", question: "What helps detect suspicious DB activity?", options: ["Disable audit logs", "Database auditing and alerts", "No access control", "Anonymous writes"], answer: 1 },
    { id: "db_5", question: "Backups should be:", options: ["Unencrypted and public", "Encrypted and tested", "Never tested", "Only local"], answer: 1 },
    { id: "db_6", question: "What is safest for app DB auth?", options: ["Hardcoded credentials", "Managed secrets and rotation", "Single shared password forever", "No authentication"], answer: 1 },
    { id: "db_7", question: "Why apply DB patches regularly?", options: ["Cosmetic updates", "Fix known vulnerabilities", "Decrease security", "Remove access control"], answer: 1 },
    { id: "db_8", question: "What prevents unauthorized schema changes?", options: ["Open admin access", "Role-based access control", "Disabled authentication", "Public write access"], answer: 1 },
    { id: "db_9", question: "What should prod data exports include?", options: ["Real PII by default", "Masking/minimization controls", "No access logs", "Global write permissions"], answer: 1 },
    { id: "db_10", question: "Why separate read/write DB accounts?", options: ["More risk", "Limit blast radius", "Disable auditing", "Avoid RBAC"], answer: 1 },
    { id: "db_11", question: "What is row-level security for?", options: ["Styling tables", "Restricting per-row access", "Faster CPU", "Disabling auth"], answer: 1 },
    { id: "db_12", question: "DB connection from app should use:", options: ["Plain text without TLS", "Encrypted channel and least privilege", "Root without password", "Public internet only"], answer: 1 },
    { id: "db_13", question: "How often should restores be tested?", options: ["Never", "Regularly", "Only after incidents", "Only for dev"], answer: 1 },
    { id: "db_14", question: "Tokenization helps by:", options: ["Replacing sensitive values with tokens", "Disabling encryption", "Opening access", "Removing logs"], answer: 0 },
    { id: "db_15", question: "What is a secure schema change process?", options: ["Direct prod edits", "Reviewed migrations with rollback", "No backups", "No tests"], answer: 1 },
    { id: "db_16", question: "What protects DB admin interfaces?", options: ["Public exposure", "Private access + MFA + IP restrictions", "Default password", "No logging"], answer: 1 },
    { id: "db_17", question: "Data retention policies should:", options: ["Keep everything forever", "Minimize and expire unnecessary data", "Delete audit logs first", "Disable backups"], answer: 1 },
    { id: "db_18", question: "What helps secure analytics copies?", options: ["Copy raw PII to everyone", "Mask/anonymize before sharing", "Disable access controls", "Public buckets"], answer: 1 }
  ],
  cryptography: [
    { id: "cr_1", question: "Hashing is primarily used for:", options: ["Reversible encryption", "Integrity and password storage", "Network routing", "Compression"], answer: 1 },
    { id: "cr_2", question: "Which algorithm is suitable for passwords?", options: ["MD5", "bcrypt/Argon2/PBKDF2", "SHA1 alone", "Base64"], answer: 1 },
    { id: "cr_3", question: "Symmetric encryption uses:", options: ["One shared key", "Public/private key pair", "No keys", "DNS records"], answer: 0 },
    { id: "cr_4", question: "Asymmetric encryption is useful for:", options: ["Key exchange and signatures", "Replacing firewalls", "Avoiding authentication", "Disabling TLS"], answer: 0 },
    { id: "cr_5", question: "What protects key material best?", options: ["Plain files in repo", "Key management systems/HSM", "Client-side localStorage", "Public pastebin"], answer: 1 },
    { id: "cr_6", question: "Why rotate keys periodically?", options: ["To reduce compromise impact", "To break encryption", "To disable logs", "To avoid backups"], answer: 0 },
    { id: "cr_7", question: "TLS certificate validation prevents:", options: ["MITM impersonation", "Disk errors", "OS updates", "CPU overheating"], answer: 0 },
    { id: "cr_8", question: "A digital signature proves:", options: ["Confidentiality only", "Origin and integrity", "Network speed", "Database indexing"], answer: 1 },
    { id: "cr_9", question: "Best nonce/IV practice is:", options: ["Reuse values always", "Use unique unpredictable values", "Store in public README only", "Disable encryption modes"], answer: 1 },
    { id: "cr_10", question: "What does forward secrecy provide?", options: ["Protect past sessions if key leaks", "Faster hashing", "No certificate needed", "No TLS needed"], answer: 0 },
    { id: "cr_11", question: "When storing passwords, you should:", options: ["Encrypt reversibly", "Use salted adaptive hashes", "Store plain text", "Use Base64"], answer: 1 },
    { id: "cr_12", question: "Key escrow policies must prioritize:", options: ["Unrestricted access", "Controlled auditable access", "Public key sharing", "No logging"], answer: 1 },
    { id: "cr_13", question: "Why avoid obsolete ciphers?", options: ["They are stronger", "They may be broken/vulnerable", "They save CPU only", "They improve compliance"], answer: 1 },
    { id: "cr_14", question: "Certificate pinning can reduce:", options: ["MITM with rogue certs", "Disk failures", "Patching needs", "Backup size"], answer: 0 },
    { id: "cr_15", question: "What is a common HSM use?", options: ["Store private keys securely", "Host websites", "Run backups", "Manage DNS"], answer: 0 },
    { id: "cr_16", question: "Integrity-only protection uses:", options: ["MAC/HMAC", "Plain text", "No keys", "Routing tables"], answer: 0 },
    { id: "cr_17", question: "Random number generation for keys should be:", options: ["Predictable", "Cryptographically secure", "Manual", "Time-based only"], answer: 1 },
    { id: "cr_18", question: "What is a key lifecycle requirement?", options: ["Generate once forever", "Generate, rotate, revoke, destroy", "Share publicly", "Skip inventory"], answer: 1 }
  ],
  system_architecture: [
    { id: "is_1", question: "CIA triad stands for:", options: ["Control, Identity, Access", "Confidentiality, Integrity, Availability", "Cyber, Incident, Audit", "Compliance, Identity, Automation"], answer: 1 },
    { id: "is_2", question: "MFA reduces risk of:", options: ["Password-only account takeover", "Hardware failure", "Network cable issues", "Printer errors"], answer: 0 },
    { id: "is_3", question: "Phishing defense starts with:", options: ["Ignoring reports", "Awareness + technical controls", "Disabling email", "Public credentials"], answer: 1 },
    { id: "is_4", question: "Risk treatment options include:", options: ["Accept, mitigate, transfer, avoid", "Only ignore", "Only transfer", "Only accept"], answer: 0 },
    { id: "is_5", question: "Why classify data?", options: ["To reduce accountability", "To apply proper controls", "To disable encryption", "To remove backups"], answer: 1 },
    { id: "is_6", question: "Incident response first priority is:", options: ["Contain and assess impact", "Delete all logs", "Announce blame", "Disable monitoring"], answer: 0 },
    { id: "is_7", question: "Principle of least privilege applies to:", options: ["Only admins", "All identities and systems", "Only guests", "Nobody"], answer: 1 },
    { id: "is_8", question: "Security policies are valuable because they:", options: ["Replace technical controls", "Define consistent governance", "Eliminate incidents", "Block all traffic"], answer: 1 },
    { id: "is_9", question: "What strengthens recovery readiness?", options: ["Untested plans", "Tested backup/DR procedures", "No documentation", "Shared admin passwords"], answer: 1 },
    { id: "is_10", question: "What does IAM govern?", options: ["Identity and access permissions", "CPU scheduling", "Disk formatting", "Image rendering"], answer: 0 },
    { id: "is_11", question: "A useful security KPI is:", options: ["Mean time to detect/respond", "Number of wallpapers", "Mouse clicks", "Screen brightness"], answer: 0 },
    { id: "is_12", question: "Third-party risk management includes:", options: ["No vendor review", "Security due diligence and contracts", "Shared credentials", "Public secrets"], answer: 1 },
    { id: "is_13", question: "What is defense in depth?", options: ["Single control only", "Multiple layered controls", "No monitoring", "No segmentation"], answer: 1 },
    { id: "is_14", question: "Security awareness training should be:", options: ["One-time only", "Continuous and role-based", "Optional for all", "Only for interns"], answer: 1 },
    { id: "is_15", question: "Change management helps security by:", options: ["Avoiding approvals", "Reducing risky untracked changes", "Disabling rollback", "Skipping tests"], answer: 1 },
    { id: "is_16", question: "What is threat modeling for?", options: ["Identify and prioritize security risks", "Choose fonts", "Increase app size", "Disable authentication"], answer: 0 },
    { id: "is_17", question: "Compliance without real controls leads to:", options: ["False sense of security", "Perfect security", "No audit findings", "Automatic resilience"], answer: 0 },
    { id: "is_18", question: "Post-incident reviews should produce:", options: ["Blame only", "Actionable improvements", "Deleted evidence", "No documentation"], answer: 1 }
  ]
};

const CID_QUESTIONS = {
  programming_languages: [
    { id: "pl_cid_c", question: "[CID - Confidentiality] In software development, what best protects confidential user data?", options: ["Store plaintext credentials", "Encrypt sensitive data and restrict access", "Log all secrets to debug faster", "Share production dumps"], answer: 1 },
    { id: "pl_cid_i", question: "[CID - Integrity] What helps preserve code and data integrity?", options: ["Skip validation", "Input validation and tamper checks", "Disable code review", "Allow direct prod edits"], answer: 1 },
    { id: "pl_cid_d", question: "[CID - Availability] Which practice improves application availability?", options: ["Single point of failure", "Health checks and graceful error handling", "No monitoring", "Manual restart only"], answer: 1 }
  ],
  operating_systems: [
    { id: "os_cid_c", question: "[CID - Confidentiality] On endpoints, confidentiality is improved by:", options: ["No disk encryption", "Disk encryption and strict account access", "Shared admin account", "Public user profiles"], answer: 1 },
    { id: "os_cid_i", question: "[CID - Integrity] OS integrity is best protected with:", options: ["Unverified binaries", "Patch management and secure boot", "Disabled logs", "No permissions model"], answer: 1 },
    { id: "os_cid_d", question: "[CID - Availability] To keep systems available, you should:", options: ["Skip backups", "Use redundancy and recovery plans", "Disable alerting", "Block all updates"], answer: 1 }
  ],
  network: [
    { id: "nw_cid_c", question: "[CID - Confidentiality] Network confidentiality is mainly provided by:", options: ["Plain protocols only", "Encrypted channels (TLS/VPN)", "Open Wi-Fi with no auth", "Public packet mirrors"], answer: 1 },
    { id: "nw_cid_i", question: "[CID - Integrity] Which control helps assure packet/message integrity?", options: ["No validation", "Authenticated encryption/signatures", "Open relays", "Disable certificate checks"], answer: 1 },
    { id: "nw_cid_d", question: "[CID - Availability] Which control supports network availability?", options: ["No DDoS plan", "Rate limiting and resilient architecture", "Single ISP only", "No failover"], answer: 1 }
  ],
  databases: [
    { id: "db_cid_c", question: "[CID - Confidentiality] In databases, confidentiality requires:", options: ["Public read access", "Least privilege + encryption", "Shared root account", "No auth"], answer: 1 },
    { id: "db_cid_i", question: "[CID - Integrity] Database integrity is strengthened by:", options: ["Unchecked writes", "Constraints, transactions, and auditing", "Disable backups", "No change controls"], answer: 1 },
    { id: "db_cid_d", question: "[CID - Availability] Which setup improves DB availability?", options: ["Single node only", "Replication + tested restore strategy", "No backup validation", "Manual recovery only"], answer: 1 }
  ],
  cryptography: [
    { id: "cr_cid_c", question: "[CID - Confidentiality] Which cryptographic objective maps to confidentiality?", options: ["Encryption of sensitive data", "Checksum only", "Open key exposure", "Disable key rotation"], answer: 0 },
    { id: "cr_cid_i", question: "[CID - Integrity] Which mechanism most directly supports integrity?", options: ["Plaintext transport", "MAC/HMAC or digital signatures", "No key management", "Shared passwords"], answer: 1 },
    { id: "cr_cid_d", question: "[CID - Availability] Crypto design should protect availability by:", options: ["Using heavy unbounded operations", "Balancing strong crypto with operational performance and key recovery procedures", "Removing all monitoring", "Blocking all key access"], answer: 1 }
  ],
  system_architecture: [
    { id: "sa_cid_c", question: "[CID - Confidentiality] In system architecture, confidentiality is improved by:", options: ["Flat trust everywhere", "Segmentation and strict trust boundaries", "Public internal APIs", "Shared credentials"], answer: 1 },
    { id: "sa_cid_i", question: "[CID - Integrity] Architectural integrity benefits from:", options: ["No change control", "Signed artifacts and immutable deployment pipelines", "Manual hotfixes only", "No audit trail"], answer: 1 },
    { id: "sa_cid_d", question: "[CID - Availability] Availability at architecture level requires:", options: ["Single region only", "Redundancy, failover, and capacity planning", "No incident playbooks", "No observability"], answer: 1 }
  ]
};

const CID_QUESTIONS_I18N = {
  pt: {
    programming_languages: [
      { question: "Em Programação, qual prática protege melhor dados confidenciais?", options: ["Armazenar credenciais em texto puro", "Criptografar dados sensíveis e restringir acesso", "Expor segredos em logs", "Compartilhar dump de produção"] },
      { question: "Em Programação, o que ajuda a preservar a integridade?", options: ["Ignorar validação", "Validar entrada e aplicar verificações anti-tamper", "Pular revisão de código", "Editar produção sem controle"] },
      { question: "Em Programação, o que melhora a disponibilidade da aplicação?", options: ["Criar ponto único de falha", "Usar health checks e tratamento de erro resiliente", "Desativar monitoramento", "Reiniciar manualmente sempre"] }
    ],
    operating_systems: [
      { question: "Em Sistemas Operacionais, o que protege a confidencialidade?", options: ["Sem criptografia de disco", "Criptografia de disco e acesso restrito por conta", "Conta admin compartilhada", "Perfis públicos sem restrição"] },
      { question: "Em Sistemas Operacionais, como preservar a integridade?", options: ["Executar binários não verificados", "Patching contínuo e secure boot", "Desativar logs", "Remover controle de permissões"] },
      { question: "Em Sistemas Operacionais, o que sustenta a disponibilidade?", options: ["Não fazer backup", "Redundância e plano de recuperação testado", "Desativar alertas", "Bloquear todas as atualizações"] }
    ],
    network: [
      { question: "Em Redes, o que garante confidencialidade no tráfego?", options: ["Protocolos em texto puro", "Criptografia de canal (TLS/VPN)", "Wi-Fi aberto sem autenticação", "Espelhamento público de pacotes"] },
      { question: "Em Redes, qual controle reforça a integridade da comunicação?", options: ["Sem validação de mensagem", "Assinatura/autenticação criptográfica", "Open relay sem controle", "Ignorar validação de certificado"] },
      { question: "Em Redes, o que melhora a disponibilidade?", options: ["Sem plano de DDoS", "Rate limit e arquitetura resiliente", "Apenas um provedor sem failover", "Sem contingência"] }
    ],
    databases: [
      { question: "Em Banco de Dados, qual combinação está correta para confidencialidade?", options: ["Leitura pública total", "Least privilege e criptografia", "Conta root compartilhada", "Sem autenticação"] },
      { question: "Em Banco de Dados, como proteger a integridade?", options: ["Escritas sem validação", "Constraints, transações e auditoria", "Desativar backups", "Sem controle de mudança"] },
      { question: "Em Banco de Dados, o que garante disponibilidade?", options: ["Nó único sem réplica", "Replicação e restore testado", "Backup sem teste de restauração", "Recuperação apenas manual"] }
    ],
    cryptography: [
      { question: "Em Criptografia, qual objetivo mapeia para confidencialidade?", options: ["Cifrar dados sensíveis", "Checksum sem segredo", "Expor chaves privadas", "Ignorar rotação de chaves"] },
      { question: "Em Criptografia, qual mecanismo foca em integridade?", options: ["Transmissão em texto puro", "MAC/HMAC ou assinatura digital", "Sem gerenciamento de chaves", "Senha compartilhada"] },
      { question: "Em Criptografia, como evitar indisponibilidade operacional?", options: ["Operações sem limite de custo", "Criptografia forte com desenho operacional e recuperação de chaves", "Remover observabilidade", "Bloquear acesso legítimo a chaves"] }
    ],
    system_architecture: [
      { question: "Em Arquitetura de Sistemas, o que reforça a confidencialidade?", options: ["Confiança total entre serviços", "Segmentação e fronteiras de confiança", "APIs internas públicas", "Credenciais compartilhadas"] },
      { question: "Em Arquitetura de Sistemas, o que protege a integridade?", options: ["Sem controle de mudança", "Artefatos assinados e pipeline imutável", "Hotfix manual sem rastreio", "Sem trilha de auditoria"] },
      { question: "Em Arquitetura de Sistemas, o que sustenta a disponibilidade?", options: ["Uma única região", "Redundância, failover e planejamento de capacidade", "Sem playbook de incidente", "Sem observabilidade"] }
    ]
  },
  es: {
    programming_languages: [
      { question: "En Programación, ¿qué práctica protege mejor los datos confidenciales?", options: ["Guardar credenciales en texto plano", "Cifrar datos sensibles y restringir acceso", "Exponer secretos en logs", "Compartir volcado de producción"] },
      { question: "En Programación, ¿qué ayuda a preservar la integridad?", options: ["Ignorar validación", "Validar entradas y aplicar verificaciones anti-manipulación", "Saltar revisión de código", "Editar producción sin control"] },
      { question: "En Programación, ¿qué mejora la disponibilidad de la aplicación?", options: ["Crear un punto único de falla", "Usar health checks y manejo de errores resiliente", "Desactivar monitoreo", "Reiniciar manualmente siempre"] }
    ],
    operating_systems: [
      { question: "En Sistemas Operativos, ¿qué protege la confidencialidad?", options: ["Sin cifrado de disco", "Cifrado de disco y acceso restringido por cuenta", "Cuenta admin compartida", "Perfiles públicos sin restricción"] },
      { question: "En Sistemas Operativos, ¿cómo preservar la integridad?", options: ["Ejecutar binarios no verificados", "Parcheo continuo y secure boot", "Desactivar logs", "Quitar control de permisos"] },
      { question: "En Sistemas Operativos, ¿qué sostiene la disponibilidad?", options: ["No hacer backups", "Redundancia y plan de recuperación probado", "Desactivar alertas", "Bloquear todas las actualizaciones"] }
    ],
    network: [
      { question: "En Redes, ¿qué garantiza la confidencialidad del tráfico?", options: ["Protocolos en texto plano", "Cifrado de canal (TLS/VPN)", "Wi-Fi abierto sin autenticación", "Espejado público de paquetes"] },
      { question: "En Redes, ¿qué control refuerza la integridad de la comunicación?", options: ["Sin validación de mensajes", "Firma/autenticación criptográfica", "Open relay sin control", "Ignorar validación de certificados"] },
      { question: "En Redes, ¿qué mejora la disponibilidad?", options: ["Sin plan de DDoS", "Rate limit y arquitectura resiliente", "Un solo proveedor sin failover", "Sin contingencia"] }
    ],
    databases: [
      { question: "En Bases de Datos, ¿qué combinación es correcta para confidencialidad?", options: ["Lectura pública total", "Mínimo privilegio y cifrado", "Cuenta root compartida", "Sin autenticación"] },
      { question: "En Bases de Datos, ¿cómo proteger la integridad?", options: ["Escrituras sin validación", "Restricciones, transacciones y auditoría", "Desactivar backups", "Sin control de cambios"] },
      { question: "En Bases de Datos, ¿qué garantiza disponibilidad?", options: ["Nodo único sin réplica", "Replicación y restore probado", "Backup sin prueba de restauración", "Recuperación solo manual"] }
    ],
    cryptography: [
      { question: "En Criptografía, ¿qué objetivo corresponde a confidencialidad?", options: ["Cifrar datos sensibles", "Checksum sin secreto", "Exponer claves privadas", "Ignorar rotación de claves"] },
      { question: "En Criptografía, ¿qué mecanismo se enfoca en integridad?", options: ["Transmisión en texto plano", "MAC/HMAC o firma digital", "Sin gestión de claves", "Contraseña compartida"] },
      { question: "En Criptografía, ¿cómo evitar indisponibilidad operativa?", options: ["Operaciones sin límite de costo", "Criptografía fuerte con diseño operativo y recuperación de claves", "Eliminar observabilidad", "Bloquear acceso legítimo a claves"] }
    ],
    system_architecture: [
      { question: "En Arquitectura de Sistemas, ¿qué refuerza la confidencialidad?", options: ["Confianza total entre servicios", "Segmentación y límites de confianza", "APIs internas públicas", "Credenciales compartidas"] },
      { question: "En Arquitectura de Sistemas, ¿qué protege la integridad?", options: ["Sin control de cambios", "Artefactos firmados y pipeline inmutable", "Hotfix manual sin trazabilidad", "Sin pista de auditoría"] },
      { question: "En Arquitectura de Sistemas, ¿qué sostiene la disponibilidad?", options: ["Una sola región", "Redundancia, failover y planificación de capacidad", "Sin playbook de incidentes", "Sin observabilidad"] }
    ]
  }
};

function getLocalizedCidQuestion(lang, topicKey, questionIndex) {
  if (lang === "en") {
    return null;
  }
  const byTopic = CID_QUESTIONS_I18N[lang]?.[topicKey];
  if (!Array.isArray(byTopic)) {
    return null;
  }
  return byTopic[questionIndex - 1] || null;
}

const FILLER_TEMPLATES = [
  { suffix: "f1", question: "Which control should be prioritized first in a high-risk scenario?", options: ["Ignore risk", "Apply strongest feasible mitigating control", "Delay indefinitely", "Disable monitoring"], answer: 1 },
  { suffix: "f2", question: "What is the best response to repeated suspicious activity?", options: ["Do nothing", "Investigate, contain, and document", "Delete all logs", "Share credentials"], answer: 1 },
  { suffix: "f3", question: "Which practice improves long-term security maturity?", options: ["One-time setup", "Continuous review and hardening", "No patching", "No tests"], answer: 1 },
  { suffix: "f4", question: "A secure-by-default design means:", options: ["Everything open by default", "Deny by default with explicit allow", "No authentication", "No logging"], answer: 1 },
  { suffix: "f5", question: "What supports faster incident recovery?", options: ["No documentation", "Runbooks and tested procedures", "Only tribal knowledge", "No backups"], answer: 1 },
  { suffix: "f6", question: "Which action most reduces repeated security errors?", options: ["Ignore postmortems", "Implement lessons learned into controls", "Hide incidents", "Disable alerts"], answer: 1 }
];

const state = {
  topics: [],
  levels: getFallbackLevels("en"),
  completedLevels: 0,
  topicProgress: {},
  challengeCatalog: {},
  lessonProgress: {},
  activeChallengeRun: null,
  currentStreak: 0,
  streakBonusXp: 0,
  lastLessonDay: null,
  activeLanguage: "en",
  currentUser: null,
  authTab: "login"
};

let statsSyncTimer = null;
const DAY_MS = 24 * 60 * 60 * 1000;

function t() {
  return I18N[state.activeLanguage] || I18N.en;
}

function tr(templateKey, values = {}) {
  const template = t()[templateKey] || "";
  return Object.entries(values).reduce((out, [key, value]) => out.replaceAll(`{${key}}`, String(value)), template);
}

function normalizeChallengeQuestion(text) {
  let value = String(text || "").trim();
  value = value.replace(/^\[(?:CID|CIA)\s*-\s*[^\]]+\]\s*/i, "");
  value = value.replace(/^\[(?:level|nivel|nível)\s*\d+\]\s*/i, "");
  value = value.replace(/^\((?:level|nivel|nível)\s*\d+\)\s*/i, "");
  return value.trim();
}

function shuffleArray(items) {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function playChallengeTransition() {
  challengeScreen.classList.remove("step-animate");
  void challengeScreen.offsetWidth;
  challengeScreen.classList.add("step-animate");
}

function userScopedKey(base) {
  const userId = state.currentUser?.id || "guest";
  return `${base}:${userId}`;
}

function getTodayDayStamp() {
  const now = new Date();
  const localMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.floor(localMidnight.getTime() / DAY_MS);
}

function daysSinceLastLesson() {
  if (!Number.isInteger(state.lastLessonDay)) {
    return null;
  }
  return getTodayDayStamp() - state.lastLessonDay;
}

function applyStreakDecay() {
  const daysSince = daysSinceLastLesson();
  if (daysSince !== null && daysSince >= 2) {
    state.currentStreak = 0;
  }
}

function registerLessonActivity() {
  const previousStreak = Math.max(0, Number(state.currentStreak) || 0);
  const today = getTodayDayStamp();
  const daysSince = daysSinceLastLesson();

  if (daysSince === null) {
    state.currentStreak = 1;
  } else if (daysSince === 1) {
    state.currentStreak += 1;
  } else if (daysSince >= 2) {
    state.currentStreak = 1;
  }

  state.lastLessonDay = today;

  const nextStreak = Math.max(0, Number(state.currentStreak) || 0);
  const streakIncreased = nextStreak > previousStreak;
  if (streakIncreased) {
    state.streakBonusXp = Math.max(0, Number(state.streakBonusXp) || 0) + STREAK_DAILY_BONUS_XP;
  }

  return {
    streakIncreased,
    bonusXp: streakIncreased ? STREAK_DAILY_BONUS_XP : 0
  };
}

async function apiRequest(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    credentials: "include",
    body: body ? JSON.stringify(body) : undefined
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message = payload?.error?.message || `Request failed (${response.status})`;
    throw new Error(message);
  }

  return payload?.data;
}

function setAuthFeedback(message) {
  authFeedback.textContent = message;
}

function setProfileFeedback(message) {
  profileFeedback.textContent = message;
}

function switchAuthTab(tab) {
  state.authTab = tab;
  loginForm.classList.toggle("hidden", tab !== "login");
  signupForm.classList.toggle("hidden", tab !== "signup");
  setAuthFeedback("");
}

function showApp() {
  authScreen.classList.add("hidden");
  appShell.hidden = false;
  bottomMenu.hidden = false;
}

function showAuth() {
  authScreen.classList.remove("hidden");
  appShell.hidden = true;
  bottomMenu.hidden = true;
  closeChallengeRun();
}

function applyUserToProfile() {
  if (!state.currentUser) {
    return;
  }
  profileNameInput.value = state.currentUser.name || "";
  profileEmailInput.value = state.currentUser.email || "";
  profileCurrentPasswordInput.value = "";
  profilePasswordInput.value = "";
}

function emojiForTopic(topicId) {
  if (topicId === "programming_languages") {
    return "🧩";
  }
  if (topicId === "operating_systems") {
    return "🖥️";
  }
  if (topicId === "network") {
    return "📡";
  }
  if (topicId === "databases") {
    return "🗄️";
  }
  if (topicId === "cryptography") {
    return "🔐";
  }
  return "🏗️";
}

function getCidQuestionTemplates(topicId) {
  return CID_QUESTIONS[topicId] || CID_QUESTIONS.system_architecture || [];
}

function buildChallengeCatalog(challenges) {
  const catalog = {};
  const rows = Array.isArray(challenges) ? challenges : [];
  rows.forEach((row) => {
    const level = Number(row.level_no);
    const topicKey = String(row.topic_key || "").trim();
    if (!Number.isInteger(level) || !topicKey) {
      return;
    }
    if (!catalog[level]) {
      catalog[level] = {};
    }
    if (!catalog[level][topicKey]) {
      catalog[level][topicKey] = [];
    }
    const localized = getLocalizedCidQuestion(state.activeLanguage, topicKey, Number(row.question_index || 0));
    const questionText = localized?.question || String(row.question_text || "");
    const options = localized?.options
      || [row.option_a, row.option_b, row.option_c, row.option_d].map((item) => String(item || ""));

    catalog[level][topicKey].push({
      id: String(row.id),
      question: questionText,
      options,
      answer: Number(row.correct_option_index),
      questionIndex: Number(row.question_index || 0)
    });
  });

  Object.keys(catalog).forEach((level) => {
    Object.keys(catalog[level]).forEach((topicKey) => {
      catalog[level][topicKey].sort((a, b) => a.questionIndex - b.questionIndex);
    });
  });

  return catalog;
}

function getTaskQuestions(level, topicId) {
  const fromApi = state.challengeCatalog?.[level]?.[topicId];
  if (Array.isArray(fromApi) && fromApi.length) {
    return fromApi.slice(0, LESSONS_PER_LEVEL).map((item) => ({
      id: item.id,
      question: item.question,
      options: item.options,
      answer: item.answer
    }));
  }

  const templates = getCidQuestionTemplates(topicId).slice(0, LESSONS_PER_LEVEL);
  return templates.map((template, idx) => ({
    id: `l${level}_${topicId}_q${idx + 1}`,
    question: `[${t().levelWord} ${level}] ${template.question}`,
    options: template.options,
    answer: template.answer
  }));
}

function isQuestionDone(questionId) {
  return Boolean(state.lessonProgress[questionId]);
}

function isTopicTaskComplete(level, topicId) {
  return getTaskQuestions(level, topicId).every((question) => isQuestionDone(question.id));
}

function countCompletedTopicsInLevel(level) {
  return state.topics.filter((topic) => isTopicTaskComplete(level, topic.id)).length;
}

function isLevelComplete(level) {
  return countCompletedTopicsInLevel(level) === state.topics.length;
}

function countContiguousCompletedLevels() {
  let done = 0;
  for (let level = 1; level <= LEARN_LEVEL_COUNT; level += 1) {
    if (isLevelComplete(level)) {
      done += 1;
    } else {
      break;
    }
  }
  return done;
}

function recomputeProgress() {
  const nextTopicProgress = {};
  state.topics.forEach((topic) => {
    let topicLevelsDone = 0;
    for (let level = 1; level <= LEARN_LEVEL_COUNT; level += 1) {
      if (isTopicTaskComplete(level, topic.id)) {
        topicLevelsDone += 1;
      }
    }
    nextTopicProgress[topic.id] = topicLevelsDone;
  });
  state.topicProgress = nextTopicProgress;
  state.completedLevels = countContiguousCompletedLevels();
}

function countCorrectLessons() {
  return Object.values(state.lessonProgress).filter(Boolean).length;
}

function getTotalXp() {
  const lessonXp = countCorrectLessons() * XP_PER_CORRECT_LESSON;
  const bonusXp = Math.max(0, Number(state.streakBonusXp) || 0);
  const levelBonusXp = Math.max(0, Number(state.completedLevels) || 0) * LEVEL_COMPLETE_BONUS_XP;
  return lessonXp + bonusXp + levelBonusXp;
}

function getPatentByXp(xp) {
  const value = Number(xp || 0);
  if (value >= 7000) {
    return { emoji: "🪙", label: t().patentMarshal };
  }
  if (value >= 6000) {
    return { emoji: "🦅", label: t().patentLtGeneral };
  }
  if (value >= 5200) {
    return { emoji: "🏅", label: t().patentMajorGeneral };
  }
  if (value >= 4500) {
    return { emoji: "🦅", label: t().patentGeneral };
  }
  if (value >= 3900) {
    return { emoji: "🏵️", label: t().patentBrigadier };
  }
  if (value >= 3300) {
    return { emoji: "🎖️", label: t().patentLtColonel };
  }
  if (value >= 2800) {
    return { emoji: "🎖️", label: t().patentColonel };
  }
  if (value >= 2400) {
    return { emoji: "🧭", label: t().patentMajor };
  }
  if (value >= 2000) {
    return { emoji: "🎖️", label: t().patentCaptain };
  }
  if (value >= 1600) {
    return { emoji: "⭐", label: t().patentLieutenant };
  }
  if (value >= 1200) {
    return { emoji: "🛡️", label: t().patentChief };
  }
  if (value >= 900) {
    return { emoji: "🪖", label: t().patentWarrant };
  }
  if (value >= 650) {
    return { emoji: "🛡️", label: t().patentSergeant };
  }
  if (value >= 450) {
    return { emoji: "🪖", label: t().patentCorporal };
  }
  if (value >= 280) {
    return { emoji: "🎯", label: t().patentSpecialist };
  }
  if (value >= 130) {
    return { emoji: "🫡", label: t().patentPrivate };
  }
  return { emoji: "🎗️", label: t().patentRecruit };
}

function countCompletedLessonsForTopic(topicId) {
  let count = 0;
  for (let level = 1; level <= LEARN_LEVEL_COUNT; level += 1) {
    const questions = getTaskQuestions(level, topicId);
    questions.forEach((question) => {
      if (isQuestionDone(question.id)) {
        count += 1;
      }
    });
  }
  return count;
}

function setLessonFeedback(message) {
  lessonFeedback.textContent = message;
}

function readPreferences() {
  if (!state.currentUser) {
    return;
  }

  state.activeLanguage = "en";

  try {
    const raw = localStorage.getItem(userScopedKey("cyberlingo.preferences"));
    if (!raw) {
      return;
    }

    const parsed = JSON.parse(raw);
    if (SUPPORTED_LANGUAGES.includes(parsed.activeLanguage)) {
      state.activeLanguage = parsed.activeLanguage;
    }

  } catch {
    state.activeLanguage = "en";
  }
}

function persistPreferences() {
  if (!state.currentUser) {
    return;
  }

  localStorage.setItem(
    userScopedKey("cyberlingo.preferences"),
    JSON.stringify({
      activeLanguage: state.activeLanguage
    })
  );
}

function readProgress() {
  if (!state.currentUser) {
    return;
  }

  state.completedLevels = 0;
  state.topicProgress = {};
  state.lessonProgress = {};
  state.currentStreak = 0;
  state.streakBonusXp = 0;
  state.lastLessonDay = null;

  try {
    const raw = localStorage.getItem(userScopedKey("cyberlingo.progress"));
    if (!raw) {
      return;
    }

    const parsed = JSON.parse(raw);
    const legacyValue = Number(parsed.completedLevels);
    if (Number.isInteger(legacyValue) && legacyValue >= 0) {
      state.completedLevels = Math.min(legacyValue, state.levels.length);
    }

    if (parsed.topicProgress && typeof parsed.topicProgress === "object") {
      state.topicProgress = parsed.topicProgress;
    }
    if (parsed.lessonProgress && typeof parsed.lessonProgress === "object") {
      const nextLessonProgress = {};
      Object.entries(parsed.lessonProgress).forEach(([key, value]) => {
        if (typeof value === "boolean") {
          nextLessonProgress[key] = value;
          return;
        }
        if (value && typeof value === "object") {
          Object.entries(value).forEach(([nestedKey, nestedValue]) => {
            if (typeof nestedValue === "boolean") {
              nextLessonProgress[nestedKey] = nestedValue;
            }
          });
        }
      });
      state.lessonProgress = nextLessonProgress;
    }

    const streak = Number(parsed.currentStreak);
    if (Number.isInteger(streak) && streak >= 0) {
      state.currentStreak = streak;
    }

    const streakBonusXp = Number(parsed.streakBonusXp);
    if (Number.isFinite(streakBonusXp) && streakBonusXp >= 0) {
      state.streakBonusXp = Math.floor(streakBonusXp);
    }

    const lastLessonDay = Number(parsed.lastLessonDay);
    if (Number.isInteger(lastLessonDay) && lastLessonDay >= 0) {
      state.lastLessonDay = lastLessonDay;
    }
  } catch {
    state.completedLevels = 0;
    state.topicProgress = {};
    state.lessonProgress = {};
    state.currentStreak = 0;
    state.streakBonusXp = 0;
    state.lastLessonDay = null;
  }

  applyStreakDecay();
}

function persistProgress() {
  if (!state.currentUser) {
    return;
  }

  localStorage.setItem(
    userScopedKey("cyberlingo.progress"),
    JSON.stringify({
      completedLevels: state.completedLevels,
      topicProgress: state.topicProgress,
      lessonProgress: state.lessonProgress,
      currentStreak: state.currentStreak,
      streakBonusXp: state.streakBonusXp,
      lastLessonDay: state.lastLessonDay
    })
  );
}

function applyUiText() {
  const dict = t();
  document.documentElement.lang = state.activeLanguage;

  heroEyebrow.textContent = dict.heroEyebrow;
  heroSubtitle.textContent = dict.heroSubtitle;
  profileLanguagesTitle.textContent = dict.languagesTitle;
  journeyTitle.textContent = dict.journeyTitle;
  journeyHint.textContent = dict.journeyHint;
  topicsTitle.textContent = dict.topicsTitle;

  hudStreakLabel.textContent = dict.streak;
  hudXpLabel.textContent = dict.xp;
  hudRankLabel.textContent = dict.rank;

  rankingTitle.textContent = dict.rankingTitle;
  profileTitle.textContent = dict.profileTitle;
  profileAccountTitle.textContent = dict.accountTitle;
  profileNameInputLabel.textContent = dict.nameLabel;
  profileEmailInputLabel.textContent = dict.emailLabel;
  profileCurrentPasswordInputLabel.textContent = dict.currentPasswordLabel;
  profilePasswordInputLabel.textContent = dict.passwordLabel;
  profileSaveBtn.textContent = dict.saveProfile;
  logoutBtn.textContent = dict.logout;

  menuLearn.textContent = dict.menuLearn;
  menuTopics.textContent = dict.menuTopics;
  menuRanking.textContent = dict.menuRanking;
  menuProfile.textContent = dict.menuProfile;

  authSubtitle.textContent = dict.authSubtitle;
  authLoginBtn.textContent = dict.login;
  authSignupBtn.textContent = dict.createAccount;
  authOpenRegister.textContent = dict.createAccount;
  authOpenLogin.textContent = dict.backToLogin;
  authRegisterPrompt.textContent = dict.registerPrompt;
  authRegisterInfo.textContent = dict.registerInfo;
  challengeClose.textContent = dict.challengeExit;
  challengeClose.setAttribute("aria-label", dict.challengeCloseAria);
  challengeCheck.textContent = dict.challengeCheck;
}

function setMenuActive(target) {
  [menuLearn, menuTopics, menuRanking, menuProfile].forEach((button) => button.classList.remove("active"));
  target.classList.add("active");
}

function setActiveScreen(screen) {
  [learnScreen, topicsScreen, rankingScreen, profileScreen].forEach((node) => node.classList.remove("active-screen"));

  if (screen === "topics") {
    topicsScreen.classList.add("active-screen");
    setMenuActive(menuTopics);
    return;
  }

  if (screen === "ranking") {
    rankingScreen.classList.add("active-screen");
    setMenuActive(menuRanking);
    return;
  }

  if (screen === "profile") {
    profileScreen.classList.add("active-screen");
    setMenuActive(menuProfile);
    return;
  }

  learnScreen.classList.add("active-screen");
  setMenuActive(menuLearn);
}

function renderLanguageControls() {
  const emojiByLanguage = {
    en: "🇺🇸",
    pt: "🇧🇷",
    es: "🇪🇸"
  };

  languageEmojiPicker.innerHTML = "";

  SUPPORTED_LANGUAGES.forEach((lang) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lang-emoji-btn";
    button.textContent = emojiByLanguage[lang] || "🌐";
    button.setAttribute("aria-label", lang.toUpperCase());
    button.title = lang.toUpperCase();
    button.classList.toggle("active", lang === state.activeLanguage);
    button.addEventListener("click", () => {
      if (state.activeLanguage === lang) {
        return;
      }
      state.activeLanguage = lang;
      persistPreferences();
      refreshData();
    });
    languageEmojiPicker.appendChild(button);
  });
}

function renderLevels() {
  levelTrack.innerHTML = "";
  if (!state.topics.length) {
    return;
  }
  let doneTasks = 0;
  const totalTasks = LEARN_LEVEL_COUNT * state.topics.length;
  let pathIndex = 0;

  for (let level = 1; level <= LEARN_LEVEL_COUNT; level += 1) {
    const unlocked = level === 1 || isLevelComplete(level - 1);
    const completedTopics = countCompletedTopicsInLevel(level);
    doneTasks += completedTopics;

    const divider = document.createElement("li");
    divider.className = "level-divider";
    divider.innerHTML = `<span>${t().levelWord} ${level}</span><span>${completedTopics}/${state.topics.length}</span>`;
    levelTrack.appendChild(divider);

    state.topics.forEach((topic) => {
      const taskDone = isTopicTaskComplete(level, topic.id);
      const li = document.createElement("li");
      const orb = document.createElement("button");
      const info = document.createElement("article");
      const label = document.createElement("span");
      const desc = document.createElement("span");

      li.className = `journey-node task-node ${pathIndex % 2 === 0 ? "left" : "right"}`;
      info.className = "journey-meta task-meta";
      orb.className = "journey-orb task-orb";
      orb.type = "button";
      label.className = "level-label";
      desc.className = "level-desc";

      if (!unlocked) {
        li.classList.add("locked");
        orb.textContent = "🔒";
        orb.disabled = true;
      } else if (taskDone) {
        li.classList.add("complete");
        orb.textContent = "✅";
        orb.disabled = true;
      } else {
        li.classList.add("enabled");
        orb.textContent = emojiForTopic(topic.id);
      }

      orb.title = !unlocked ? t().locked : (taskDone ? t().complete : tr("taskLabel", { topic: topic.name }));
      orb.addEventListener("click", () => {
        if (!unlocked || taskDone) {
          return;
        }
        openChallengeRun(level, topic.id);
      });

      label.textContent = topic.name;
      desc.textContent = "";
      desc.hidden = true;
      info.append(label, desc);
      li.append(orb, info);
      levelTrack.appendChild(li);
      pathIndex += 1;
    });
  }

  const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
  overallProgress.textContent = `${progress}% ${t().progress}`;
}

function closeChallengeRun() {
  state.activeChallengeRun = null;
  challengeScreen.classList.add("hidden");
  challengeScreen.classList.remove("is-correct");
  challengeStatus.textContent = "";
  challengeOptions.innerHTML = "";
  challengeCelebration.classList.add("hidden");
  challengeCheck.disabled = true;
  challengeProgressFill.style.width = "0%";
}

function renderChallengeStep() {
  const run = state.activeChallengeRun;
  if (!run) {
    closeChallengeRun();
    return;
  }
  const current = run.items[run.index];
  if (!current) {
    closeChallengeRun();
    renderLevels();
    renderHud();
    renderTopics();
    persistProgress();
    scheduleStatsSync();
    return;
  }

  challengeProgress.textContent = tr("challengeProgressLabel", {
    level: run.level,
    topic: run.topicName,
    index: run.index + 1,
    total: run.items.length
  });

  const progressPercent = Math.round((run.index / run.items.length) * 100);
  challengeProgressFill.style.width = `${progressPercent}%`;
  challengeQuestion.textContent = normalizeChallengeQuestion(current.challenge.question);
  challengeOptions.innerHTML = "";
  challengeStatus.textContent = t().challengeSelectPrompt;
  challengeCelebration.classList.add("hidden");
  challengeScreen.classList.remove("is-correct");
  run.selectedOption = null;
  run.shuffledOptions = [];
  run.awaitingAdvance = false;
  challengeCheck.disabled = true;

  const shuffledOptions = shuffleArray(
    current.challenge.options.map((optionText, optionIndex) => ({
      text: optionText,
      isCorrect: optionIndex === current.challenge.answer
    }))
  );
  run.shuffledOptions = shuffledOptions;

  shuffledOptions.forEach((option, optionIndex) => {
    const optionBtn = document.createElement("button");
    optionBtn.type = "button";
    optionBtn.className = "ghost-btn challenge-option-btn";
    optionBtn.textContent = option.text;
    optionBtn.dataset.optionIndex = String(optionIndex);
    optionBtn.addEventListener("click", () => {
      if (!state.activeChallengeRun || state.activeChallengeRun.awaitingAdvance) {
        return;
      }
      state.activeChallengeRun.selectedOption = optionIndex;
      challengeCheck.disabled = false;
      Array.from(challengeOptions.querySelectorAll("button")).forEach((btn) => {
        btn.classList.toggle("is-selected", btn === optionBtn);
      });
    });
    challengeOptions.appendChild(optionBtn);
  });

  playChallengeTransition();
}

function submitChallengeAnswer() {
  const run = state.activeChallengeRun;
  if (!run || run.awaitingAdvance) {
    return;
  }

  const current = run.items[run.index];
  if (!current || !Number.isInteger(run.selectedOption)) {
    return;
  }

  run.awaitingAdvance = true;
  challengeCheck.disabled = true;
  const alreadyComplete = isQuestionDone(current.challenge.id);
  const selected = run.shuffledOptions?.[run.selectedOption];
  const correct = Boolean(selected?.isCorrect);
  const buttons = Array.from(challengeOptions.querySelectorAll("button"));
  const correctIndex = run.shuffledOptions.findIndex((option) => option.isCorrect);

  buttons.forEach((btn) => {
    btn.disabled = true;
    const index = Number(btn.dataset.optionIndex);
    if (index === correctIndex) {
      btn.classList.add("is-correct");
    }
    if (!correct && index === run.selectedOption) {
      btn.classList.add("is-wrong");
    }
  });

  if (correct) {
    challengeScreen.classList.add("is-correct");
    challengeCelebration.classList.remove("hidden");
    challengeStatus.textContent = `${t().correctCelebrate} ${alreadyComplete ? t().correctAlready : tr("correctWithXp", { xp: XP_PER_CORRECT_LESSON })}`;
    if (!alreadyComplete) {
      const previousCompletedLevels = Math.max(0, Number(state.completedLevels) || 0);
      state.lessonProgress[current.challenge.id] = true;
      const streakEvent = registerLessonActivity();
      const bonusMessages = [];
      if (streakEvent.streakIncreased) {
        bonusMessages.push(tr("streakBonusWithXp", {
          streak: state.currentStreak,
          xp: streakEvent.bonusXp
        }));
      }
      recomputeProgress();
      const levelGain = Math.max(0, Number(state.completedLevels || 0) - previousCompletedLevels);
      if (levelGain > 0) {
        const completedLevel = previousCompletedLevels + levelGain;
        bonusMessages.push(tr("levelBonusWithXp", {
          level: completedLevel,
          xp: levelGain * LEVEL_COMPLETE_BONUS_XP
        }));
      }
      if (bonusMessages.length) {
        challengeStatus.textContent = `${challengeStatus.textContent} • ${bonusMessages.join(" • ")}`;
      }
    }
  } else {
    const correctAnswer = run.shuffledOptions?.find((option) => option.isCorrect)?.text || "";
    challengeStatus.textContent = `${t().incorrectNoXp} ${tr("incorrectTeach", { answer: correctAnswer })}`;
  }

  const donePercent = Math.round(((run.index + 1) / run.items.length) * 100);
  challengeProgressFill.style.width = `${donePercent}%`;

  const feedbackDelayMs = correct ? 1800 : 3000;
  setTimeout(() => {
    if (!state.activeChallengeRun) {
      return;
    }
    state.activeChallengeRun.index += 1;
    if (state.activeChallengeRun.index >= state.activeChallengeRun.items.length) {
      const taskDone = isTopicTaskComplete(run.level, run.topicId);
      setLessonFeedback(taskDone ? t().taskDone : t().taskRetry);
      closeChallengeRun();
      renderLevels();
      renderHud();
      renderTopics();
      persistProgress();
      scheduleStatsSync();
      return;
    }
    renderChallengeStep();
  }, feedbackDelayMs);
}

function openChallengeRun(level, topicId) {
  const items = shuffleArray(getTaskQuestions(level, topicId)).map((challenge) => ({ challenge }));
  if (!items.length) {
    return;
  }

  const topic = state.topics.find((item) => item.id === topicId);

  state.activeChallengeRun = {
    topicId,
    level,
    topicName: topic ? topic.name : topicId,
    index: 0,
    selectedOption: null,
    awaitingAdvance: false,
    items
  };
  challengeScreen.classList.remove("hidden");
  challengeScreen.classList.remove("is-correct");
  challengeCelebration.classList.add("hidden");
  renderChallengeStep();
}

function renderTopics() {
  topicGrid.innerHTML = "";

  state.topics.forEach((topic) => {
    const totalLessons = LEARN_LEVEL_COUNT * LESSONS_PER_LEVEL;
    const completedLessons = countCompletedLessonsForTopic(topic.id);
    const topicProgressPercent = totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0;

    const fragment = topicTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".topic-card");
    fragment.querySelector(".topic-emoji").textContent = emojiForTopic(topic.id);
    const categoryNode = fragment.querySelector(".topic-category");
    if (topic.category) {
      categoryNode.textContent = topic.category;
      categoryNode.hidden = false;
    } else {
      categoryNode.textContent = "";
      categoryNode.hidden = true;
    }
    fragment.querySelector(".topic-title").textContent = topic.name;
    fragment.querySelector(".topic-summary").textContent = topic.summary;
    fragment.querySelector(".topic-progress-value").textContent = `${topicProgressPercent}%`;
    fragment.querySelector(".topic-progress-fill").style.width = `${topicProgressPercent}%`;
    card.classList.add("open-module");

    topicGrid.appendChild(fragment);
  });
}

function renderRanking(list) {
  rankingList.innerHTML = "";

  if (!Array.isArray(list) || !list.length) {
    const li = document.createElement("li");
    const left = document.createElement("span");
    const right = document.createElement("span");
    left.textContent = t().noRankingData;
    right.textContent = "0 XP";
    li.append(left, right);
    rankingList.appendChild(li);
    return;
  }

  list.slice(0, 10).forEach((entry) => {
    const li = document.createElement("li");
    const isCurrent = Number(entry.id) === Number(state.currentUser?.id);
    const patent = getPatentByXp(entry.xp);
    const left = document.createElement("span");
    const right = document.createElement("span");
    left.textContent = `${entry.rank}. ${patent.emoji} ${entry.name}${isCurrent ? t().youSuffix : ""}`;
    right.textContent = `${patent.label} • ${entry.xp} XP`;
    li.append(left, right);
    if (isCurrent) {
      li.style.borderColor = "#4cbf90";
    }
    rankingList.appendChild(li);
  });
}

function renderHud() {
  applyStreakDecay();
  const xp = getTotalXp();
  const streak = Math.max(0, Number(state.currentStreak) || 0);
  const streakEmoji = streak > 0 ? "🔥" : "🧊";
  const patent = getPatentByXp(xp);

  hudXpValue.textContent = String(xp);
  hudStreakValue.textContent = `${streakEmoji} ${streak}`;
  hudRankValue.textContent = `${patent.emoji} ${patent.label}`;
}

function renderError(message) {
  topicGrid.innerHTML = "";
  const error = document.createElement("div");
  error.className = "error";
  error.textContent = message;
  topicGrid.appendChild(error);
}

function normalizeTopics(rawTopics) {
  const langTopics = TOPIC_I18N[state.activeLanguage] || TOPIC_I18N.en;
  const list = Array.isArray(rawTopics) ? rawTopics : [];
  const groups = [
    {
      id: "programming_languages",
      name: langTopics.programming_languages.name,
      summary: langTopics.programming_languages.summary,
      match: (topic) => String(topic.category || "").toLowerCase().includes("programming")
    },
    {
      id: "operating_systems",
      name: langTopics.operating_systems.name,
      summary: langTopics.operating_systems.summary,
      match: (topic) => String(topic.category || "").toLowerCase().includes("operating")
    },
    {
      id: "network",
      name: langTopics.network.name,
      summary: langTopics.network.summary,
      match: (topic) =>
        String(topic.category || "").toLowerCase().includes("network") ||
        String(topic.name || "").toLowerCase().includes("network")
    },
    {
      id: "databases",
      name: langTopics.databases.name,
      summary: langTopics.databases.summary,
      match: (topic) =>
        String(topic.category || "").toLowerCase().includes("database") ||
        String(topic.name || "").toLowerCase().includes("database")
    },
    {
      id: "cryptography",
      name: langTopics.cryptography.name,
      summary: langTopics.cryptography.summary,
      match: (topic) =>
        String(topic.category || "").toLowerCase().includes("crypto") ||
        String(topic.name || "").toLowerCase().includes("crypto") ||
        String(topic.name || "").toLowerCase().includes("cript")
    },
    {
      id: "system_architecture",
      name: langTopics.system_architecture.name,
      summary: langTopics.system_architecture.summary,
      match: (topic) =>
        String(topic.category || "").toLowerCase().includes("information security") ||
        String(topic.name || "").toLowerCase().includes("information security") ||
        String(topic.category || "").toLowerCase().includes("architecture") ||
        String(topic.name || "").toLowerCase().includes("architecture")
    }
  ];

  return groups.map((group) => {
    const matched = list.filter(group.match);
    const lessonsCount = matched.reduce((sum, item) => sum + Number(item.lessons_count || 0), 0);
    return {
      id: group.id,
      category: "",
      name: group.name,
      summary: group.summary,
      lessons_count: lessonsCount > 0 ? lessonsCount : QUESTIONS_PER_TOPIC,
      difficulty_focus: ""
    };
  });
}

async function syncStats() {
  if (!state.currentUser) {
    return;
  }

  const completedQuestionIds = Object.entries(state.lessonProgress)
    .filter(([, done]) => Boolean(done))
    .map(([id]) => Number(id))
    .filter((id) => Number.isInteger(id) && id > 0);

  applyStreakDecay();
  const streak = Math.max(0, Number(state.currentStreak) || 0);

  try {
    await apiRequest("/api/stats/me", {
      method: "PATCH",
      auth: true,
      body: {
        completed_question_ids: completedQuestionIds,
        streak
      }
    });

    const ranking = await apiRequest("/api/ranking", { auth: false });
    renderRanking(ranking);
  } catch {
    // Best-effort sync.
  }
}

function scheduleStatsSync() {
  if (statsSyncTimer) {
    clearTimeout(statsSyncTimer);
  }
  statsSyncTimer = setTimeout(() => {
    syncStats();
  }, 250);
}

async function refreshData() {
  applyUiText();
  renderLanguageControls();
  setLessonFeedback("");

  const langQuery = `?lang=${state.activeLanguage}`;
  try {
    state.levels = await apiRequest(`/api/levels${langQuery}`, { auth: false });
    const rawTopics = await apiRequest(`/api/topics${langQuery}`, { auth: false });
    const rawChallenges = await apiRequest(`/api/challenges${langQuery}`, { auth: false });
    state.topics = normalizeTopics(rawTopics);
    state.challengeCatalog = buildChallengeCatalog(rawChallenges);
  } catch {
    state.levels = getFallbackLevels(state.activeLanguage);
    state.topics = getFallbackTopics(state.activeLanguage);
    state.challengeCatalog = {};
  }

  if (!state.topics.length) {
    renderError(t().noTopics);
    return;
  }

  const validTopicIds = new Set(state.topics.map((topic) => String(topic.id)));
  state.topicProgress = Object.fromEntries(
    Object.entries(state.topicProgress).filter(([topicId]) => validTopicIds.has(String(topicId)))
  );
  recomputeProgress();
  renderLevels();
  renderHud();
  renderTopics();

  try {
    const ranking = await apiRequest("/api/ranking", { auth: false });
    renderRanking(ranking);
  } catch {
    renderRanking([]);
  }

  scheduleStatsSync();
}

async function bootstrapAfterAuth() {
  readPreferences();
  readProgress();

  applyUserToProfile();
  showApp();
  setActiveScreen("learn");
  await refreshData();
}

async function initializeAuthSession() {
  try {
    const me = await apiRequest("/api/auth/me", { auth: true });
    state.currentUser = me.user;
    return true;
  } catch {
    state.currentUser = null;
    showAuth();
    switchAuthTab("login");
    return false;
  }
}

function signOut() {
  apiRequest("/api/auth/logout", { method: "POST", auth: true }).catch(() => {});
  state.currentUser = null;
  closeChallengeRun();
  setProfileFeedback("");
  showAuth();
  switchAuthTab("login");
}

menuLearn.addEventListener("click", () => setActiveScreen("learn"));
menuTopics.addEventListener("click", () => setActiveScreen("topics"));
menuRanking.addEventListener("click", () => setActiveScreen("ranking"));
menuProfile.addEventListener("click", () => setActiveScreen("profile"));
challengeClose.addEventListener("click", closeChallengeRun);
challengeCheck.addEventListener("click", submitChallengeAnswer);

authOpenRegister.addEventListener("click", () => switchAuthTab("signup"));
authOpenLogin.addEventListener("click", () => switchAuthTab("login"));

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setAuthFeedback("");

  try {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      auth: false,
      body: {
        email: loginEmail.value.trim(),
        password: loginPassword.value
      }
    });

    state.currentUser = data.user;
    loginForm.reset();
    await bootstrapAfterAuth();
  } catch (error) {
    setAuthFeedback(error instanceof Error ? error.message : t().loginFailed);
  }
});

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setAuthFeedback("");

  try {
    const data = await apiRequest("/api/auth/signup", {
      method: "POST",
      auth: false,
      body: {
        email: signupEmail.value.trim(),
        password: signupPassword.value
      }
    });

    state.currentUser = data.user;
    signupForm.reset();
    await bootstrapAfterAuth();
  } catch (error) {
    setAuthFeedback(error instanceof Error ? error.message : t().signupFailed);
  }
});

profileSaveBtn.addEventListener("click", async () => {
  if (!state.currentUser) {
    return;
  }

  const nextName = profileNameInput.value.trim();
  const nextEmail = profileEmailInput.value.trim();
  const currentPassword = profileCurrentPasswordInput.value;
  const newPassword = profilePasswordInput.value;

  const payload = {
    name: nextName,
    email: nextEmail
  };

  const changingSensitive =
    nextEmail.toLowerCase() !== String(state.currentUser.email).toLowerCase() || newPassword.length > 0;

  if (changingSensitive) {
    payload.current_password = currentPassword;
  }

  if (newPassword.length > 0) {
    payload.new_password = newPassword;
  }

  try {
    const data = await apiRequest("/api/auth/me", {
      method: "PATCH",
      auth: true,
      body: payload
    });

    state.currentUser = data.user;
    applyUserToProfile();
    renderHud();
    try {
      const ranking = await apiRequest("/api/ranking", { auth: false });
      renderRanking(ranking);
    } catch {
      renderRanking([]);
    }
    setProfileFeedback(t().profileUpdated);
  } catch (error) {
    setProfileFeedback(error instanceof Error ? error.message : t().profileUpdateFailed);
  }
});

logoutBtn.addEventListener("click", signOut);

applyUiText();
switchAuthTab("login");

initializeAuthSession().then((authenticated) => {
  if (authenticated) {
    bootstrapAfterAuth();
  }
});
