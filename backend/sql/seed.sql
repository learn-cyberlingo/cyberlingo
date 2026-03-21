PRAGMA foreign_keys = ON;

DELETE FROM lessons_i18n;
DELETE FROM lessons;
DELETE FROM challenge_questions;
DELETE FROM topics_i18n;
DELETE FROM topics;
DELETE FROM levels_i18n;
DELETE FROM levels;
DELETE FROM user_stats;
DELETE FROM users;

INSERT INTO levels (id, title, stage, description, order_index) VALUES
  (1, 'Level 1', 'basic', 'Core cybersecurity foundations', 1),
  (2, 'Level 2', 'basic', 'Basic practical security tasks', 2),
  (3, 'Level 3', 'intermediate', 'Operating systems and scripts', 3),
  (4, 'Level 4', 'intermediate', 'Detection and hardening', 4),
  (5, 'Level 5', 'advanced', 'Offense and defense simulation', 5),
  (6, 'Level 6', 'advanced', 'Advanced incident response strategy', 6);

INSERT INTO levels_i18n (level_id, lang, title, description) VALUES
  (1, 'en', 'Level 1', 'Core cybersecurity foundations'),
  (2, 'en', 'Level 2', 'Basic practical security tasks'),
  (3, 'en', 'Level 3', 'Operating systems and scripts'),
  (4, 'en', 'Level 4', 'Detection and hardening'),
  (5, 'en', 'Level 5', 'Offense and defense simulation'),
  (6, 'en', 'Level 6', 'Advanced incident response strategy'),
  (1, 'pt', 'Nivel 1', 'Fundamentos centrais de ciberseguranca'),
  (2, 'pt', 'Nivel 2', 'Tarefas praticas basicas de seguranca'),
  (3, 'pt', 'Nivel 3', 'Sistemas operacionais e scripts'),
  (4, 'pt', 'Nivel 4', 'Deteccao e hardening'),
  (5, 'pt', 'Nivel 5', 'Simulacao de ataque e defesa'),
  (6, 'pt', 'Nivel 6', 'Estrategia avancada de resposta a incidentes'),
  (1, 'es', 'Nivel 1', 'Fundamentos centrales de ciberseguridad'),
  (2, 'es', 'Nivel 2', 'Tareas practicas basicas de seguridad'),
  (3, 'es', 'Nivel 3', 'Sistemas operativos y scripts'),
  (4, 'es', 'Nivel 4', 'Deteccion y hardening'),
  (5, 'es', 'Nivel 5', 'Simulacion de ataque y defensa'),
  (6, 'es', 'Nivel 6', 'Estrategia avanzada de respuesta a incidentes');

INSERT INTO topics (id, category, name, summary, lessons_count, difficulty_focus) VALUES
  (1, 'Programming Languages', 'C', 'Memory models, pointers, and common exploitation patterns.', 18, 'Basic'),
  (2, 'Programming Languages', 'Python', 'Automation scripts for monitoring and security analysis.', 18, 'Basic'),
  (3, 'Programming Languages', 'Bash', 'Command-line workflows for investigations and triage.', 18, 'Intermediate'),
  (4, 'Programming Languages', 'JavaScript', 'Web attack vectors and secure coding basics.', 18, 'Intermediate'),
  (5, 'Operating Systems', 'GNU/Linux', 'Permissions, process inspection, logging, and hardening.', 18, 'Intermediate'),
  (6, 'Operating Systems', 'Windows', 'Event logs, Active Directory basics, and endpoint controls.', 18, 'Intermediate'),
  (7, 'Network', 'Network', 'Protocols, segmentation, packet inspection, and anomalies.', 18, 'Advanced'),
  (8, 'Databases', 'Databases', 'SQL fundamentals, injection risks, and database security.', 18, 'Advanced'),
  (9, 'Information Security', 'Information Security', 'Threat modeling, IAM, governance, and risk.', 18, 'Advanced');

INSERT INTO topics_i18n (topic_id, lang, category, name, summary, difficulty_focus) VALUES
  (1, 'en', 'Programming Languages', 'C', 'Memory models, pointers, and common exploitation patterns.', 'Basic'),
  (2, 'en', 'Programming Languages', 'Python', 'Automation scripts for monitoring and security analysis.', 'Basic'),
  (3, 'en', 'Programming Languages', 'Bash', 'Command-line workflows for investigations and triage.', 'Intermediate'),
  (4, 'en', 'Programming Languages', 'JavaScript', 'Web attack vectors and secure coding basics.', 'Intermediate'),
  (5, 'en', 'Operating Systems', 'GNU/Linux', 'Permissions, process inspection, logging, and hardening.', 'Intermediate'),
  (6, 'en', 'Operating Systems', 'Windows', 'Event logs, Active Directory basics, and endpoint controls.', 'Intermediate'),
  (7, 'en', 'Network', 'Network', 'Protocols, segmentation, packet inspection, and anomalies.', 'Advanced'),
  (8, 'en', 'Databases', 'Databases', 'SQL fundamentals, injection risks, and database security.', 'Advanced'),
  (9, 'en', 'Information Security', 'Information Security', 'Threat modeling, IAM, governance, and risk.', 'Advanced'),
  (1, 'pt', 'Linguagens de Programacao', 'C', 'Modelos de memoria, ponteiros e padroes comuns de exploracao.', 'Basico'),
  (2, 'pt', 'Linguagens de Programacao', 'Python', 'Scripts de automacao para monitoramento e analise de seguranca.', 'Basico'),
  (3, 'pt', 'Linguagens de Programacao', 'Bash', 'Fluxos de linha de comando para investigacao e triagem.', 'Intermediario'),
  (4, 'pt', 'Linguagens de Programacao', 'JavaScript', 'Vetores de ataque web e bases de codigo seguro.', 'Intermediario'),
  (5, 'pt', 'Sistemas Operacionais', 'GNU/Linux', 'Permissoes, inspecao de processos, logs e hardening.', 'Intermediario'),
  (6, 'pt', 'Sistemas Operacionais', 'Windows', 'Logs de eventos, base de Active Directory e controles de endpoint.', 'Intermediario'),
  (7, 'pt', 'Rede', 'Rede', 'Protocolos, segmentacao, inspecao de pacotes e anomalias.', 'Avancado'),
  (8, 'pt', 'Bancos de Dados', 'Bancos de Dados', 'Fundamentos SQL, risco de injecao e seguranca de dados.', 'Avancado'),
  (9, 'pt', 'Seguranca da Informacao', 'Seguranca da Informacao', 'Modelagem de ameacas, IAM, governanca e risco.', 'Avancado'),
  (1, 'es', 'Lenguajes de Programacion', 'C', 'Modelos de memoria, punteros y patrones comunes de explotacion.', 'Basico'),
  (2, 'es', 'Lenguajes de Programacion', 'Python', 'Scripts de automatizacion para monitoreo y analisis de seguridad.', 'Basico'),
  (3, 'es', 'Lenguajes de Programacion', 'Bash', 'Flujos en linea de comandos para investigacion y triage.', 'Intermedio'),
  (4, 'es', 'Lenguajes de Programacion', 'JavaScript', 'Vectores de ataque web y fundamentos de codigo seguro.', 'Intermedio'),
  (5, 'es', 'Sistemas Operativos', 'GNU/Linux', 'Permisos, inspeccion de procesos, logs y hardening.', 'Intermedio'),
  (6, 'es', 'Sistemas Operativos', 'Windows', 'Logs de eventos, base de Active Directory y controles de endpoint.', 'Intermedio'),
  (7, 'es', 'Redes', 'Redes', 'Protocolos, segmentacion, inspeccion de paquetes y anomalias.', 'Avanzado'),
  (8, 'es', 'Bases de Datos', 'Bases de Datos', 'Fundamentos SQL, riesgo de inyeccion y seguridad de datos.', 'Avanzado'),
  (9, 'es', 'Seguridad de la Informacion', 'Seguridad de la Informacion', 'Modelado de amenazas, IAM, gobernanza y riesgo.', 'Avanzado');

WITH lesson_indexes(n) AS (VALUES (1), (2), (3))
INSERT INTO lessons (topic_id, level_id, lesson_index, slug, xp, estimated_minutes)
SELECT
  t.id,
  l.id,
  lesson_indexes.n,
  lower(replace(replace(replace(t.name, '/', '-'), ' ', '-'), '.', '')) || '-l' || l.id || '-m' || lesson_indexes.n,
  8 + (l.id * 2) + lesson_indexes.n,
  3 + lesson_indexes.n
FROM topics t
CROSS JOIN levels l
CROSS JOIN lesson_indexes;

INSERT INTO lessons_i18n (lesson_id, lang, title)
SELECT
  lessons.id,
  'en',
  levels.title || ' - ' || topics.name || ' - Micro Lesson ' || lessons.lesson_index
FROM lessons
JOIN levels ON levels.id = lessons.level_id
JOIN topics ON topics.id = lessons.topic_id;

INSERT INTO lessons_i18n (lesson_id, lang, title)
SELECT
  lessons.id,
  'pt',
  (SELECT title FROM levels_i18n WHERE levels_i18n.level_id = lessons.level_id AND levels_i18n.lang = 'pt') ||
  ' - ' ||
  (SELECT name FROM topics_i18n WHERE topics_i18n.topic_id = lessons.topic_id AND topics_i18n.lang = 'pt') ||
  ' - Micro Licao ' || lessons.lesson_index
FROM lessons;

INSERT INTO lessons_i18n (lesson_id, lang, title)
SELECT
  lessons.id,
  'es',
  (SELECT title FROM levels_i18n WHERE levels_i18n.level_id = lessons.level_id AND levels_i18n.lang = 'es') ||
  ' - ' ||
  (SELECT name FROM topics_i18n WHERE topics_i18n.topic_id = lessons.topic_id AND topics_i18n.lang = 'es') ||
  ' - Micro Leccion ' || lessons.lesson_index
FROM lessons;

WITH
  levels(n) AS (VALUES (1), (2), (3), (4), (5), (6)),
  templates(topic_key, cid_dimension, question_index, question_base, option_a, option_b, option_c, option_d, correct_option_index) AS (
    VALUES
      ('programming_languages', 'confidentiality', 1, '[CID - Confidencialidade] Em Programacao, qual pratica protege melhor dados sensiveis?', 'Salvar credenciais em texto puro', 'Criptografar dados sensiveis e limitar acesso', 'Expor segredos em logs', 'Compartilhar dump de producao', 1),
      ('programming_languages', 'integrity', 2, '[CID - Integridade] Em Programacao, o que ajuda a preservar a integridade?', 'Ignorar validacao', 'Validar entrada e aplicar verificacoes anti-tamper', 'Pular revisao de codigo', 'Editar producao sem controle', 1),
      ('programming_languages', 'availability', 3, '[CID - Disponibilidade] Em Programacao, o que melhora disponibilidade da aplicacao?', 'Criar ponto unico de falha', 'Usar health checks e tratamento de erro resiliente', 'Desativar monitoramento', 'Reiniciar manualmente sempre', 1),

      ('operating_systems', 'confidentiality', 1, '[CID - Confidencialidade] Em Sistemas Operacionais, o que protege confidencialidade?', 'Sem criptografia de disco', 'Criptografia de disco e acesso restrito por conta', 'Conta admin compartilhada', 'Perfis publicos sem restricao', 1),
      ('operating_systems', 'integrity', 2, '[CID - Integridade] Em Sistemas Operacionais, como preservar integridade?', 'Executar binarios nao verificados', 'Patching continuo e secure boot', 'Desativar logs', 'Remover controle de permissao', 1),
      ('operating_systems', 'availability', 3, '[CID - Disponibilidade] Em Sistemas Operacionais, o que sustenta disponibilidade?', 'Nao fazer backup', 'Redundancia e plano de recuperacao testado', 'Desativar alertas', 'Bloquear todas as atualizacoes', 1),

      ('network', 'confidentiality', 1, '[CID - Confidencialidade] Em Redes, o que garante confidencialidade no trafego?', 'Protocolos em texto puro', 'Criptografia de canal (TLS/VPN)', 'Wi-Fi aberto sem autenticacao', 'Espelhamento publico de pacotes', 1),
      ('network', 'integrity', 2, '[CID - Integridade] Em Redes, qual controle reforca integridade da comunicacao?', 'Sem validacao de mensagem', 'Assinatura/autenticacao criptografica', 'Open relay sem controle', 'Ignorar validacao de certificado', 1),
      ('network', 'availability', 3, '[CID - Disponibilidade] Em Redes, o que melhora disponibilidade?', 'Sem plano de DDoS', 'Rate limit e arquitetura resiliente', 'Apenas um provedor sem failover', 'Sem contingencia', 1),

      ('databases', 'confidentiality', 1, '[CID - Confidencialidade] Em Banco de Dados, qual combinacao e correta?', 'Leitura publica total', 'Least privilege e criptografia', 'Conta root compartilhada', 'Sem autenticacao', 1),
      ('databases', 'integrity', 2, '[CID - Integridade] Em Banco de Dados, como proteger integridade?', 'Escritas sem validacao', 'Constraints, transacoes e auditoria', 'Desativar backups', 'Sem controle de mudanca', 1),
      ('databases', 'availability', 3, '[CID - Disponibilidade] Em Banco de Dados, o que garante disponibilidade?', 'No unico sem replica', 'Replicacao e restore testado', 'Backup sem teste de restauracao', 'Recuperacao apenas manual', 1),

      ('cryptography', 'confidentiality', 1, '[CID - Confidencialidade] Em Criptografia, qual objetivo mapeia para confidencialidade?', 'Cifrar dados sensiveis', 'Checksum sem segredo', 'Expor chaves privadas', 'Ignorar rotacao de chaves', 0),
      ('cryptography', 'integrity', 2, '[CID - Integridade] Em Criptografia, qual mecanismo foca integridade?', 'Transmissao em texto puro', 'MAC/HMAC ou assinatura digital', 'Sem gerenciamento de chaves', 'Senha compartilhada', 1),
      ('cryptography', 'availability', 3, '[CID - Disponibilidade] Em Criptografia, como evitar indisponibilidade operacional?', 'Operacoes sem limite de custo', 'Criptografia forte com desenho operacional e recuperacao de chaves', 'Remover observabilidade', 'Bloquear acesso legitimo a chaves', 1),

      ('system_architecture', 'confidentiality', 1, '[CID - Confidencialidade] Em Arquitetura de Sistemas, o que reforca confidencialidade?', 'Confianca total entre servicos', 'Segmentacao e fronteiras de confianca', 'APIs internas publicas', 'Credenciais compartilhadas', 1),
      ('system_architecture', 'integrity', 2, '[CID - Integridade] Em Arquitetura de Sistemas, o que protege integridade?', 'Sem controle de mudanca', 'Artefatos assinados e pipeline imutavel', 'Hotfix manual sem rastreio', 'Sem trilha de auditoria', 1),
      ('system_architecture', 'availability', 3, '[CID - Disponibilidade] Em Arquitetura de Sistemas, o que sustenta disponibilidade?', 'Uma unica regiao', 'Redundancia, failover e planejamento de capacidade', 'Sem playbook de incidente', 'Sem observabilidade', 1)
  )
INSERT INTO challenge_questions (
  topic_key,
  level_no,
  question_index,
  cid_dimension,
  question_text,
  option_a,
  option_b,
  option_c,
  option_d,
  correct_option_index,
  xp
)
SELECT
  templates.topic_key,
  levels.n,
  templates.question_index,
  templates.cid_dimension,
  templates.question_base || ' (Nivel ' || levels.n || ')',
  templates.option_a,
  templates.option_b,
  templates.option_c,
  templates.option_d,
  templates.correct_option_index,
  40
FROM templates
CROSS JOIN levels
ORDER BY templates.topic_key, levels.n, templates.question_index;

INSERT INTO users (id, email, name, password_hash) VALUES
  (1001, 'zerocool@cyberlingo.app', 'ZeroCool', 'seeded-bot-account'),
  (1002, 'rootqueen@cyberlingo.app', 'RootQueen', 'seeded-bot-account'),
  (1003, 'packetninja@cyberlingo.app', 'PacketNinja', 'seeded-bot-account');

INSERT INTO user_stats (user_id, xp, levels_completed, streak) VALUES
  (1001, 6420, 36, 18),
  (1002, 5880, 31, 15),
  (1003, 5410, 29, 12);
