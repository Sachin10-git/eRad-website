import { Head } from 'vite-react-ssg';

export default function Seo({ title, description, path = '/' }) {
  const fullTitle = `${title} — eRad Solutions`;
  // Replaced at deploy time / left relative so this works before the domain is finalized.
  const canonical = path;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
    </Head>
  );
}
