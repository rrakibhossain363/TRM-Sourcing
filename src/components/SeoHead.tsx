import { Helmet } from "react-helmet-async";
import { siteConfig } from "../data/siteConfig";

interface SeoHeadProps {
  path: keyof typeof siteConfig.seo;
}

export function SeoHead({ path }: SeoHeadProps) {
  const meta = siteConfig.seo[path] ?? {
    title: `${siteConfig.companyName} — ${siteConfig.tagline}`,
    description: siteConfig.subTagline,
  };

  const canonicalUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${path}`
      : undefined;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
    </Helmet>
  );
}
