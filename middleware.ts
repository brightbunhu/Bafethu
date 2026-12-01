const MAINTENANCE_HOSTS = new Set([
  "bafethuevents.co.zw",
  "www.bafethuevents.co.zw",
]);

const MAINTENANCE_PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <meta name="theme-color" content="#061942" />
  <title>Bafethu Events &amp; Logistics — Under Maintenance</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      font-family: Poppins, Arial, Helvetica, sans-serif;
      background: radial-gradient(circle at 50% 0%, #123a86 0%, #061942 60%, #04122f 100%);
      color: #fff;
      text-align: center;
    }
    .card { max-width: 540px; }
    .mark {
      width: 76px;
      height: 76px;
      margin: 0 auto 28px;
      border-radius: 22px;
      display: grid;
      place-items: center;
      font-size: 1.6rem;
      font-weight: 800;
      letter-spacing: -1px;
      color: #fff;
      background: linear-gradient(135deg, #2563eb, #60a5fa);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
    }
    h1 { font-size: clamp(1.75rem, 5vw, 2.4rem); line-height: 1.15; margin: 0 0 16px; }
    p { color: #cbd5e1; font-size: 1rem; line-height: 1.7; margin: 0 0 12px; }
    .note { font-size: 0.85rem; color: #94a3b8; margin-top: 32px; }
  </style>
</head>
<body>
  <main class="card">
    <div class="mark">BE</div>
    <h1>Website Under Maintenance</h1>
    <p>We’re putting the finishing touches on Bafethu Events &amp; Logistics. Our site will be back soon.</p>
    <p>Thank you for your patience.</p>
    <p class="note">Bafethu Events &amp; Logistics · Gweru, Zimbabwe</p>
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
