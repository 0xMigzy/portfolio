import Document, { Head, Html, Main, NextScript } from 'next/document';

const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}`;

export default class PortfolioDocument extends Document {
  render() {
    const gallery = this.props.__NEXT_DATA__.page === '/projects/[slug]';
    return (
      <Html lang="en-GB">
        <Head>
          <link rel="icon" type="image/svg+xml" href="/icon.svg" />
          <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        </Head>
        <body id="top">
          <Main />
          <script type="module" defer src="/navigation.js" />
          {(gallery || process.env.NODE_ENV === 'development') && <script type="module" defer src="/gallery.js" />}
          <NextScript />
        </body>
      </Html>
    );
  }
}
