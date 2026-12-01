import React, { useState } from 'react';
import './ColorBlindness.css';

const colorModes = [
  {
    id: 'normal',
    label: 'Normaal zicht',
    description: 'Typisch trichromatisch zicht',
    filter: 'none',
  },
  {
    id: 'protanopia',
    label: 'Protanopie',
    description: 'Geen rode kegeltjes — rood lijkt donker, moeilijk rood/groen te onderscheiden',
    filter: 'url(#protanopia)',
  },
  {
    id: 'deuteranopia',
    label: 'Deuteranopie',
    description: 'Geen groene kegeltjes — meest voorkomend, rood/groen verwarring',
    filter: 'url(#deuteranopia)',
  },
  {
    id: 'tritanopia',
    label: 'Tritanopie',
    description: 'Geen blauwe kegeltjes — blauw/geel verwarring',
    filter: 'url(#tritanopia)',
  },
  {
    id: 'achromatopsia',
    label: 'Achromatopsie',
    description: 'Volledige kleurenblindheid — ziet alleen grijstinten',
    filter: 'url(#achromatopsia)',
  },
  {
    id: 'protanomaly',
    label: 'Protanomalie',
    description: 'Verminderde roodgevoeligheid — verzwakte roodwaarneming',
    filter: 'url(#protanomaly)',
  },
  {
    id: 'deuteranomaly',
    label: 'Deuteranomalie',
    description: 'Verminderde groengevoeligheid — meest voorkomende vorm van kleurenblindheid',
    filter: 'url(#deuteranomaly)',
  },
  {
    id: 'tritanomaly',
    label: 'Tritanomalie',
    description: 'Verminderde blauwgevoeligheid — zeldzaam, blauw/geel zwakte',
    filter: 'url(#tritanomaly)',
  },
];

export default function ColorBlindness() {
  const [activeMode, setActiveMode] = useState('normal');
  const currentMode = colorModes.find((m) => m.id === activeMode);

  return (
    <div className="page color-blindness">
      <h1>Kleurenblindheid simulatie</h1>
      <p>
        Klik op de knoppen hieronder om te simuleren hoe mensen met verschillende soorten
        kleurenzienstoornissen de inhoud op deze pagina zien. Ongeveer 8% van de mannen en 0,5%
        van de vrouwen heeft een vorm van kleurenblindheid.
      </p>

      {/* SVG Filters for color blindness simulation */}
      <svg className="cb-filters" aria-hidden="true">
        <defs>
          <filter id="protanopia">
            <feColorMatrix type="matrix" values="
              0.567, 0.433, 0,     0, 0
              0.558, 0.442, 0,     0, 0
              0,     0.242, 0.758, 0, 0
              0,     0,     0,     1, 0
            " />
          </filter>
          <filter id="deuteranopia">
            <feColorMatrix type="matrix" values="
              0.625, 0.375, 0,   0, 0
              0.7,   0.3,   0,   0, 0
              0,     0.3,   0.7, 0, 0
              0,     0,     0,   1, 0
            " />
          </filter>
          <filter id="tritanopia">
            <feColorMatrix type="matrix" values="
              0.95, 0.05,  0,     0, 0
              0,    0.433, 0.567, 0, 0
              0,    0.475, 0.525, 0, 0
              0,    0,     0,     1, 0
            " />
          </filter>
          <filter id="achromatopsia">
            <feColorMatrix type="matrix" values="
              0.299, 0.587, 0.114, 0, 0
              0.299, 0.587, 0.114, 0, 0
              0.299, 0.587, 0.114, 0, 0
              0,     0,     0,     1, 0
            " />
          </filter>
          <filter id="protanomaly">
            <feColorMatrix type="matrix" values="
              0.817, 0.183, 0,     0, 0
              0.333, 0.667, 0,     0, 0
              0,     0.125, 0.875, 0, 0
              0,     0,     0,     1, 0
            " />
          </filter>
          <filter id="deuteranomaly">
            <feColorMatrix type="matrix" values="
              0.8,   0.2,   0,     0, 0
              0.258, 0.742, 0,     0, 0
              0,     0.142, 0.858, 0, 0
              0,     0,     0,     1, 0
            " />
          </filter>
          <filter id="tritanomaly">
            <feColorMatrix type="matrix" values="
              0.967, 0.033, 0,     0, 0
              0,     0.733, 0.267, 0, 0
              0,     0.183, 0.817, 0, 0
              0,     0,     0,     1, 0
            " />
          </filter>
        </defs>
      </svg>

      <section aria-labelledby="mode-heading">
        <h2 id="mode-heading">Selecteer type zicht</h2>
        <div className="cb-buttons" role="radiogroup" aria-label="Kleurzichtsimulatiemodus">
          {colorModes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              role="radio"
              aria-checked={activeMode === mode.id}
              className={`cb-btn ${activeMode === mode.id ? 'active' : ''}`}
              onClick={() => setActiveMode(mode.id)}
            >
              <span className="cb-btn-label">{mode.label}</span>
              <span className="cb-btn-desc">{mode.description}</span>
            </button>
          ))}
        </div>
        <div className="cb-current-mode" aria-live="polite">
          Huidige weergave: <strong>{currentMode.label}</strong> — {currentMode.description}
        </div>
      </section>

      <div className="cb-simulated" style={{ filter: currentMode.filter }}>
        <section aria-labelledby="color-only-heading">
          <h2 id="color-only-heading">Probleem: alleen kleur als informatie</h2>
          <p>Deze statusindicatoren vertrouwen uitsluitend op kleur om betekenis over te brengen:</p>

          <div className="status-grid">
            <div className="status-item">
              <div className="status-dot" style={{ background: '#e74c3c' }}></div>
              <span>Serverstatus</span>
            </div>
            <div className="status-item">
              <div className="status-dot" style={{ background: '#2ecc71' }}></div>
              <span>Database</span>
            </div>
            <div className="status-item">
              <div className="status-dot" style={{ background: '#f39c12' }}></div>
              <span>Cache</span>
            </div>
            <div className="status-item">
              <div className="status-dot" style={{ background: '#2ecc71' }}></div>
              <span>API</span>
            </div>
          </div>

          <h3>Beter: kleur + pictogram + tekst</h3>
          <div className="status-grid">
            <div className="status-item">
              <div className="status-dot" style={{ background: '#e74c3c' }}>✕</div>
              <span>Serverstatus — <strong style={{ color: '#e74c3c' }}>Offline</strong></span>
            </div>
            <div className="status-item">
              <div className="status-dot" style={{ background: '#2ecc71' }}>✓</div>
              <span>Database — <strong style={{ color: '#2ecc71' }}>Online</strong></span>
            </div>
            <div className="status-item">
              <div className="status-dot" style={{ background: '#f39c12' }}>!</div>
              <span>Cache — <strong style={{ color: '#f39c12' }}>Waarschuwing</strong></span>
            </div>
            <div className="status-item">
              <div className="status-dot" style={{ background: '#2ecc71' }}>✓</div>
              <span>API — <strong style={{ color: '#2ecc71' }}>Online</strong></span>
            </div>
          </div>
        </section>

        <section aria-labelledby="chart-heading">
          <h2 id="chart-heading">Datavisualisatie</h2>
          <p>Merk op hoe de gekleurde balken moeilijk te onderscheiden worden bij bepaalde simulaties:</p>

          <div className="cb-chart">
            <div className="cb-chart-bar" style={{ background: '#e74c3c', height: '120px' }}>
              <span className="bar-label">Rood<br />45%</span>
            </div>
            <div className="cb-chart-bar" style={{ background: '#2ecc71', height: '180px' }}>
              <span className="bar-label">Groen<br />68%</span>
            </div>
            <div className="cb-chart-bar" style={{ background: '#3498db', height: '140px' }}>
              <span className="bar-label">Blauw<br />52%</span>
            </div>
            <div className="cb-chart-bar" style={{ background: '#f39c12', height: '100px' }}>
              <span className="bar-label">Oranje<br />38%</span>
            </div>
            <div className="cb-chart-bar" style={{ background: '#9b59b6', height: '160px' }}>
              <span className="bar-label">Paars<br />60%</span>
            </div>
            <div className="cb-chart-bar" style={{ background: '#1abc9c', height: '90px' }}>
              <span className="bar-label">Groenblauw<br />34%</span>
            </div>
          </div>

          <h3>Beter: gebruik patronen + labels</h3>
          <div className="cb-chart">
            <div className="cb-chart-bar patterned" style={{ background: '#e74c3c', height: '120px' }}>
              <div className="pattern-overlay diagonal"></div>
              <span className="bar-label">Rood<br />45%</span>
            </div>
            <div className="cb-chart-bar patterned" style={{ background: '#2ecc71', height: '180px' }}>
              <div className="pattern-overlay dots"></div>
              <span className="bar-label">Groen<br />68%</span>
            </div>
            <div className="cb-chart-bar patterned" style={{ background: '#3498db', height: '140px' }}>
              <div className="pattern-overlay horizontal"></div>
              <span className="bar-label">Blauw<br />52%</span>
            </div>
            <div className="cb-chart-bar patterned" style={{ background: '#f39c12', height: '100px' }}>
              <div className="pattern-overlay cross"></div>
              <span className="bar-label">Oranje<br />38%</span>
            </div>
            <div className="cb-chart-bar patterned" style={{ background: '#9b59b6', height: '160px' }}>
              <div className="pattern-overlay vertical"></div>
              <span className="bar-label">Paars<br />60%</span>
            </div>
            <div className="cb-chart-bar patterned" style={{ background: '#1abc9c', height: '90px' }}>
              <div className="pattern-overlay zigzag"></div>
              <span className="bar-label">Groenblauw<br />34%</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="form-heading">
          <h2 id="form-heading">Formuliervalidatie</h2>
          <div className="cb-form-examples">
            <div>
              <h3>Slecht: alleen kleur bij fouten</h3>
              <div className="form-group">
                <label>Gebruikersnaam</label>
                <input
                  type="text"
                  defaultValue="john"
                  style={{ borderColor: '#2ecc71', borderWidth: '2px' }}
                  readOnly
                />
              </div>
              <div className="form-group">
                <label>E-mail</label>
                <input
                  type="text"
                  defaultValue="geen-email"
                  style={{ borderColor: '#e74c3c', borderWidth: '2px' }}
                  readOnly
                />
              </div>
            </div>
            <div>
              <h3>Goed: kleur + pictogram + bericht</h3>
              <div className="form-group">
                <label>Gebruikersnaam</label>
                <div className="input-with-icon">
                  <input
                    type="text"
                    defaultValue="john"
                    style={{ borderColor: '#2ecc71', borderWidth: '2px' }}
                    aria-describedby="user-ok"
                    readOnly
                  />
                  <span className="input-icon success">✓</span>
                </div>
                <span id="user-ok" className="field-message success">Gebruikersnaam is beschikbaar</span>
              </div>
              <div className="form-group">
                <label>E-mail</label>
                <div className="input-with-icon">
                  <input
                    type="text"
                  defaultValue="geen-email"
                  style={{ borderColor: '#e74c3c', borderWidth: '2px' }}
                  aria-invalid="true"
                  aria-describedby="email-err"
                  readOnly
                />
                  <span className="input-icon error">✕</span>
                </div>
                <span id="email-err" className="field-message error" role="alert">
                  Voer een geldig e-mailadres in
                </span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="link-heading">
          <h2 id="link-heading">Links in tekst</h2>
          <div className="cb-link-examples">
            <div>
              <h3>Slecht: alleen kleur voor links</h3>
              <p className="color-only-link">
                Lees meer over webtoegankelijkheid door de <span style={{ color: '#3498db' }}>W3C-toegankelijkheidsrichtlijnen</span> te bezoeken en de <span style={{ color: '#3498db' }}>WCAG-documentatie</span> te lezen.
              </p>
            </div>
            <div>
              <h3>Goed: onderstreepte links</h3>
              <p>
                Lees meer over webtoegankelijkheid door de{' '}
                <a href="https://www.w3.org/WAI/" style={{ color: '#3498db', textDecoration: 'underline' }}>
                  W3C-toegankelijkheidsrichtlijnen
                </a>{' '}
                te bezoeken en de{' '}
                <a href="https://www.w3.org/WAI/WCAG21/quickref/" style={{ color: '#3498db', textDecoration: 'underline' }}>
                  WCAG-documentatie
                </a>{' '}
                te lezen.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="explanation-box">
        <h2>Belangrijkste lessen</h2>
        <ul>
          <li>Gebruik kleur nooit als de <strong>enige</strong> manier om informatie over te brengen</li>
          <li>Voeg pictogrammen, patronen, labels of tekst toe naast kleur</li>
          <li>Onderstreep links — vertrouw niet alleen op kleur om ze te identificeren</li>
          <li>Gebruik patronen in grafieken en datavisualisaties</li>
          <li>Voeg tekstlabels toe bij formulier-fout-/succes-statussen</li>
          <li>Test met kleurenblindheid-simulatoren tijdens het ontwikkelen</li>
          <li>Ongeveer 1 op de 12 mannen en 1 op de 200 vrouwen heeft een kleurenzienstoornis</li>
          <li>Deuteranomalie (verminderd groen) is verreweg het meest voorkomende type</li>
        </ul>
      </div>
    </div>
  );
}
