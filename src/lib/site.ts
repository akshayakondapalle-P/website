export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProduction) {
    const withProtocol = vercelProduction.startsWith("http")
      ? vercelProduction
      : `https://${vercelProduction}`;
    return withProtocol.replace(/\/+$/, "");
  }

  return "http://localhost:3000";
}
