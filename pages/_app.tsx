import type { AppProps } from 'next/app';
import Head from 'next/head';
import localFont from 'next/font/local';
import { ArrowUp } from 'lucide-react';
import { Header } from '@/components/header';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { origin } from '@/content/site';
import '@/styles/globals.css';
import '@/styles/case.css';

const geist = localFont({
  src: '../fonts/Geist-Latin.woff2',
  weight: '100 900',
  display: 'swap',
  preload: true,
});

export default function App({ Component, pageProps, router }: AppProps<{ index?: number }>) {
  const project = pageProps.index === undefined ? undefined : projects[pageProps.index];
  const home = router.pathname === '/';
  const title = project ? `${project.name} — ${profile.name}` : `${profile.name} — ${profile.title}`;
  const description = project?.subtitle ?? `${profile.headline} ${profile.introduction}`;
  const canonical = home || project ? new URL(project ? `/projects/${project.slug}` : '/', origin).href : undefined;
  const image = new URL(`/social/${project?.slug ?? 'home'}.png`, origin).href;

  return (
    <>
      <Head>
        <title>{title}</title>
        <style>{`:root{--font-geist-sans:${geist.style.fontFamily}}`}</style>
        <meta name="description" content={description} />
        <meta name="author" content={profile.name} />
        {canonical ? <link rel="canonical" href={canonical} /> : <meta name="robots" content="noindex" />}
        {canonical && <meta property="og:url" content={canonical} />}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={project?.subtitle ?? profile.headline} />
        <meta property="og:type" content={project ? 'article' : 'website'} />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={project?.subtitle ?? profile.headline} />
        <meta name="twitter:image" content={image} />
      </Head>
      <a href="#main" className="skip">Skip to content</a>
      <Header current={home ? 'Home' : project ? 'Projects' : undefined} />
      <main id="main"><Component {...pageProps} /></main>
      <footer className="wrap flex items-center justify-between">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a className="inline-flex items-center gap-2" href="#top">Back to top <ArrowUp size={15} /></a>
      </footer>
    </>
  );
}
