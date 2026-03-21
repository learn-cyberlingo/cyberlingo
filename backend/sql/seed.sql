PRAGMA foreign_keys = ON;

DELETE FROM lessons_i18n;
DELETE FROM lessons;
DELETE FROM user_challenge_completions;
DELETE FROM user_level_completions;
DELETE FROM user_preferences;
DELETE FROM challenge_questions_i18n;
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

CREATE TABLE IF NOT EXISTS seed_challenge_scenarios (
  topic_key TEXT NOT NULL,
  level_no INTEGER NOT NULL,
  scenario_en TEXT NOT NULL,
  scenario_pt TEXT NOT NULL,
  scenario_es TEXT NOT NULL
);

INSERT INTO seed_challenge_scenarios (
  topic_key,
  level_no,
  scenario_en,
  scenario_pt,
  scenario_es
)
VALUES
      ('programming_languages', 1, 'A startup auth API stores user profiles and API tokens.', 'Uma API de autenticacao de startup armazena perfis e tokens de API.', 'Una API de autenticacion de startup almacena perfiles y tokens de API.'),
      ('programming_languages', 2, 'A web form accepts comments and file uploads from partners.', 'Um formulario web aceita comentarios e upload de arquivos de parceiros.', 'Un formulario web acepta comentarios y carga de archivos de socios.'),
      ('programming_languages', 3, 'An automation script executes remediation commands from tickets.', 'Um script de automacao executa comandos de remediacao a partir de tickets.', 'Un script de automatizacion ejecuta comandos de remediacion desde tickets.'),
      ('programming_languages', 4, 'A microservice validates JWTs and serializes untrusted payloads.', 'Um microsservico valida JWT e serializa payloads nao confiaveis.', 'Un microservicio valida JWT y serializa payloads no confiables.'),
      ('programming_languages', 5, 'A CI pipeline uses third-party packages and deployment secrets.', 'Um pipeline CI usa pacotes de terceiros e segredos de deploy.', 'Un pipeline CI usa paquetes de terceros y secretos de despliegue.'),
      ('programming_languages', 6, 'A critical hotfix is being prepared for the payment service.', 'Um hotfix critico esta sendo preparado para o servico de pagamentos.', 'Se esta preparando un hotfix critico para el servicio de pagos.'),

      ('operating_systems', 1, 'A new Linux VM baseline is being created for production.', 'Uma nova baseline de VM Linux esta sendo criada para producao.', 'Se esta creando una nueva linea base de VM Linux para produccion.'),
      ('operating_systems', 2, 'Windows workstations are being hardened in a domain environment.', 'Esta sendo feito hardening de estacoes Windows em ambiente de dominio.', 'Se esta endureciendo estaciones Windows en un entorno de dominio.'),
      ('operating_systems', 3, 'A jump server is introduced for privileged administrator access.', 'Um servidor bastion foi introduzido para acesso privilegiado de administradores.', 'Se introdujo un servidor bastion para acceso privilegiado de administradores.'),
      ('operating_systems', 4, 'A zero-day advisory requires emergency patch rollout.', 'Um alerta de zero-day exige rollout emergencial de patches.', 'Una alerta de zero-day exige despliegue urgente de parches.'),
      ('operating_systems', 5, 'SOC endpoints show intermittent EDR and telemetry failures.', 'Endpoints do SOC apresentam falhas intermitentes de EDR e telemetria.', 'Los endpoints del SOC muestran fallas intermitentes de EDR y telemetria.'),
      ('operating_systems', 6, 'Disaster recovery failover to secondary infrastructure is in progress.', 'O failover de recuperacao de desastres para infraestrutura secundaria esta em andamento.', 'Se esta ejecutando failover de recuperacion ante desastres hacia infraestructura secundaria.'),

      ('network', 1, 'A branch office VPN rollout is connecting new remote teams.', 'A implantacao de VPN da filial esta conectando novas equipes remotas.', 'El despliegue de VPN de la sucursal esta conectando nuevos equipos remotos.'),
      ('network', 2, 'Guest Wi-Fi must be isolated from corporate resources.', 'O Wi-Fi de visitantes precisa ser isolado dos recursos corporativos.', 'El Wi-Fi de invitados debe aislarse de los recursos corporativos.'),
      ('network', 3, 'A public API is running behind load balancers and a WAF.', 'Uma API publica esta atras de balanceadores e WAF.', 'Una API publica funciona detras de balanceadores y WAF.'),
      ('network', 4, 'Data center east-west traffic segmentation is being redesigned.', 'A segmentacao de trafego leste-oeste no data center esta sendo redesenhada.', 'Se esta redisenando la segmentacion de trafico este-oeste en el data center.'),
      ('network', 5, 'A DDoS campaign starts during product launch traffic peaks.', 'Uma campanha de DDoS comeca durante o pico de trafego do lancamento.', 'Una campana DDoS comienza durante el pico de trafico del lanzamiento.'),
      ('network', 6, 'Multi-region routing failover is activated after link instability.', 'O failover de roteamento multi-regiao foi ativado apos instabilidade de links.', 'Se activo failover de enrutamiento multi-region tras inestabilidad de enlaces.'),

      ('databases', 1, 'A customer table stores PII and billing metadata.', 'Uma tabela de clientes armazena PII e metadados de cobranca.', 'Una tabla de clientes almacena PII y metadatos de facturacion.'),
      ('databases', 2, 'An analytics replica is provisioned for BI queries.', 'Uma replica analitica foi provisionada para consultas de BI.', 'Se aprovisiono una replica analitica para consultas de BI.'),
      ('databases', 3, 'A migration script will update financial balance records.', 'Um script de migracao vai atualizar registros de saldo financeiro.', 'Un script de migracion actualizara registros de saldo financiero.'),
      ('databases', 4, 'A backup and restore drill is scheduled this week.', 'Um teste de backup e restauracao foi agendado para esta semana.', 'Esta semana se programo un simulacro de backup y restauracion.'),
      ('databases', 5, 'A multi-tenant SaaS database is onboarding high-value tenants.', 'Um banco SaaS multi-tenant esta recebendo tenants de alto valor.', 'Una base de datos SaaS multi-tenant incorpora clientes de alto valor.'),
      ('databases', 6, 'Incident response is investigating potential data exfiltration.', 'A resposta a incidentes investiga uma possivel exfiltracao de dados.', 'Respuesta a incidentes investiga una posible exfiltracion de datos.'),

      ('cryptography', 1, 'A signup service is implementing password storage controls.', 'Um servico de cadastro esta implementando controles de armazenamento de senha.', 'Un servicio de registro implementa controles de almacenamiento de contrasenas.'),
      ('cryptography', 2, 'A mobile app must protect API tokens on user devices.', 'Um app mobile precisa proteger tokens de API nos dispositivos dos usuarios.', 'Una app movil debe proteger tokens de API en dispositivos de usuarios.'),
      ('cryptography', 3, 'Service certificate rotation is planned this quarter.', 'A rotacao de certificados de servico esta planejada para este trimestre.', 'La rotacion de certificados de servicio esta planificada para este trimestre.'),
      ('cryptography', 4, 'A workflow now requires signed legal and audit documents.', 'Um fluxo agora exige assinatura de documentos legais e de auditoria.', 'Un flujo ahora requiere firma de documentos legales y de auditoria.'),
      ('cryptography', 5, 'An HSM integration is being deployed for production keys.', 'Uma integracao com HSM esta sendo implantada para chaves de producao.', 'Se despliega una integracion HSM para claves de produccion.'),
      ('cryptography', 6, 'Emergency response is handling a suspected key compromise.', 'A resposta emergencial esta lidando com suspeita de comprometimento de chaves.', 'La respuesta de emergencia esta gestionando una sospecha de compromiso de claves.'),

      ('system_architecture', 1, 'A monolith is being split into domain microservices.', 'Um monolito esta sendo dividido em microsservicos por dominio.', 'Un monolito se esta dividiendo en microservicios por dominio.'),
      ('system_architecture', 2, 'IAM policies are being standardized across engineering teams.', 'Politicas de IAM estao sendo padronizadas entre equipes de engenharia.', 'Se estandarizan politicas IAM entre equipos de ingenieria.'),
      ('system_architecture', 3, 'An event-driven architecture with queues is going live.', 'Uma arquitetura orientada a eventos com filas esta entrando em producao.', 'Una arquitectura orientada a eventos con colas entra en produccion.'),
      ('system_architecture', 4, 'Contractors now require controlled zero-trust access paths.', 'Contratados agora exigem caminhos de acesso controlados em zero trust.', 'Los contratistas ahora requieren rutas de acceso controladas en zero trust.'),
      ('system_architecture', 5, 'Business continuity plans are being updated for ransomware scenarios.', 'Planos de continuidade estao sendo atualizados para cenarios de ransomware.', 'Se actualizan planes de continuidad para escenarios de ransomware.'),
      ('system_architecture', 6, 'A post-incident redesign is removing high-risk single points.', 'Um redesenho pos-incidente esta removendo pontos unicos de alto risco.', 'Un rediseno posterior al incidente elimina puntos unicos de alto riesgo.');

CREATE TABLE IF NOT EXISTS seed_challenge_templates (
  topic_key TEXT NOT NULL,
  cid_dimension TEXT NOT NULL,
  question_index INTEGER NOT NULL,
  prompt_en TEXT NOT NULL,
  prompt_pt TEXT NOT NULL,
  prompt_es TEXT NOT NULL,
  option_a_en TEXT NOT NULL,
  option_b_en TEXT NOT NULL,
  option_c_en TEXT NOT NULL,
  option_d_en TEXT NOT NULL,
  option_a_pt TEXT NOT NULL,
  option_b_pt TEXT NOT NULL,
  option_c_pt TEXT NOT NULL,
  option_d_pt TEXT NOT NULL,
  option_a_es TEXT NOT NULL,
  option_b_es TEXT NOT NULL,
  option_c_es TEXT NOT NULL,
  option_d_es TEXT NOT NULL,
  correct_option_index INTEGER NOT NULL,
  xp INTEGER NOT NULL
);

INSERT INTO seed_challenge_templates (
  topic_key,
  cid_dimension,
  question_index,
  prompt_en,
  prompt_pt,
  prompt_es,
  option_a_en,
  option_b_en,
  option_c_en,
  option_d_en,
  option_a_pt,
  option_b_pt,
  option_c_pt,
  option_d_pt,
  option_a_es,
  option_b_es,
  option_c_es,
  option_d_es,
  correct_option_index,
  xp
)
VALUES
      ('programming_languages', 'confidentiality', 1, 'Which change best protects confidential data in this code path?', 'Qual mudanca melhor protege dados confidenciais neste fluxo de codigo?', 'Que cambio protege mejor los datos confidenciales en este flujo de codigo?', 'Hardcode API keys in source', 'Encrypt secrets and load from a secret manager', 'Log full request bodies in production', 'Share staging dumps in team chat', 'Fixar chaves de API no codigo-fonte', 'Criptografar segredos e carregar de um gerenciador de segredos', 'Registrar corpos completos das requisicoes em producao', 'Compartilhar dumps de homologacao no chat', 'Fijar claves API en el codigo fuente', 'Cifrar secretos y cargar desde un gestor de secretos', 'Registrar cuerpos completos de solicitudes en produccion', 'Compartir volcados de staging en chat del equipo', 1, 40),
      ('programming_languages', 'integrity', 2, 'Which control best preserves code and data integrity here?', 'Qual controle melhor preserva a integridade de codigo e dados aqui?', 'Que control preserva mejor la integridad de codigo y datos aqui?', 'Skip server-side validation', 'Validate input, use typed parsers, and require code review', 'Allow unsigned hotfixes directly in production', 'Disable audit logs for faster releases', 'Ignorar validacao no servidor', 'Validar entrada, usar parsers tipados e exigir revisao de codigo', 'Permitir hotfix sem assinatura direto em producao', 'Desativar logs de auditoria para entregar mais rapido', 'Omitir validacion del lado servidor', 'Validar entradas, usar parseadores tipados y exigir revision de codigo', 'Permitir hotfix sin firma directo en produccion', 'Desactivar logs de auditoria para lanzar mas rapido', 1, 40),
      ('programming_languages', 'availability', 3, 'Which engineering choice most improves service availability?', 'Qual escolha de engenharia mais melhora a disponibilidade do servico?', 'Que decision de ingenieria mejora mas la disponibilidad del servicio?', 'Run a single instance with manual restart', 'Use health checks, retries, and graceful degradation', 'Disable monitoring to reduce overhead', 'Restart only after user complaints', 'Executar instancia unica com reinicio manual', 'Usar health checks, retries e degradacao graciosa', 'Desativar monitoramento para reduzir overhead', 'Reiniciar apenas apos reclamacao de usuarios', 'Ejecutar una sola instancia con reinicio manual', 'Usar health checks, retries y degradacion elegante', 'Desactivar monitoreo para reducir overhead', 'Reiniciar solo despues de quejas de usuarios', 1, 40),

      ('operating_systems', 'confidentiality', 1, 'Which endpoint control best protects confidentiality?', 'Qual controle de endpoint melhor protege a confidencialidade?', 'Que control de endpoint protege mejor la confidencialidad?', 'Use one shared admin account', 'Enable disk encryption and least-privilege accounts', 'Store credentials in plaintext scripts', 'Disable screen lock for faster access', 'Usar uma conta admin compartilhada', 'Ativar criptografia de disco e contas com menor privilegio', 'Armazenar credenciais em scripts de texto puro', 'Desativar bloqueio de tela para acesso rapido', 'Usar una cuenta admin compartida', 'Habilitar cifrado de disco y cuentas de minimo privilegio', 'Guardar credenciales en scripts de texto plano', 'Desactivar bloqueo de pantalla para acceso rapido', 1, 40),
      ('operating_systems', 'integrity', 2, 'Which hardening control best preserves OS integrity?', 'Qual controle de hardening melhor preserva a integridade do sistema operacional?', 'Que control de hardening preserva mejor la integridad del sistema operativo?', 'Delay critical patches for convenience', 'Use secure boot, patch management, and file integrity monitoring', 'Allow unsigned kernel drivers', 'Disable operating system logs', 'Adiar patches criticos por conveniencia', 'Usar secure boot, gestao de patches e monitoracao de integridade de arquivos', 'Permitir drivers de kernel sem assinatura', 'Desativar logs do sistema operacional', 'Aplazar parches criticos por conveniencia', 'Usar secure boot, gestion de parches y monitoreo de integridad de archivos', 'Permitir drivers de kernel sin firma', 'Desactivar logs del sistema operativo', 1, 40),
      ('operating_systems', 'availability', 3, 'Which operational practice best sustains availability?', 'Qual pratica operacional melhor sustenta a disponibilidade?', 'Que practica operativa sostiene mejor la disponibilidad?', 'Keep backups without restore tests', 'Use redundant services and tested recovery procedures', 'Keep a single domain controller only', 'Rely only on manual recovery notes', 'Manter backups sem teste de restauracao', 'Usar servicos redundantes e procedimentos de recuperacao testados', 'Manter apenas um domain controller', 'Confiar apenas em anotacoes manuais de recuperacao', 'Mantener backups sin prueba de restauracion', 'Usar servicios redundantes y procedimientos de recuperacion probados', 'Mantener un solo controlador de dominio', 'Confiar solo en notas manuales de recuperacion', 1, 40),

      ('network', 'confidentiality', 1, 'Which network control best protects traffic confidentiality?', 'Qual controle de rede melhor protege a confidencialidade do trafego?', 'Que control de red protege mejor la confidencialidad del trafico?', 'Use plaintext protocols in internal segments', 'Enforce TLS or VPN and strict access control lists', 'Mirror sensitive traffic to public monitoring tools', 'Disable network authentication between zones', 'Usar protocolos em texto puro em segmentos internos', 'Aplicar TLS ou VPN e listas de controle de acesso estritas', 'Espelhar trafego sensivel para ferramentas publicas', 'Desativar autenticacao de rede entre zonas', 'Usar protocolos en texto plano en segmentos internos', 'Aplicar TLS o VPN y listas de control de acceso estrictas', 'Reflejar trafico sensible en herramientas publicas', 'Desactivar autenticacion de red entre zonas', 1, 40),
      ('network', 'integrity', 2, 'Which design best preserves network configuration and message integrity?', 'Qual desenho melhor preserva a integridade de configuracao e mensagens na rede?', 'Que diseno preserva mejor la integridad de configuracion y mensajes en la red?', 'Ignore certificate validation warnings', 'Use mutual authentication, packet integrity checks, and signed configs', 'Expose management ports to the internet', 'Allow config changes without approval trail', 'Ignorar alertas de validacao de certificado', 'Usar autenticacao mutua, verificacao de integridade de pacotes e configuracoes assinadas', 'Expor portas de gerenciamento para internet', 'Permitir mudancas de configuracao sem trilha de aprovacao', 'Ignorar alertas de validacion de certificados', 'Usar autenticacion mutua, verificacion de integridad de paquetes y configuraciones firmadas', 'Exponer puertos de gestion a internet', 'Permitir cambios de configuracion sin trazabilidad de aprobacion', 1, 40),
      ('network', 'availability', 3, 'Which control set most improves network availability under stress?', 'Qual conjunto de controles mais melhora a disponibilidade da rede sob estresse?', 'Que conjunto de controles mejora mas la disponibilidad de la red bajo estres?', 'Use a single ISP with no failover', 'Deploy DDoS protection, rate limits, and redundant paths', 'Disable health probes and alerts', 'Operate without incident runbooks', 'Usar um unico provedor sem failover', 'Implantar protecao DDoS, rate limits e caminhos redundantes', 'Desativar health probes e alertas', 'Operar sem runbooks de incidente', 'Usar un solo proveedor sin failover', 'Desplegar proteccion DDoS, rate limits y rutas redundantes', 'Desactivar health probes y alertas', 'Operar sin runbooks de incidentes', 1, 40),

      ('databases', 'confidentiality', 1, 'Which database control best protects confidential records?', 'Qual controle de banco de dados melhor protege registros confidenciais?', 'Que control de base de datos protege mejor registros confidenciales?', 'Grant all analysts administrative access', 'Use row-level access controls and encryption at rest and in transit', 'Copy production PII to shared spreadsheets', 'Use one shared root password for all apps', 'Conceder acesso administrativo para todos os analistas', 'Usar controle de acesso por linha e criptografia em repouso e em transito', 'Copiar PII de producao para planilhas compartilhadas', 'Usar uma senha root compartilhada para todos os apps', 'Dar acceso administrativo a todos los analistas', 'Usar control de acceso por fila y cifrado en reposo y en transito', 'Copiar PII de produccion a hojas compartidas', 'Usar una sola contrasena root compartida para todas las apps', 1, 40),
      ('databases', 'integrity', 2, 'Which change process best preserves data integrity?', 'Qual processo de mudanca melhor preserva a integridade dos dados?', 'Que proceso de cambios preserva mejor la integridad de los datos?', 'Run schema changes directly in production', 'Use transactions, constraints, and audited migrations', 'Disable consistency checks during releases', 'Allow direct manual table edits', 'Executar mudancas de schema direto em producao', 'Usar transacoes, constraints e migracoes auditadas', 'Desativar verificacoes de consistencia durante releases', 'Permitir edicoes manuais diretas em tabelas', 'Ejecutar cambios de esquema directo en produccion', 'Usar transacciones, constraints y migraciones auditadas', 'Desactivar verificaciones de consistencia durante releases', 'Permitir ediciones manuales directas en tablas', 1, 40),
      ('databases', 'availability', 3, 'Which data platform setup best improves availability?', 'Qual configuracao da plataforma de dados melhor melhora a disponibilidade?', 'Que configuracion de plataforma de datos mejora mejor la disponibilidad?', 'Keep backups without restore drills', 'Use replication plus tested restore and failover plans', 'Run a single primary with no standby', 'Pause monitoring during traffic peaks', 'Manter backups sem simulacao de restauracao', 'Usar replicacao com restore testado e planos de failover', 'Operar com primaria unica sem standby', 'Pausar monitoramento durante picos de trafego', 'Mantener backups sin simulacros de restauracion', 'Usar replicacion con restore probado y planes de failover', 'Operar con primaria unica sin standby', 'Pausar monitoreo durante picos de trafico', 1, 40),

      ('cryptography', 'confidentiality', 1, 'Which key management decision best protects confidentiality?', 'Qual decisao de gestao de chaves melhor protege a confidencialidade?', 'Que decision de gestion de claves protege mejor la confidencialidad?', 'Store private keys in the source repository', 'Use managed keys or HSM with strict access policies', 'Share keys over team chat when needed', 'Reuse keys flagged as compromised', 'Armazenar chaves privadas no repositorio de codigo', 'Usar chaves gerenciadas ou HSM com politicas de acesso estritas', 'Compartilhar chaves em chat da equipe quando necessario', 'Reutilizar chaves marcadas como comprometidas', 'Guardar claves privadas en el repositorio de codigo', 'Usar claves gestionadas o HSM con politicas de acceso estrictas', 'Compartir claves por chat del equipo cuando sea necesario', 'Reutilizar claves marcadas como comprometidas', 1, 40),
      ('cryptography', 'integrity', 2, 'Which mechanism best preserves artifact and message integrity?', 'Qual mecanismo melhor preserva a integridade de artefatos e mensagens?', 'Que mecanismo preserva mejor la integridad de artefactos y mensajes?', 'Use unsigned artifacts and plain hashes only', 'Apply digital signatures or HMAC with periodic key rotation', 'Accept expired certificates in production', 'Disable hash verification in CI', 'Usar artefatos sem assinatura e apenas hash simples', 'Aplicar assinaturas digitais ou HMAC com rotacao periodica de chaves', 'Aceitar certificados expirados em producao', 'Desativar verificacao de hash no CI', 'Usar artefactos sin firma y solo hashes simples', 'Aplicar firmas digitales o HMAC con rotacion periodica de claves', 'Aceptar certificados expirados en produccion', 'Desactivar verificacion de hash en CI', 1, 40),
      ('cryptography', 'availability', 3, 'Which crypto operations plan best preserves service availability?', 'Qual plano de operacao criptografica melhor preserva a disponibilidade do servico?', 'Que plan de operacion criptografica preserva mejor la disponibilidad del servicio?', 'Operate without key escrow or recovery procedures', 'Maintain key lifecycle controls, backups, and emergency recovery runbooks', 'Rotate keys without rollout planning', 'Block all crypto operations during incidents', 'Operar sem escrow de chave ou procedimentos de recuperacao', 'Manter controles de ciclo de vida, backup de chaves e runbooks de recuperacao emergencial', 'Rotacionar chaves sem planejamento de rollout', 'Bloquear todas as operacoes criptograficas durante incidentes', 'Operar sin escrow de claves ni procedimientos de recuperacion', 'Mantener controles de ciclo de vida, backups de claves y runbooks de recuperacion', 'Rotar claves sin plan de despliegue', 'Bloquear todas las operaciones criptograficas durante incidentes', 1, 40),

      ('system_architecture', 'confidentiality', 1, 'Which architecture decision best protects confidential boundaries?', 'Qual decisao de arquitetura melhor protege fronteiras confidenciais?', 'Que decision de arquitectura protege mejor los limites confidenciales?', 'Keep flat trust between all services', 'Use segmentation, IAM boundaries, and least-privilege service auth', 'Expose internal admin APIs on the public edge', 'Reuse shared credentials across domains', 'Manter confianca plana entre todos os servicos', 'Usar segmentacao, fronteiras de IAM e autenticacao de servico com menor privilegio', 'Expor APIs internas administrativas na borda publica', 'Reutilizar credenciais compartilhadas entre dominios', 'Mantener confianza plana entre todos los servicios', 'Usar segmentacion, limites de IAM y autenticacion de servicio de minimo privilegio', 'Exponer APIs internas administrativas en el borde publico', 'Reutilizar credenciales compartidas entre dominios', 1, 40),
      ('system_architecture', 'integrity', 2, 'Which delivery model best preserves system integrity?', 'Qual modelo de entrega melhor preserva a integridade do sistema?', 'Que modelo de entrega preserva mejor la integridad del sistema?', 'Deploy changes without provenance checks', 'Require signed artifacts, immutable pipelines, and policy checks', 'Allow manual production patching with no review', 'Skip change logs to move faster', 'Implantar mudancas sem verificacao de proveniencia', 'Exigir artefatos assinados, pipelines imutaveis e verificacao de politicas', 'Permitir patch manual em producao sem revisao', 'Pular logs de mudanca para acelerar', 'Desplegar cambios sin verificar procedencia', 'Exigir artefactos firmados, pipelines inmutables y controles de politicas', 'Permitir parche manual en produccion sin revision', 'Omitir registros de cambios para acelerar', 1, 40),
      ('system_architecture', 'availability', 3, 'Which resilience pattern most improves platform availability?', 'Qual padrao de resiliencia mais melhora a disponibilidade da plataforma?', 'Que patron de resiliencia mejora mas la disponibilidad de la plataforma?', 'Operate a single-region deployment', 'Use multi-region redundancy with tested failover and chaos drills', 'Disable observability to reduce cost', 'Skip capacity planning for peak events', 'Operar com deploy em regiao unica', 'Usar redundancia multi-regiao com failover testado e chaos drills', 'Desativar observabilidade para reduzir custo', 'Ignorar planejamento de capacidade para picos', 'Operar con despliegue de region unica', 'Usar redundancia multi-region con failover probado y chaos drills', 'Desactivar observabilidad para reducir costo', 'Omitir planificacion de capacidad para picos', 1, 40);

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
  seed_challenge_scenarios.topic_key,
  seed_challenge_scenarios.level_no,
  seed_challenge_templates.question_index,
  seed_challenge_templates.cid_dimension,
  seed_challenge_scenarios.scenario_en || ' ' || seed_challenge_templates.prompt_en,
  seed_challenge_templates.option_a_en,
  seed_challenge_templates.option_b_en,
  seed_challenge_templates.option_c_en,
  seed_challenge_templates.option_d_en,
  seed_challenge_templates.correct_option_index,
  seed_challenge_templates.xp
FROM seed_challenge_scenarios
JOIN seed_challenge_templates ON seed_challenge_templates.topic_key = seed_challenge_scenarios.topic_key
ORDER BY seed_challenge_scenarios.topic_key, seed_challenge_scenarios.level_no, seed_challenge_templates.question_index;

INSERT INTO challenge_questions_i18n (
  question_id,
  lang,
  question_text,
  option_a,
  option_b,
  option_c,
  option_d
)
SELECT
  challenge_questions.id,
  'pt',
  seed_challenge_scenarios.scenario_pt || ' ' || seed_challenge_templates.prompt_pt,
  seed_challenge_templates.option_a_pt,
  seed_challenge_templates.option_b_pt,
  seed_challenge_templates.option_c_pt,
  seed_challenge_templates.option_d_pt
FROM challenge_questions
JOIN seed_challenge_scenarios
  ON seed_challenge_scenarios.topic_key = challenge_questions.topic_key
 AND seed_challenge_scenarios.level_no = challenge_questions.level_no
JOIN seed_challenge_templates
  ON seed_challenge_templates.topic_key = challenge_questions.topic_key
 AND seed_challenge_templates.question_index = challenge_questions.question_index
UNION ALL
SELECT
  challenge_questions.id,
  'es',
  seed_challenge_scenarios.scenario_es || ' ' || seed_challenge_templates.prompt_es,
  seed_challenge_templates.option_a_es,
  seed_challenge_templates.option_b_es,
  seed_challenge_templates.option_c_es,
  seed_challenge_templates.option_d_es
FROM challenge_questions
JOIN seed_challenge_scenarios
  ON seed_challenge_scenarios.topic_key = challenge_questions.topic_key
 AND seed_challenge_scenarios.level_no = challenge_questions.level_no
JOIN seed_challenge_templates
  ON seed_challenge_templates.topic_key = challenge_questions.topic_key
 AND seed_challenge_templates.question_index = challenge_questions.question_index;

DROP TABLE IF EXISTS seed_challenge_templates;
DROP TABLE IF EXISTS seed_challenge_scenarios;
