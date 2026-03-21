const SESSION_COOKIE_NAME = "cyberlingo_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;
const PASSWORD_PBKDF2_ITERATIONS = 100000;
const PASSWORD_MIN_LENGTH = 10;
const LEVEL_COMPLETE_BONUS_XP = 100;
const STREAK_DAILY_BONUS_XP = 10;
const textEncoder = new TextEncoder();

function parseAllowedOrigins(env) {
  const configured = String(env.APP_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return new Set([
    ...configured,
    "http://localhost:4173",
    "http://127.0.0.1:4173"
  ]);
}

function isOriginAllowed(origin, env) {
  if (!origin) {
    return false;
  }
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return true;
  }
  return parseAllowedOrigins(env).has(origin);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = isOriginAllowed(origin, env) ? origin : "";

  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };

  if (allowed) {
    headers["Access-Control-Allow-Origin"] = allowed;
    headers["Access-Control-Allow-Credentials"] = "true";
  }

  return headers;
}

function securityHeaders(request) {
  const headers = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Cross-Origin-Opener-Policy": "same-origin",
    // API serves JSON only.
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    "Cache-Control": "no-store"
  };

  const protocol = new URL(request.url).protocol;
  if (protocol === "https:") {
    headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains; preload";
  }

  return headers;
}

function json(data, status, request, env, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...corsHeaders(request, env),
      ...securityHeaders(request),
      ...extraHeaders
    }
  });
}

function withError(message, status, request, env) {
  return json({ error: { message } }, status, request, env);
}

function parseLang(url) {
  const candidate = (url.searchParams.get("lang") || "en").toLowerCase();
  return ["en", "pt", "es"].includes(candidate) ? candidate : "en";
}

function parseCookies(request) {
  const raw = request.headers.get("Cookie") || "";
  const out = {};
  raw.split(";").forEach((part) => {
    const [name, ...rest] = part.trim().split("=");
    if (!name) {
      return;
    }
    out[name] = rest.join("=");
  });
  return out;
}

function makeSetCookie(request, token, maxAge) {
  const isSecure = new URL(request.url).protocol === "https:";
  const sameSite = isSecure ? "None" : "Lax";
  const secureFlag = isSecure ? "; Secure" : "";
  const priority = "; Priority=High";
  const partitioned = isSecure ? "; Partitioned" : "";
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly${secureFlag}; SameSite=${sameSite}; Max-Age=${maxAge}${priority}${partitioned}`;
}

function clearSessionCookie(request) {
  const isSecure = new URL(request.url).protocol === "https:";
  const sameSite = isSecure ? "None" : "Lax";
  const secureFlag = isSecure ? "; Secure" : "";
  const priority = "; Priority=High";
  const partitioned = isSecure ? "; Partitioned" : "";
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly${secureFlag}; SameSite=${sameSite}; Max-Age=0${priority}${partitioned}`;
}

function toBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function bytesToHex(buffer) {
  const bytes = new Uint8Array(buffer);
  let out = "";
  for (let i = 0; i < bytes.length; i += 1) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}

function randomToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return toBase64Url(bytes);
}

async function sha256Hex(value) {
  const digest = await crypto.subtle.digest("SHA-256", textEncoder.encode(value));
  return bytesToHex(digest);
}

async function pbkdf2(password, saltBytes, iterations = PASSWORD_PBKDF2_ITERATIONS) {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    textEncoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const derived = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations,
      hash: "SHA-256"
    },
    keyMaterial,
    256
  );

  return new Uint8Array(derived);
}

async function hashPassword(password) {
  const iterations = PASSWORD_PBKDF2_ITERATIONS;
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const derived = await pbkdf2(password, salt, iterations);
  return `pbkdf2$${iterations}$${toBase64Url(salt)}$${toBase64Url(derived)}`;
}

function fromBase64Url(input) {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) {
    return false;
  }
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a[i] ^ b[i];
  }
  return mismatch === 0;
}

async function verifyPassword(password, passwordHash) {
  try {
    const [algorithm, iterationsRaw, saltRaw, hashRaw] = String(passwordHash).split("$");
    if (algorithm !== "pbkdf2") {
      return false;
    }

    const iterations = Number(iterationsRaw);
    if (!Number.isInteger(iterations) || iterations <= 0 || iterations > PASSWORD_PBKDF2_ITERATIONS) {
      return false;
    }

    const salt = fromBase64Url(saltRaw);
    const expected = fromBase64Url(hashRaw);
    const derived = await pbkdf2(password, salt, iterations);
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

async function parseJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function validateEmail(email) {
  const value = String(email || "").trim();
  if (!value || value.length > 254 || value.includes(" ")) {
    return false;
  }

  const atIndex = value.indexOf("@");
  if (atIndex <= 0 || atIndex !== value.lastIndexOf("@") || atIndex === value.length - 1) {
    return false;
  }

  const localPart = value.slice(0, atIndex);
  const domainPart = value.slice(atIndex + 1);

  if (!localPart || !domainPart || localPart.length > 64) {
    return false;
  }

  if (domainPart.startsWith(".") || domainPart.endsWith(".") || domainPart.includes("..")) {
    return false;
  }

  const lastDot = domainPart.lastIndexOf(".");
  if (lastDot <= 0 || lastDot === domainPart.length - 1) {
    return false;
  }

  return true;
}

function validatePasswordStrength(password) {
  const value = String(password || "");
  if (value.length < PASSWORD_MIN_LENGTH || value.length > 128) {
    return false;
  }
  if (!/[a-z]/.test(value)) {
    return false;
  }
  if (!/[A-Z]/.test(value)) {
    return false;
  }
  if (!/[0-9]/.test(value)) {
    return false;
  }
  if (!/[^A-Za-z0-9]/.test(value)) {
    return false;
  }
  return true;
}

function utcDayStampFromSeconds(seconds) {
  return Math.floor(Number(seconds) / 86400);
}

function mustAllowOrigin(request, env) {
  const origin = request.headers.get("Origin") || "";
  if (!origin) {
    return false;
  }
  return isOriginAllowed(origin, env);
}

async function getUserByEmail(db, email) {
  return db
    .prepare(
      `SELECT id, email, name, password_hash
       FROM users
       WHERE email = ?`
    )
    .bind(email)
    .first();
}

async function getUserById(db, id) {
  return db
    .prepare(
      `SELECT id, email, name
       FROM users
       WHERE id = ?`
    )
    .bind(id)
    .first();
}

async function getUserPreferences(db, userId) {
  return db
    .prepare(
      `SELECT active_language
       FROM user_preferences
       WHERE user_id = ?`
    )
    .bind(userId)
    .first();
}

async function upsertUserPreferences(db, userId, activeLanguage) {
  await db
    .prepare(
      `INSERT INTO user_preferences (user_id, active_language, updated_at)
       VALUES (?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(user_id) DO UPDATE SET
         active_language = excluded.active_language,
         updated_at = CURRENT_TIMESTAMP`
    )
    .bind(userId, activeLanguage)
    .run();
}

async function createSession(db, userId) {
  const token = randomToken();
  const tokenHash = await sha256Hex(token);
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;

  await db
    .prepare(
      `INSERT INTO sessions (user_id, token_hash, expires_at)
       VALUES (?, ?, ?)`
    )
    .bind(userId, tokenHash, expiresAt)
    .run();

  return { token, expiresAt };
}

async function revokeSession(db, token) {
  if (!token) {
    return;
  }

  const tokenHash = await sha256Hex(token);
  await db
    .prepare(
      `UPDATE sessions
       SET revoked_at = unixepoch()
       WHERE token_hash = ? AND revoked_at IS NULL`
    )
    .bind(tokenHash)
    .run();
}

async function authenticateFromCookie(request, db) {
  const cookies = parseCookies(request);
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token) {
    return null;
  }

  const tokenHash = await sha256Hex(token);

  const session = await db
    .prepare(
      `SELECT users.id, users.email, users.name
       FROM sessions
       JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ?
         AND sessions.revoked_at IS NULL
         AND sessions.expires_at > unixepoch()`
    )
    .bind(tokenHash)
    .first();

  return session || null;
}

async function listTopics(db, lang) {
  const { results } = await db
    .prepare(
      `SELECT
         topics.id,
         COALESCE(topics_i18n.category, topics.category) AS category,
         COALESCE(topics_i18n.name, topics.name) AS name,
         COALESCE(topics_i18n.summary, topics.summary) AS summary,
         topics.lessons_count,
         COALESCE(topics_i18n.difficulty_focus, topics.difficulty_focus) AS difficulty_focus
       FROM topics
       LEFT JOIN topics_i18n
         ON topics_i18n.topic_id = topics.id
        AND topics_i18n.lang = ?
       ORDER BY topics.id`
    )
    .bind(lang)
    .all();

  return results;
}

async function listLevels(db, lang) {
  const { results } = await db
    .prepare(
      `SELECT
         levels.id,
         COALESCE(levels_i18n.title, levels.title) AS title,
         levels.stage,
         COALESCE(levels_i18n.description, levels.description) AS description,
         levels.order_index
       FROM levels
       LEFT JOIN levels_i18n
         ON levels_i18n.level_id = levels.id
        AND levels_i18n.lang = ?
       ORDER BY levels.order_index`
    )
    .bind(lang)
    .all();

  return results;
}

async function listLessonsByTopic(db, topicId, lang) {
  const { results } = await db
    .prepare(
      `SELECT
         lessons.id,
         lessons.topic_id,
         lessons.level_id,
         lessons.lesson_index,
         lessons.slug,
         COALESCE(lessons_i18n.title, lessons.slug) AS title,
         lessons.xp,
         lessons.estimated_minutes
       FROM lessons
       LEFT JOIN lessons_i18n
         ON lessons_i18n.lesson_id = lessons.id
        AND lessons_i18n.lang = ?
       WHERE lessons.topic_id = ?
       ORDER BY lessons.level_id, lessons.lesson_index`
    )
    .bind(lang, topicId)
    .all();

  return results;
}

async function listChallenges(db, { level, topicKey, lang } = {}) {
  const where = [];
  const binds = [];

  if (Number.isInteger(level) && level > 0) {
    where.push("level_no = ?");
    binds.push(level);
  }
  if (topicKey) {
    where.push("topic_key = ?");
    binds.push(topicKey);
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const statement = db.prepare(
    `SELECT
       challenge_questions.id,
       challenge_questions.topic_key,
       challenge_questions.level_no,
       challenge_questions.question_index,
       challenge_questions.cid_dimension,
       COALESCE(challenge_questions_i18n.question_text, challenge_questions.question_text) AS question_text,
       COALESCE(challenge_questions_i18n.option_a, challenge_questions.option_a) AS option_a,
       COALESCE(challenge_questions_i18n.option_b, challenge_questions.option_b) AS option_b,
       COALESCE(challenge_questions_i18n.option_c, challenge_questions.option_c) AS option_c,
       COALESCE(challenge_questions_i18n.option_d, challenge_questions.option_d) AS option_d
     FROM challenge_questions
     LEFT JOIN challenge_questions_i18n
       ON challenge_questions_i18n.question_id = challenge_questions.id
      AND challenge_questions_i18n.lang = ?
     ${whereSql}
     ORDER BY level_no, topic_key, question_index`
  );
  const query = statement.bind(lang || "en", ...binds);
  const { results } = await query.all();
  return results;
}

async function listRanking(db) {
  const { results } = await db
    .prepare(
      `SELECT
         users.id,
         users.name,
         user_stats.xp,
         user_stats.levels_completed,
         user_stats.streak
       FROM users
       JOIN user_stats ON user_stats.user_id = users.id
       ORDER BY user_stats.xp DESC, users.id ASC
       LIMIT 50`
    )
    .all();

  return results.map((row, index) => ({ ...row, rank: index + 1 }));
}

export default {
  async fetch(request, env) {
    const method = request.method;

    if (method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...corsHeaders(request, env),
          ...securityHeaders(request)
        }
      });
    }

    if (["POST", "PATCH", "PUT", "DELETE"].includes(method) && !mustAllowOrigin(request, env)) {
      return withError("Origin not allowed.", 403, request, env);
    }

    const db = env.DB;

    try {
      const url = new URL(request.url);
      const path = url.pathname;
      const lang = parseLang(url);

      if (path === "/") {
        return json(
          {
            service: "cyberlingo-api",
            version: "0.3.0",
            endpoints: [
              "POST /api/auth/signup",
              "POST /api/auth/login",
              "POST /api/auth/logout",
              "GET /api/auth/me",
              "PATCH /api/auth/me",
              "GET /api/preferences/me",
              "PATCH /api/preferences/me",
              "GET /api/stats/me",
              "PATCH /api/stats/me",
              "GET /api/ranking",
              "GET /api/topics",
              "GET /api/levels",
              "GET /api/topics/:topicId/lessons",
              "GET /api/challenges?level=1&topic_key=programming_languages",
              "POST /api/challenges/answer"
            ]
          },
          200,
          request,
          env
        );
      }

      if (path === "/api/auth/signup" && method === "POST") {
        const body = await parseJson(request);
        const email = String(body?.email || "").trim().toLowerCase();
        const password = String(body?.password || "");

        if (!validateEmail(email) || !validatePasswordStrength(password)) {
          return withError(
            "Use a valid email and a strong password (min 10 chars with upper, lower, number, and symbol).",
            400,
            request,
            env
          );
        }

        const existing = await getUserByEmail(db, email);
        if (existing) {
          return withError("Email already in use.", 409, request, env);
        }

        const name = email.split("@")[0];
        const passwordHash = await hashPassword(password);

        await db
          .prepare(
            `INSERT INTO users (email, name, password_hash)
             VALUES (?, ?, ?)`
          )
          .bind(email, name, passwordHash)
          .run();

        const createdUser = await getUserByEmail(db, email);
        const userId = Number(createdUser?.id);
        if (!Number.isInteger(userId) || userId <= 0) {
          throw new Error("Could not resolve created user id after signup.");
        }

        await db
          .prepare(
            `INSERT INTO user_stats (user_id, xp, levels_completed, streak)
             VALUES (?, 0, 0, 1)`
          )
          .bind(userId)
          .run();

        await upsertUserPreferences(db, userId, "en");

        const user = await getUserById(db, userId);
        const session = await createSession(db, userId);

        return json(
          { data: { user } },
          201,
          request,
          env,
          { "Set-Cookie": makeSetCookie(request, session.token, SESSION_TTL_SECONDS) }
        );
      }

      if (path === "/api/auth/login" && method === "POST") {
        const body = await parseJson(request);
        const email = String(body?.email || "").trim().toLowerCase();
        const password = String(body?.password || "");

        const userWithHash = await getUserByEmail(db, email);
        if (!userWithHash) {
          return withError("Invalid email or password.", 401, request, env);
        }

        const validPassword = await verifyPassword(password, userWithHash.password_hash);
        if (!validPassword) {
          return withError("Invalid email or password.", 401, request, env);
        }

        const user = {
          id: userWithHash.id,
          email: userWithHash.email,
          name: userWithHash.name
        };

        const session = await createSession(db, user.id);

        return json(
          { data: { user } },
          200,
          request,
          env,
          { "Set-Cookie": makeSetCookie(request, session.token, SESSION_TTL_SECONDS) }
        );
      }

      if (path === "/api/auth/logout" && method === "POST") {
        const cookies = parseCookies(request);
        await revokeSession(db, cookies[SESSION_COOKIE_NAME]);
        return json(
          { data: { ok: true } },
          200,
          request,
          env,
          { "Set-Cookie": clearSessionCookie(request) }
        );
      }

      if (path === "/api/auth/me" && method === "GET") {
        const user = await authenticateFromCookie(request, db);
        if (!user) {
          return withError("Unauthorized.", 401, request, env);
        }
        return json({ data: { user } }, 200, request, env);
      }

      if (path === "/api/auth/me" && method === "PATCH") {
        const user = await authenticateFromCookie(request, db);
        if (!user) {
          return withError("Unauthorized.", 401, request, env);
        }

        const body = await parseJson(request);
        const nextName = String(body?.name || user.name).trim();
        const nextEmail = String(body?.email || user.email).trim().toLowerCase();
        const currentPassword = String(body?.current_password || "");
        const newPassword = String(body?.new_password || "");

        if (!nextName) {
          return withError("Name is required.", 400, request, env);
        }

        if (!validateEmail(nextEmail)) {
          return withError("Invalid email.", 400, request, env);
        }

        const changingSensitive = nextEmail !== user.email || newPassword.length > 0;
        if (changingSensitive) {
          const withHash = await getUserByEmail(db, user.email);
          const validCurrent = await verifyPassword(currentPassword, withHash?.password_hash || "");
          if (!validCurrent) {
            return withError("Current password is invalid.", 401, request, env);
          }
        }

        if (newPassword && !validatePasswordStrength(newPassword)) {
          return withError(
            "New password must be strong (min 10 chars with upper, lower, number, and symbol).",
            400,
            request,
            env
          );
        }

        if (nextEmail !== user.email) {
          const emailOwner = await getUserByEmail(db, nextEmail);
          if (emailOwner && emailOwner.id !== user.id) {
            return withError("Email already in use.", 409, request, env);
          }
        }

        const nextHash = newPassword ? await hashPassword(newPassword) : null;

        await db
          .prepare(
            `UPDATE users
             SET name = ?,
                 email = ?,
                 password_hash = COALESCE(?, password_hash),
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = ?`
          )
          .bind(nextName, nextEmail, nextHash, user.id)
          .run();

        const updated = await getUserById(db, user.id);
        return json({ data: { user: updated } }, 200, request, env);
      }

      if (path === "/api/preferences/me" && method === "GET") {
        const user = await authenticateFromCookie(request, db);
        if (!user) {
          return withError("Unauthorized.", 401, request, env);
        }
        const prefs = await getUserPreferences(db, user.id);
        return json(
          { data: { active_language: prefs?.active_language || "en" } },
          200,
          request,
          env
        );
      }

      if (path === "/api/preferences/me" && method === "PATCH") {
        const user = await authenticateFromCookie(request, db);
        if (!user) {
          return withError("Unauthorized.", 401, request, env);
        }

        const body = await parseJson(request);
        const activeLanguage = String(body?.active_language || "").toLowerCase();
        if (!["en", "pt", "es"].includes(activeLanguage)) {
          return withError("Invalid active_language.", 400, request, env);
        }

        await upsertUserPreferences(db, user.id, activeLanguage);
        return json({ data: { active_language: activeLanguage } }, 200, request, env);
      }

      if (path === "/api/stats/me" && method === "GET") {
        const user = await authenticateFromCookie(request, db);
        if (!user) {
          return withError("Unauthorized.", 401, request, env);
        }

        const stats = await db
          .prepare(
            `SELECT xp, levels_completed, streak, unixepoch(updated_at) AS updated_at_epoch
             FROM user_stats
             WHERE user_id = ?`
          )
          .bind(user.id)
          .first();

        const completionsRows = await db
          .prepare(
            `SELECT question_id
             FROM user_challenge_completions
             WHERE user_id = ?`
          )
          .bind(user.id)
          .all();

        const completedQuestionIds = (completionsRows.results || [])
          .map((row) => Number(row.question_id))
          .filter((id) => Number.isInteger(id) && id > 0);

        return json(
          {
            data: {
              stats: {
                xp: Number(stats?.xp || 0),
                levels_completed: Number(stats?.levels_completed || 0),
                streak: Number(stats?.streak || 0),
                updated_at_epoch: Number(stats?.updated_at_epoch || 0)
              },
              completed_question_ids: completedQuestionIds
            }
          },
          200,
          request,
          env
        );
      }

      if (path === "/api/stats/me" && method === "PATCH") {
        const user = await authenticateFromCookie(request, db);
        if (!user) {
          return withError("Unauthorized.", 401, request, env);
        }
        return withError(
          "Deprecated endpoint. Submit answers through POST /api/challenges/answer.",
          410,
          request,
          env
        );
      }

      if (path === "/api/ranking" && method === "GET") {
        const data = await listRanking(db);
        return json({ data }, 200, request, env);
      }

      if (path === "/api/topics" && method === "GET") {
        const data = await listTopics(db, lang);
        return json({ data }, 200, request, env);
      }

      if (path === "/api/levels" && method === "GET") {
        const data = await listLevels(db, lang);
        return json({ data }, 200, request, env);
      }

      if (path === "/api/challenges" && method === "GET") {
        const levelRaw = Number(url.searchParams.get("level"));
        const level = Number.isInteger(levelRaw) && levelRaw > 0 ? levelRaw : undefined;
        const topicKey = String(url.searchParams.get("topic_key") || "").trim() || undefined;
        const data = await listChallenges(db, { level, topicKey, lang });
        return json({ data }, 200, request, env);
      }

      if (path === "/api/challenges/answer" && method === "POST") {
        const user = await authenticateFromCookie(request, db);
        if (!user) {
          return withError("Unauthorized.", 401, request, env);
        }

        const body = await parseJson(request);
        const questionId = Number(body?.question_id);
        const selectedOptionIndex = Number(body?.selected_option_index);
        if (
          !Number.isInteger(questionId) || questionId <= 0
          || !Number.isInteger(selectedOptionIndex) || selectedOptionIndex < 0 || selectedOptionIndex > 3
        ) {
          return withError("Invalid answer payload.", 400, request, env);
        }

        const question = await db
          .prepare(
            `SELECT id, level_no, correct_option_index, xp, option_a, option_b, option_c, option_d
             FROM challenge_questions
             WHERE id = ?`
          )
          .bind(questionId)
          .first();
        if (!question) {
          return withError("Question not found.", 404, request, env);
        }

        const correctOptionIndex = Number(question.correct_option_index);
        const correct = selectedOptionIndex === correctOptionIndex;
        let alreadyCompleted = false;
        let questionXpGain = 0;
        let levelBonusXp = 0;
        let streakBonusXp = 0;

        const currentStats = await db
          .prepare(
            `SELECT xp, levels_completed, streak, unixepoch(updated_at) AS updated_at_epoch
             FROM user_stats
             WHERE user_id = ?`
          )
          .bind(user.id)
          .first();

        const currentXp = Number(currentStats?.xp || 0);
        const currentLevels = Number(currentStats?.levels_completed || 0);
        const currentStreak = Math.max(0, Number(currentStats?.streak || 0));
        const lastStatsEpoch = Number(currentStats?.updated_at_epoch || 0);
        const nowEpoch = Math.floor(Date.now() / 1000);
        const todayDay = utcDayStampFromSeconds(nowEpoch);
        const lastStatsDay = lastStatsEpoch > 0 ? utcDayStampFromSeconds(lastStatsEpoch) : null;
        const daysSince = lastStatsDay === null ? null : todayDay - lastStatsDay;

        let nextXp = currentXp;
        let nextLevels = currentLevels;
        let nextStreak = currentStreak;

        if (correct) {
          const insertCompletion = await db
            .prepare(
              `INSERT OR IGNORE INTO user_challenge_completions (user_id, question_id)
               VALUES (?, ?)`
            )
            .bind(user.id, questionId)
            .run();

          const isNewCompletion = Number(insertCompletion?.meta?.changes || 0) > 0;
          alreadyCompleted = !isNewCompletion;

          if (isNewCompletion) {
            questionXpGain = Math.max(0, Number(question.xp || 0));

            if (lastStatsDay === null || (daysSince !== null && daysSince >= 2)) {
              nextStreak = 1;
              streakBonusXp = STREAK_DAILY_BONUS_XP;
            } else if (daysSince === 1) {
              nextStreak = currentStreak + 1;
              streakBonusXp = STREAK_DAILY_BONUS_XP;
            }

            const levelNo = Number(question.level_no);
            if (Number.isInteger(levelNo) && levelNo >= 1 && levelNo <= 6) {
              const levelProgress = await db
                .prepare(
                  `SELECT COUNT(DISTINCT challenge_questions.id) AS required_count,
                          COUNT(DISTINCT user_challenge_completions.question_id) AS done_count
                   FROM challenge_questions
                   LEFT JOIN user_challenge_completions
                     ON user_challenge_completions.question_id = challenge_questions.id
                    AND user_challenge_completions.user_id = ?
                   WHERE challenge_questions.level_no = ?`
                )
                .bind(user.id, levelNo)
                .first();

              const requiredCount = Number(levelProgress?.required_count || 0);
              const doneCount = Number(levelProgress?.done_count || 0);
              if (requiredCount > 0 && doneCount >= requiredCount) {
                const insertLevel = await db
                  .prepare(
                    `INSERT OR IGNORE INTO user_level_completions (user_id, level_no)
                     VALUES (?, ?)`
                  )
                  .bind(user.id, levelNo)
                  .run();
                if (Number(insertLevel?.meta?.changes || 0) > 0) {
                  levelBonusXp = LEVEL_COMPLETE_BONUS_XP;
                }
              }
            }

            const levelCountRow = await db
              .prepare(
                `SELECT COUNT(*) AS completed_levels
                 FROM user_level_completions
                 WHERE user_id = ?`
              )
              .bind(user.id)
              .first();
            nextLevels = Number(levelCountRow?.completed_levels || currentLevels);
            nextXp = currentXp + questionXpGain + streakBonusXp + levelBonusXp;

            await db
              .prepare(
                `INSERT INTO user_stats (user_id, xp, levels_completed, streak, updated_at)
                 VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
                 ON CONFLICT(user_id) DO UPDATE SET
                   xp = excluded.xp,
                   levels_completed = excluded.levels_completed,
                   streak = excluded.streak,
                   updated_at = CURRENT_TIMESTAMP`
              )
              .bind(user.id, nextXp, nextLevels, nextStreak)
              .run();
          }
        }

        const latestStats = await db
          .prepare(
            `SELECT xp, levels_completed, streak
             FROM user_stats
             WHERE user_id = ?`
          )
          .bind(user.id)
          .first();

        const options = [
          String(question.option_a || ""),
          String(question.option_b || ""),
          String(question.option_c || ""),
          String(question.option_d || "")
        ];
        const correctOptionText = options[correctOptionIndex] || "";

        return json(
          {
            data: {
              question_id: questionId,
              correct,
              already_completed: alreadyCompleted,
              correct_option_index: correctOptionIndex,
              correct_option_text: correctOptionText,
              awards: {
                questions_xp: questionXpGain,
                streak_bonus_xp: streakBonusXp,
                level_bonus_xp: levelBonusXp,
                total_xp_gain: questionXpGain + streakBonusXp + levelBonusXp
              },
              stats: {
                xp: Number(latestStats?.xp || 0),
                levels_completed: Number(latestStats?.levels_completed || 0),
                streak: Math.max(0, Number(latestStats?.streak || 0))
              }
            }
          },
          200,
          request,
          env
        );
      }

      const lessonsMatch = path.match(/^\/api\/topics\/(\d+)\/lessons$/);
      if (lessonsMatch && method === "GET") {
        const topicId = Number(lessonsMatch[1]);
        const data = await listLessonsByTopic(db, topicId, lang);
        return json({ data }, 200, request, env);
      }

      return withError("Not found.", 404, request, env);
    } catch (error) {
      console.error("Unhandled API error", error);
      return withError("Internal server error.", 500, request, env);
    }
  }
};
