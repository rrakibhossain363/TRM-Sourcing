import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import nodemailer from "nodemailer";
import {
  validateAndSanitizeInquiry,
  type SanitizedInquiryPayload,
} from "./src/utils/security.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === "production";
const PORT = Number(process.env.PORT) || 3000;
const INQUIRY_RECIPIENT =
  process.env.INQUIRY_RECIPIENT_EMAIL?.trim() || "trmsourcing@gmail.com";
const DATA_DIR = path.resolve(__dirname, "data");
const INQUIRY_LOG_FILE = path.resolve(DATA_DIR, "inquiries.jsonl");

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 2000;
const rateBuckets = new Map<string, RateBucket>();

function getClientIp(req: Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.ip || req.socket.remoteAddress || "unknown";
}

function checkRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();

  if (rateBuckets.size > MAX_TRACKED_IPS) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) {
        rateBuckets.delete(key);
      }
    }
    if (rateBuckets.size > MAX_TRACKED_IPS) {
      rateBuckets.clear();
    }
  }

  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= RATE_MAX_REQUESTS) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

function isLoopbackHost(host: string): boolean {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "0.0.0.0"
  );
}

function isSameOriginMutation(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin) {
    return true;
  }
  try {
    const parsedOrigin = new URL(origin);
    const originHost = parsedOrigin.host.toLowerCase();
    const expectedHosts = new Set<string>();

    const forwardedHost = req.headers["x-forwarded-host"];
    if (typeof forwardedHost === "string") {
      for (const h of forwardedHost.split(",")) {
        const clean = h.trim().toLowerCase();
        if (clean) expectedHosts.add(clean);
      }
    }

    if (typeof req.headers.host === "string" && req.headers.host.trim()) {
      expectedHosts.add(req.headers.host.trim().toLowerCase());
    }

    if (process.env.APP_URL) {
      try {
        expectedHosts.add(new URL(process.env.APP_URL).host.toLowerCase());
      } catch {
        // Ignore malformed APP_URL
      }
    }

    if (expectedHosts.has(originHost)) {
      return true;
    }

    // Allow Cloud Run / reverse-proxy requests targeting the internal loopback container host
    const reqHost = req.headers.host?.trim().toLowerCase() || "";
    if (
      isLoopbackHost(reqHost) &&
      (parsedOrigin.hostname.endsWith(".run.app") ||
        isLoopbackHost(parsedOrigin.hostname))
    ) {
      return true;
    }

    return req.headers["sec-fetch-site"] === "same-origin";
  } catch {
    return false;
  }
}

function persistInquiryRecord(
  referenceId: string,
  payload: SanitizedInquiryPayload,
  receivedAt: string
): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const record = {
      referenceId,
      receivedAt,
      name: payload.name,
      company: payload.company,
      email: payload.email,
      phone: payload.phone,
      category: payload.category,
      message: payload.message,
    };
    fs.appendFileSync(
      INQUIRY_LOG_FILE,
      `${JSON.stringify(record)}\n`,
      "utf8"
    );
  } catch {
    // Non-fatal if container filesystem is read-only
  }
}

async function trySendViaSmtp(
  referenceId: string,
  payload: SanitizedInquiryPayload
): Promise<boolean> {
  const smtpUser =
    process.env.SMTP_USER?.trim() || process.env.GMAIL_USER?.trim();
  const smtpPass =
    process.env.SMTP_PASS?.trim() || process.env.GMAIL_APP_PASSWORD?.trim();
  if (!smtpUser || !smtpPass) {
    return false;
  }

  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const lines = [
    `Reference ID: ${referenceId}`,
    `Category: ${payload.category}`,
    `Name: ${payload.name}`,
    `Company / Factory: ${payload.company || "Not provided"}`,
    `Business Email: ${payload.email}`,
    `Buyer Phone / WhatsApp: ${payload.phone || "Not provided"}`,
    "",
    "Specifications & Quantities:",
    payload.message,
  ];

  await transporter.sendMail({
    from: `"TRM Sourcing Website" <${smtpUser}>`,
    to: INQUIRY_RECIPIENT,
    replyTo: payload.email,
    subject: `Quote Inquiry (${referenceId}): ${payload.category} — ${payload.name}`,
    text: lines.join("\n"),
  });

  return true;
}

function buildCspHeader(prod: boolean): string {
  const scriptSrc = prod ? "'self'" : "'self' 'unsafe-inline'";
  const connectSrc = prod ? "'self'" : "'self' ws: wss:";
  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob:",
    `connect-src ${connectSrc}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    ...(prod ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);

  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // Security headers on all HTTP responses
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-DNS-Prefetch-Control", "off");
    res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
    res.setHeader(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()"
    );
    res.setHeader("Content-Security-Policy", buildCspHeader(isProduction));

    if (req.secure || req.headers["x-forwarded-proto"] === "https") {
      res.setHeader(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains"
      );
    }
    next();
  });

  // Strict payload size cap & strict JSON parsing
  app.use(express.json({ limit: "16kb", strict: true }));

  // Handle malformed JSON cleanly without leaking parser stack traces
  app.use(
    (
      err: unknown,
      _req: Request,
      res: Response,
      next: NextFunction
    ) => {
      if (err instanceof SyntaxError && "body" in err) {
        res.status(400).json({ error: "Invalid JSON payload." });
        return;
      }
      next(err);
    }
  );

  // Health probe
  app.get("/api/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
  });

  // Hardened quote inquiry endpoint
  app.post("/api/inquiries", async (req: Request, res: Response) => {
    if (!isSameOriginMutation(req)) {
      res.status(403).json({ error: "Cross-origin inquiry requests are blocked." });
      return;
    }

    if (!req.is("application/json")) {
      res.status(415).json({ error: "Expected application/json content type." });
      return;
    }

    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      res.setHeader("Retry-After", String(rate.retryAfterSeconds));
      res.status(429).json({
        error: "Too many inquiries submitted. Please wait a moment and try again.",
      });
      return;
    }

    const validation = validateAndSanitizeInquiry(req.body);
    if (validation.isBot) {
      res.status(400).json({ error: "Unable to process automated submission." });
      return;
    }

    if (!validation.valid) {
      res.status(400).json({
        error: "Please check your inquiry details.",
        errors: validation.errors,
      });
      return;
    }

    const dateTag = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
    const referenceId = `TRM-${dateTag}-${suffix}`;
    const receivedAt = new Date().toISOString();

    persistInquiryRecord(referenceId, validation.sanitized, receivedAt);

    let emailStatus: "sent_via_smtp" | "forward_via_client" =
      "forward_via_client";
    try {
      const sent = await trySendViaSmtp(referenceId, validation.sanitized);
      if (sent) {
        emailStatus = "sent_via_smtp";
      }
    } catch {
      // Fall back cleanly to client-side FormSubmit forwarding
      emailStatus = "forward_via_client";
    }

    res.status(201).json({
      ok: true,
      referenceId,
      category: validation.sanitized.category,
      receivedAt,
      emailStatus,
      recipientEmail: INQUIRY_RECIPIENT,
    });
  });

  // Block unknown /api/* paths cleanly
  app.use("/api", (_req: Request, res: Response) => {
    res.status(404).json({ error: "API endpoint not found." });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const hmrDisabled = process.env.DISABLE_HMR === "true";
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: [".run.app", "localhost", ".localhost"],
        ws: { server: httpServer },
        hmr: hmrDisabled ? false : { server: httpServer },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    const resolvedDistIndex = path.resolve(distDir, "index.html");
    const publicDir = path.resolve(__dirname, "public");

    if (fs.existsSync(publicDir)) {
      app.use(
        express.static(publicDir, {
          dotfiles: "deny",
          index: false,
          maxAge: "1d",
        })
      );
    }

    app.use(
      express.static(distDir, {
        dotfiles: "deny",
        index: false,
        maxAge: "1d",
      })
    );

    app.get("/{*path}", (_req: Request, res: Response) => {
      if (!resolvedDistIndex.startsWith(distDir + path.sep)) {
        res.status(403).end();
        return;
      }
      res.sendFile(resolvedDistIndex);
    });
  }

  // Final error handler (never leaks internal stack traces)
  app.use(
    (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
      void err;
      if (!res.headersSent) {
        res.status(500).json({ error: "Internal server error." });
      }
    }
  );

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`TRM Sourcing server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err instanceof Error ? err.message : "unknown error");
  process.exit(1);
});
