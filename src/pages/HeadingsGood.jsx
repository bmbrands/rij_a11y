import React from 'react';
import './HeadingsTutorial.css';

export default function HeadingsGood() {
  return (
    <div className="headings-tutorial">
      <div className="ft-slide">
        <div className="ft-columns">
          <div className="ft-col">
            <div className="ft-col-label">Resultaat</div>
            <div className="ht-preview">
              <div className="ht-page">

                <header className="ht-header-bar">
                  <h1 className="h1">Nieuwsoverzicht</h1>
                </header>

                <div className="ht-body">
                  <main className="ht-main-area">
                    <section>
                      <h2 className="h2">Binnenland</h2>
                      <p className="ht-paragraph">
                        De regering presenteert nieuwe plannen voor het onderwijs.
                        Minister belooft extra investeringen in basisscholen.
                      </p>

                      <h3 className="h3">Politiek</h3>
                      <p className="ht-paragraph">
                        Debat over de begroting duurt tot laat in de avond.
                      </p>

                      <h3 className="h3">Economie</h3>
                      <p className="ht-paragraph">
                        Werkloosheid daalt naar laagste punt in tien jaar.
                      </p>
                    </section>

                    <section>
                      <h2 className="h2">Buitenland</h2>
                      <p className="ht-paragraph">
                        Internationale top over klimaatverandering begint volgende week.
                      </p>

                      <h3 className="h3">Europa</h3>
                      <p className="ht-paragraph">
                        Nieuwe EU-regels voor digitale markten treden in werking.
                      </p>
                    </section>

                    <section>
                      <h2 className="h2">Natuur</h2>

                      <h3 className="h3">Beleef de Lente</h3>
                      <p className="ht-paragraph">
                        Leeftijdsverificatie voor de populaire Beleef de Lente-webcams.
                        Vanaf 1 april is het kijken alleen nog mogelijk na het invullen
                        van een leeftijdscheck. &ldquo;Zo beschermen we jonge kijkers tegen
                        livebeelden van parende vogels, die soms onverwacht in beeld
                        komen&rdquo;, meldt de organisatie.
                      </p>
                    </section>
                  </main>

                  <aside className="ht-sidebar-area">
                    <h2 className="h2">Weer &amp; Verkeer</h2>
                    <p className="ht-paragraph">
                      Vandaag bewolkt met kans op regen, 14°C.
                    </p>
                    <p className="ht-paragraph">
                      Files op de A2 en A12 richting Utrecht.
                    </p>
                  </aside>
                </div>

              </div>
            </div>
          </div>

          <div className="ft-col">
            <h2 className="ft-col-label">HTML-code</h2>
            <div className="ft-code">
              <pre>
<span className="code-comment">{'<!-- Semantische structuur -->'}</span>{'\n\n'}
<span className="code-new"><span className="code-tag">{'<header>'}</span></span>{'\n'}
{'  '}<span className="code-new"><span className="code-tag">{'<h1'}</span> <span className="code-attr">class</span>=<span className="code-value">"h1"</span><span className="code-tag">{'>'}</span>Nieuwsoverzicht<span className="code-tag">{'</h1>'}</span></span>{'\n'}
<span className="code-new"><span className="code-tag">{'</header>'}</span></span>{'\n\n'}
<span className="code-new"><span className="code-tag">{'<main>'}</span></span>{'\n'}
{'  '}<span className="code-new"><span className="code-tag">{'<section>'}</span></span>{'\n'}
{'    '}<span className="code-new"><span className="code-tag">{'<h2'}</span> <span className="code-attr">class</span>=<span className="code-value">"h2"</span><span className="code-tag">{'>'}</span>Binnenland<span className="code-tag">{'</h2>'}</span></span>{'\n'}
{'    '}<span className="code-tag">{'<p>'}</span>De regering presenteert...<span className="code-tag">{'</p>'}</span>{'\n\n'}
{'    '}<span className="code-new"><span className="code-tag">{'<h3'}</span> <span className="code-attr">class</span>=<span className="code-value">"h3"</span><span className="code-tag">{'>'}</span>Politiek<span className="code-tag">{'</h3>'}</span></span>{'\n'}
{'    '}<span className="code-tag">{'<p>'}</span>Debat over de begroting...<span className="code-tag">{'</p>'}</span>{'\n\n'}
{'    '}<span className="code-new"><span className="code-tag">{'<h3'}</span> <span className="code-attr">class</span>=<span className="code-value">"h3"</span><span className="code-tag">{'>'}</span>Economie<span className="code-tag">{'</h3>'}</span></span>{'\n'}
{'    '}<span className="code-tag">{'<p>'}</span>Werkloosheid daalt...<span className="code-tag">{'</p>'}</span>{'\n'}
{'  '}<span className="code-new"><span className="code-tag">{'</section>'}</span></span>{'\n\n'}
{'  '}<span className="code-new"><span className="code-tag">{'<section>'}</span></span>{'\n'}
{'    '}<span className="code-new"><span className="code-tag">{'<h2'}</span> <span className="code-attr">class</span>=<span className="code-value">"h2"</span><span className="code-tag">{'>'}</span>Buitenland<span className="code-tag">{'</h2>'}</span></span>{'\n'}
{'    '}<span className="code-tag">{'<p>'}</span>Internationale top...<span className="code-tag">{'</p>'}</span>{'\n\n'}
{'    '}<span className="code-new"><span className="code-tag">{'<h3'}</span> <span className="code-attr">class</span>=<span className="code-value">"h3"</span><span className="code-tag">{'>'}</span>Europa<span className="code-tag">{'</h3>'}</span></span>{'\n'}
{'    '}<span className="code-tag">{'<p>'}</span>Nieuwe EU-regels...<span className="code-tag">{'</p>'}</span>{'\n'}
{'  '}<span className="code-new"><span className="code-tag">{'</section>'}</span></span>{'\n\n'}
{'  '}<span className="code-new"><span className="code-tag">{'<section>'}</span></span>{'\n'}
{'    '}<span className="code-new"><span className="code-tag">{'<h2'}</span> <span className="code-attr">class</span>=<span className="code-value">"h2"</span><span className="code-tag">{'>'}</span>Natuur<span className="code-tag">{'</h2>'}</span></span>{'\n\n'}
{'    '}<span className="code-new"><span className="code-tag">{'<h3'}</span> <span className="code-attr">class</span>=<span className="code-value">"h3"</span><span className="code-tag">{'>'}</span>Beleef de Lente<span className="code-tag">{'</h3>'}</span></span>{'\n'}
{'    '}<span className="code-tag">{'<p>'}</span>Leeftijdsverificatie voor...<span className="code-tag">{'</p>'}</span>{'\n'}
{'  '}<span className="code-new"><span className="code-tag">{'</section>'}</span></span>{'\n'}
<span className="code-new"><span className="code-tag">{'</main>'}</span></span>{'\n\n'}
<span className="code-new"><span className="code-tag">{'<aside>'}</span></span>{'\n'}
{'  '}<span className="code-new"><span className="code-tag">{'<h2'}</span> <span className="code-attr">class</span>=<span className="code-value">"h2"</span><span className="code-tag">{'>'}</span>Weer &amp; Verkeer<span className="code-tag">{'</h2>'}</span></span>{'\n'}
{'  '}<span className="code-tag">{'<p>'}</span>Vandaag bewolkt...<span className="code-tag">{'</p>'}</span>{'\n'}
<span className="code-new"><span className="code-tag">{'</aside>'}</span></span>{'\n\n'}
<span className="code-comment">{'<!-- ✓ Schermlezer toont kopjeslijst'}</span>{'\n'}
<span className="code-comment">{'     ✓ Navigeren met H-toets'}</span>{'\n'}
<span className="code-comment">{'     ✓ Landmarks: main, aside, header'}</span>{'\n'}
<span className="code-comment">{'     ✓ Hiërarchie: h1 → h2 → h3 -->'}</span>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
