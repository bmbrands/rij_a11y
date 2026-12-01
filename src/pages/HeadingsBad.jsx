import React from 'react';
import './HeadingsTutorial.css';

export default function HeadingsBad() {
  return (
    <div className="headings-tutorial">
      <div className="ft-slide">
        <div className="ft-columns">
          <div className="ft-col">
            <div className="ft-col-label">Resultaat</div>
            <div className="ht-preview">
              <div className="ht-page">

                <div className="ht-header-bar">
                  <div className="h1">Nieuwsoverzicht</div>
                </div>

                <div className="ht-body">
                  <div className="ht-main-area">
                    <div>
                      <div className="h2">Binnenland</div>
                      <div className="ht-paragraph">
                        De regering presenteert nieuwe plannen voor het onderwijs.
                        Minister belooft extra investeringen in basisscholen.
                      </div>

                      <div className="h3">Politiek</div>
                      <div className="ht-paragraph">
                        Debat over de begroting duurt tot laat in de avond.
                      </div>

                      <div className="h3">Economie</div>
                      <div className="ht-paragraph">
                        Werkloosheid daalt naar laagste punt in tien jaar.
                      </div>
                    </div>

                    <div>
                      <div className="h2">Buitenland</div>
                      <div className="ht-paragraph">
                        Internationale top over klimaatverandering begint volgende week.
                      </div>

                      <div className="h3">Europa</div>
                      <div className="ht-paragraph">
                        Nieuwe EU-regels voor digitale markten treden in werking.
                      </div>
                    </div>

                    <div>
                      <div className="h2">Natuur</div>

                      <div className="h3">Beleef de Lente</div>
                      <div className="ht-paragraph">
                        Leeftijdsverificatie voor de populaire Beleef de Lente-webcams.
                        Vanaf 1 april is het kijken alleen nog mogelijk na het invullen
                        van een leeftijdscheck. &ldquo;Zo beschermen we jonge kijkers tegen
                        livebeelden van parende vogels, die soms onverwacht in beeld
                        komen&rdquo;, meldt de organisatie.
                      </div>
                    </div>
                  </div>

                  <div className="ht-sidebar-area">
                    <div className="h2">Weer &amp; Verkeer</div>
                    <div className="ht-paragraph">
                      Vandaag bewolkt met kans op regen, 14°C.
                    </div>
                    <div className="ht-paragraph">
                      Files op de A2 en A12 richting Utrecht.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div className="ft-col">
            <h2 className="ft-col-label">HTML-code</h2>
            <div className="ft-code">
              <pre>
<span className="code-comment">{'<!-- Alles is een <div> — geen structuur -->'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h1"</span><span className="code-tag">{'>'}</span>Nieuwsoverzicht<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h2"</span><span className="code-tag">{'>'}</span>Binnenland<span className="code-tag">{'</div>'}</span>{'\n'}
<span className="code-tag">{'<div>'}</span>De regering presenteert...<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h3"</span><span className="code-tag">{'>'}</span>Politiek<span className="code-tag">{'</div>'}</span>{'\n'}
<span className="code-tag">{'<div>'}</span>Debat over de begroting...<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h3"</span><span className="code-tag">{'>'}</span>Economie<span className="code-tag">{'</div>'}</span>{'\n'}
<span className="code-tag">{'<div>'}</span>Werkloosheid daalt...<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h2"</span><span className="code-tag">{'>'}</span>Buitenland<span className="code-tag">{'</div>'}</span>{'\n'}
<span className="code-tag">{'<div>'}</span>Internationale top...<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h3"</span><span className="code-tag">{'>'}</span>Europa<span className="code-tag">{'</div>'}</span>{'\n'}
<span className="code-tag">{'<div>'}</span>Nieuwe EU-regels...<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h2"</span><span className="code-tag">{'>'}</span>Natuur<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h3"</span><span className="code-tag">{'>'}</span>Beleef de Lente<span className="code-tag">{'</div>'}</span>{'\n'}
<span className="code-tag">{'<div>'}</span>Leeftijdsverificatie voor...<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"h2"</span><span className="code-tag">{'>'}</span>Weer &amp; Verkeer<span className="code-tag">{'</div>'}</span>{'\n'}
<span className="code-tag">{'<div>'}</span>Vandaag bewolkt...<span className="code-tag">{'</div>'}</span>{'\n\n'}
<span className="code-comment">{'<!-- ❌ Schermlezer ziet platte tekst'}</span>{'\n'}
<span className="code-comment">{'     ❌ Geen kopjeshiërarchie'}</span>{'\n'}
<span className="code-comment">{'     ❌ Kan niet navigeren per heading'}</span>{'\n'}
<span className="code-comment">{'     ❌ Geen landmarks (section/aside) -->'}</span>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
