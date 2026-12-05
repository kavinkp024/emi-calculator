import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
          data-ad-client="ca-pub-2625804790227682"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try{
                  var stored = localStorage.getItem('emi-theme');
                  var theme = stored === 'dark' || stored === 'light'
                    ? stored
                    : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                }catch(e){}
              })();
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try{
                  // If adsbygoogle already exists, wrap its push to ignore
                  // subsequent page-level ad initializations which throw.
                  var w = window;
                  var original = w.adsbygoogle && w.adsbygoogle.push ? w.adsbygoogle.push.bind(w.adsbygoogle) : null;
                  w.__adsense_page_level_initialized = false;
                  function safePush(){
                    try{
                      for(var i=0;i<arguments.length;i++){
                        var arg = arguments[i];
                        if(arg && arg.enable_page_level_ads){
                          if(w.__adsense_page_level_initialized) return [];
                          w.__adsense_page_level_initialized = true;
                        }
                      }
                    }catch(e){}
                    if(original) return original.apply(null, arguments);
                    return (w.adsbygoogle = w.adsbygoogle || []).push.apply(w.adsbygoogle, arguments);
                  }
                  if(w.adsbygoogle && w.adsbygoogle.push){
                    w.adsbygoogle.push = safePush;
                  } else {
                    // define a stub to be safe before the real script loads
                    w.adsbygoogle = w.adsbygoogle || [];
                    w.adsbygoogle.push = safePush;
                  }
                }catch(e){}
              })();
            `,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
