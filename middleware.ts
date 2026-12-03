const MAINTENANCE_HOSTS = new Set([
  "bafethuevents.cw",
  "www.bafethuevents.cw",
]);

const MAINTENANCE_ASSETS = new Set([
  "/maintenance-bg.jpg",
  "/favicon.ico",
  "/favicon-16x16.png",
  "/favicon-32x32.png",
  "/favicon-48x48.png",
  "/favicon-96x96.png",
  "/apple-touch-icon.png",
  "/icon-192x192.png",
  "/icon-512x512.png",
  "/manifest.json",
]);

const MAINTENANCE_PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#061942" />
  <title>Bafethu Events &amp; Logistics — Under Maintenance</title>
  <link rel="icon" type="image/x-icon" href="/favicon.ico?v=3" sizes="any" />
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png?v=3" />
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png?v=3" />
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=3" />
  <style>
    * { box-sizing: border-box; }
    html, body { min-height: 100%; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      font-family: Poppins, Arial, Helvetica, sans-serif;
      color: #fff;
      text-align: center;
      background-color: #04122f;
      background-image:
        linear-gradient(135deg, rgba(4, 18, 47, 0.9) 0%, rgba(6, 25, 66, 0.74) 55%, rgba(4, 18, 47, 0.9) 100%),
        url("/maintenance-bg.jpg");
      background-position: center;
      background-size: cover;
      background-repeat: no-repeat;
      background-attachment: fixed;
    }
    .card {
      width: min(100%, 620px);
      padding: 42px 34px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 28px;
      background: rgba(4, 18, 47, 0.72);
      box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(12px);
    }
    .mark {
      width: 72px;
      height: 72px;
      margin: 0 auto 24px;
      border-radius: 22px;
      display: grid;
      place-items: center;
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: -1px;
      color: #fff;
      background: linear-gradient(135deg, #2563eb, #60a5fa);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
    }
    .eyebrow {
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #93c5fd;
      margin-bottom: 16px;
    }
    h1 {
      font-size: clamp(2rem, 6vw, 3rem);
      line-height: 1.1;
      margin: 0 0 18px;
      letter-spacing: -0.02em;
    }
    p { color: #dbe3f0; font-size: 1rem; line-height: 1.7; margin: 0 0 12px; }
    .note { font-size: 0.85rem; color: #9fb0c9; margin-top: 30px; }
    @media (max-width: 520px) {
      .card { padding: 32px 22px; border-radius: 22px; }
      .mark { width: 64px; height: 64px; margin-bottom: 20px; }
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="mark">BE</div>
    <div class="eyebrow">Bafethu Events &amp; Logistics</div>
    <h1>Website Under Maintenance</h1>
    <p>We’re putting the finishing touches on our website. It will be back soon.</p>
    <p>Thank you for your patience.</p>
    <p class="note">Gweru, Zimbabwe</p>
  </main>
</body>
</html>`;

function normalizeHost(value: string | null): string {
  return (value ?? "")
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "");
}

export const config = {
  matcher: "/:path*",
};

export default function middleware(request: Request) {
  const { pathname } = new URL(request.url);

  if (MAINTENANCE_ASSETS.has(pathname)) {
    return;
  }

  const hosts = [
    normalizeHost(request.headers.get("host")),
    normalizeHost(request.headers.get("x-forwarded-host")),
  ];

  if (hosts.some((host) => MAINTENANCE_HOSTS.has(host))) {
    return new Response(MAINTENANCE_PAGE, {
      status: 503,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-robots-tag": "noindex, nofollow",
      },
    });
  }
}
