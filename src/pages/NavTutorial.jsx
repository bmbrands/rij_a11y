import React, { useState } from 'react';
import './NavTutorial.css';

const steps = [
  {
    title: 'Stap 1: Div-soep navigatie',
    desc: 'Geen semantiek, geen toetsenbordtoegang — helaas heel gebruikelijk.',
  },
  {
    title: 'Stap 2: Semantische HTML',
    desc: 'Gebruik <nav>, <ul>, <li> en <a> voor echte navigatie.',
  },
  {
    title: 'Stap 3: ARIA-attributen',
    desc: 'Markeer de huidige pagina met aria-current en geef de nav een label.',
  },
  {
    title: 'Stap 4: Skip-link',
    desc: 'Laat toetsenbordgebruikers de navigatie overslaan en direct naar de inhoud gaan.',
  },
  {
    title: 'Stap 5: Mobiel menu',
    desc: 'Een hamburgermenu dat aria-expanded gebruikt om de status door te geven.',
  },
  {
    title: 'Stap 6: Toetsenbord & focusbeheer',
    desc: 'Escape sluit het menu, focus wordt correct beheerd.',
  },
];

const menuItems = ['Home', 'Producten', 'Over ons', 'Contact'];

/* ─── Shared browser chrome ─── */
function BrowserChrome({ children }) {
  return (
    <div className="nt-preview">
      <div className="nt-browser-bar">
        <span className="nt-dot red"></span>
        <span className="nt-dot yellow"></span>
        <span className="nt-dot green"></span>
        <span className="nt-browser-url">https://voorbeeld.nl</span>
      </div>
      <div className="nt-site">{children}</div>
    </div>
  );
}

function PageBody() {
  return (
    <div className="nt-page-body" id="nt-main">
      <h2>Welkom bij Voorbeeld.nl</h2>
      <p>
        Dit is de hoofdinhoud van de pagina. Een schermlezer-gebruiker of
        toetsenbordgebruiker wil hier snel naartoe kunnen springen.
      </p>
    </div>
  );
}

/* ─── STEP 1: Div soup ─── */
function Nav1() {
  return (
    <BrowserChrome>
      <div className="nt-step1">
        <div className="nt-navbar">
          <div className="nt-logo">🌐 Voorbeeld</div>
          <div className="nt-links">
            {menuItems.map((item) => (
              <span key={item} className="nt-link" onClick={() => {}}>{item}</span>
            ))}
          </div>
        </div>
        <PageBody />
      </div>
    </BrowserChrome>
  );
}

function Code1() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Geen nav, geen links, geen toetsenbord -->'}</span>{'\n\n'}
        <span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"navbar"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"logo"</span><span className="code-tag">{'>'}</span>Voorbeeld<span className="code-tag">{'</div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"links"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<span'}</span> <span className="code-attr">onclick</span>=<span className="code-value">"..."</span><span className="code-tag">{'>'}</span>Home<span className="code-tag">{'</span>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<span'}</span> <span className="code-attr">onclick</span>=<span className="code-value">"..."</span><span className="code-tag">{'>'}</span>Producten<span className="code-tag">{'</span>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<span'}</span> <span className="code-attr">onclick</span>=<span className="code-value">"..."</span><span className="code-tag">{'>'}</span>Over ons<span className="code-tag">{'</span>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<span'}</span> <span className="code-attr">onclick</span>=<span className="code-value">"..."</span><span className="code-tag">{'>'}</span>Contact<span className="code-tag">{'</span>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'</div>'}</span>{'\n'}
        <span className="code-tag">{'</div>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- ❌ Spans zijn niet focusbaar met Tab'}</span>{'\n'}
        <span className="code-comment">{'     ❌ Schermlezer ziet geen navigatie'}</span>{'\n'}
        <span className="code-comment">{'     ❌ Geen link-semantiek -->'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 2: Semantic HTML ─── */
function Nav2() {
  return (
    <BrowserChrome>
      <div className="nt-step2">
        <nav className="nt-navbar">
          <div className="nt-logo">🌐 Voorbeeld</div>
          <ul className="nt-links">
            {menuItems.map((item) => (
              <li key={item}><a href="#" onClick={(e) => e.preventDefault()}>{item}</a></li>
            ))}
          </ul>
        </nav>
        <PageBody />
      </div>
    </BrowserChrome>
  );
}

function Code2() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Semantische navigatie -->'}</span>{'\n\n'}
        <span className="code-new"><span className="code-tag">{'<nav>'}</span></span>{'\n'}
        {'  '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"logo"</span><span className="code-tag">{'>'}</span>Voorbeeld<span className="code-tag">{'</div>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<ul>'}</span></span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/"</span><span className="code-tag">{'>'}</span>Home<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span></span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/producten"</span><span className="code-tag">{'>'}</span>Producten<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span></span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/over"</span><span className="code-tag">{'>'}</span>Over ons<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span></span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/contact"</span><span className="code-tag">{'>'}</span>Contact<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span></span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'</ul>'}</span></span>{'\n'}
        <span className="code-new"><span className="code-tag">{'</nav>'}</span></span>{'\n\n'}
        <span className="code-comment">{'<!-- ✓ <nav> vertelt screenreader: "navigatie"'}</span>{'\n'}
        <span className="code-comment">{'     ✓ <a> is focusbaar met Tab'}</span>{'\n'}
        <span className="code-comment">{'     ✓ <ul>/<li> geeft structuur -->'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 3: ARIA attributes ─── */
function Nav3() {
  return (
    <BrowserChrome>
      <div className="nt-step3">
        <nav className="nt-navbar" aria-label="Hoofdnavigatie">
          <div className="nt-logo">🌐 Voorbeeld</div>
          <ul className="nt-links">
            {menuItems.map((item, i) => (
              <li key={item}>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-current={i === 0 ? 'page' : undefined}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <PageBody />
      </div>
    </BrowserChrome>
  );
}

function Code3() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-tag">{'<nav'}</span> <span className="code-new"><span className="code-attr">aria-label</span>=<span className="code-value">"Hoofdnavigatie"</span></span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<ul>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<li>'}</span>{'\n'}
        {'      '}<span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/"</span>{'\n'}
        {'         '}<span className="code-new"><span className="code-attr">aria-current</span>=<span className="code-value">"page"</span></span><span className="code-tag">{'>'}</span>{'\n'}
        {'        '}Home{'\n'}
        {'      '}<span className="code-tag">{'</a>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'</li>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/producten"</span><span className="code-tag">{'>'}</span>Producten<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/over"</span><span className="code-tag">{'>'}</span>Over ons<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/contact"</span><span className="code-tag">{'>'}</span>Contact<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'</ul>'}</span>{'\n'}
        <span className="code-tag">{'</nav>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- aria-label onderscheidt deze nav'}</span>{'\n'}
        <span className="code-comment">{'     van andere nav-elementen op de pagina.'}</span>{'\n'}
        <span className="code-comment">{'     aria-current="page" vertelt de'}</span>{'\n'}
        <span className="code-comment">{'     schermlezer welke pagina actief is. -->'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 4: Skip link ─── */
function Nav4() {
  return (
    <BrowserChrome>
      <div className="nt-step4" style={{ position: 'relative' }}>
        <a className="nt-skip-link" href="#nt-main-s4">
          Ga naar hoofdinhoud
        </a>
        <nav className="nt-navbar" aria-label="Hoofdnavigatie">
          <div className="nt-logo">🌐 Voorbeeld</div>
          <ul className="nt-links">
            {menuItems.map((item, i) => (
              <li key={item}>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-current={i === 0 ? 'page' : undefined}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nt-page-body" id="nt-main-s4" tabIndex="-1">
          <h2>Welkom bij Voorbeeld.nl</h2>
          <p>
            <strong>Probeer het:</strong> klik ergens in het voorbeeld hierboven
            en druk op <kbd>Tab</kbd>. De skip-link verschijnt bovenaan!
          </p>
        </div>
      </div>
    </BrowserChrome>
  );
}

function Code4() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Eerste element in de body -->'}</span>{'\n'}
        <span className="code-new"><span className="code-tag">{'<a'}</span> <span className="code-attr">class</span>=<span className="code-value">"skip-link"</span>{'\n'}
        {'   '}<span className="code-attr">href</span>=<span className="code-value">"#main"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}Ga naar hoofdinhoud{'\n'}
        <span className="code-tag">{'</a>'}</span></span>{'\n\n'}
        <span className="code-tag">{'<nav'}</span> <span className="code-attr">aria-label</span>=<span className="code-value">"Hoofdnavigatie"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}...{'\n'}
        <span className="code-tag">{'</nav>'}</span>{'\n\n'}
        <span className="code-new"><span className="code-tag">{'<main'}</span> <span className="code-attr">id</span>=<span className="code-value">"main"</span><span className="code-tag">{'>'}</span></span>{'\n'}
        {'  '}...{'\n'}
        <span className="code-new"><span className="code-tag">{'</main>'}</span></span>{'\n\n'}
        <span className="code-comment">{'<!-- CSS: verborgen tot focus -->'}</span>{'\n'}
        <span className="code-new"><span className="code-attr">{'.skip-link'}</span> {'{'}{'\n'}
        {'  '}<span className="code-attr">position</span>: <span className="code-value">absolute</span>;{'\n'}
        {'  '}<span className="code-attr">left</span>: <span className="code-value">-9999px</span>;{'\n'}
        {'}'}{'\n'}
        <span className="code-attr">{'.skip-link:focus'}</span> {'{'}{'\n'}
        {'  '}<span className="code-attr">left</span>: <span className="code-value">0</span>;{'\n'}
        {'}'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 5: Mobile hamburger ─── */
function Nav5() {
  const [open, setOpen] = useState(false);
  return (
    <BrowserChrome>
      <div className="nt-step5">
        <nav className="nt-navbar" aria-label="Hoofdnavigatie">
          <div className="nt-logo">🌐 Voorbeeld</div>
          <button
            className="nt-hamburger"
            aria-expanded={open}
            aria-controls="nt-menu-5"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>
          <ul className={`nt-links${open ? ' open' : ''}`} id="nt-menu-5">
            {menuItems.map((item, i) => (
              <li key={item}>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-current={i === 0 ? 'page' : undefined}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <PageBody />
      </div>
    </BrowserChrome>
  );
}

function Code5() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-tag">{'<nav'}</span> <span className="code-attr">aria-label</span>=<span className="code-value">"Hoofdnavigatie"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"logo"</span><span className="code-tag">{'>'}</span>Voorbeeld<span className="code-tag">{'</div>'}</span>{'\n\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<button'}</span>{'\n'}
        {'    '}<span className="code-attr">aria-expanded</span>=<span className="code-value">"false"</span>{'\n'}
        {'    '}<span className="code-attr">aria-controls</span>=<span className="code-value">"menu"</span>{'\n'}
        {'    '}<span className="code-attr">aria-label</span>=<span className="code-value">"Menu"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'    '}☰{'\n'}
        {'  '}<span className="code-tag">{'</button>'}</span></span>{'\n\n'}
        {'  '}<span className="code-tag">{'<ul'}</span> <span className="code-new"><span className="code-attr">id</span>=<span className="code-value">"menu"</span></span><span className="code-tag">{'>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/"</span><span className="code-tag">{'>'}</span>Home<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span>{'\n'}
        {'    '}...{'\n'}
        {'  '}<span className="code-tag">{'</ul>'}</span>{'\n'}
        <span className="code-tag">{'</nav>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- aria-expanded vertelt de schermlezer'}</span>{'\n'}
        <span className="code-comment">{'     of het menu open of dicht is.'}</span>{'\n'}
        <span className="code-comment">{'     aria-controls koppelt de button'}</span>{'\n'}
        <span className="code-comment">{'     aan het menu-element. -->'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 6: Keyboard & focus management ─── */
function Nav6() {
  const [open, setOpen] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      e.currentTarget.querySelector('.nt-hamburger')?.focus();
    }
  };

  return (
    <BrowserChrome>
      <div className="nt-step6">
        <a className="nt-skip-link" href="#nt-main-s6">
          Ga naar hoofdinhoud
        </a>
        <nav
          className="nt-navbar"
          aria-label="Hoofdnavigatie"
          onKeyDown={handleKeyDown}
        >
          <div className="nt-logo">🌐 Voorbeeld</div>
          <ul className="nt-links">
            {menuItems.map((item, i) => (
              <li key={item}>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-current={i === 0 ? 'page' : undefined}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nt-page-body" id="nt-main-s6" tabIndex="-1">
          <h2>Welkom bij Voorbeeld.nl</h2>
          <p>
            Alle stappen samen: semantische HTML, ARIA, skip-link, focusbeheer
            en toetsenbordondersteuning. <kbd>Tab</kbd> door de navigatie en zie
            hoe elk element duidelijk focusbaar is.
          </p>
          <div className="nt-focus-trap-demo">
            💡 Tip: druk op <kbd>Tab</kbd> om de focusring op elke link te zien.
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function Code6() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Alles samen -->'}</span>{'\n\n'}
        <span className="code-tag">{'<a'}</span> <span className="code-attr">class</span>=<span className="code-value">"skip-link"</span> <span className="code-attr">href</span>=<span className="code-value">"#main"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}Ga naar hoofdinhoud{'\n'}
        <span className="code-tag">{'</a>'}</span>{'\n\n'}
        <span className="code-tag">{'<nav'}</span> <span className="code-attr">aria-label</span>=<span className="code-value">"Hoofdnavigatie"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<ul>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<li>'}</span><span className="code-tag">{'<a'}</span> <span className="code-attr">href</span>=<span className="code-value">"/"</span> <span className="code-attr">aria-current</span>=<span className="code-value">"page"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'      '}Home<span className="code-tag">{'</a>'}</span><span className="code-tag">{'</li>'}</span>{'\n'}
        {'    '}...{'\n'}
        {'  '}<span className="code-tag">{'</ul>'}</span>{'\n'}
        <span className="code-tag">{'</nav>'}</span>{'\n\n'}
        <span className="code-tag">{'<main'}</span> <span className="code-attr">id</span>=<span className="code-value">"main"</span><span className="code-tag">{'>'}</span>...<span className="code-tag">{'</main>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- JavaScript: Escape sluit menu -->'}</span>{'\n'}
        <span className="code-new"><span className="code-tag">{'<script>'}</span>{'\n'}
        {'  '}nav.<span className="code-attr">addEventListener</span>(<span className="code-value">'keydown'</span>,{'\n'}
        {'    '}(e) ={'> {'}{'\n'}
        {'      '}<span className="code-attr">if</span> (e.key === <span className="code-value">'Escape'</span>) {'{'}{'\n'}
        {'        '}closeMenu();{'\n'}
        {'        '}menuButton.<span className="code-attr">focus</span>();{'\n'}
        {'      '}{'}'}{'\n'}
        {'  }'});{'\n'}
        <span className="code-tag">{'</script>'}</span></span>{'\n\n'}
        <span className="code-comment">{'<!-- ✓ Focus keert terug naar de button'}</span>{'\n'}
        <span className="code-comment">{'     ✓ Escape sluit het menu'}</span>{'\n'}
        <span className="code-comment">{'     ✓ Skip-link aanwezig -->'}</span>
      </pre>
    </div>
  );
}

const navComponents = [Nav1, Nav2, Nav3, Nav4, Nav5, Nav6];
const codeComponents = [Code1, Code2, Code3, Code4, Code5, Code6];

export default function NavTutorial() {
  const [current, setCurrent] = useState(0);
  const step = steps[current];
  const NavView = navComponents[current];
  const CodeView = codeComponents[current];

  return (
    <div className="nav-tutorial form-tutorial">
      <div className="ft-slide">
        <div className="ft-header">
          <div className="ft-counter">
            Stap {current + 1} van {steps.length}
          </div>
          <h2>{step.title}</h2>
          <p>{step.desc}</p>
        </div>

        <div className="ft-columns">
          <div className="ft-col">
            <h2 className="ft-col-label">Voorbeeld</h2>
            <NavView />
          </div>
          <div className="ft-col">
            <h2 className="ft-col-label">HTML-code</h2>
            <CodeView />
          </div>
        </div>
      </div>

      <div className="ft-steps-bar" role="group" aria-label="Stappen">
        {steps.map((s, i) => (
          <button
            key={i}
            type="button"
            className={`ft-step-btn ${i === current ? 'active' : ''} ${i < current ? 'done' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Stap ${i + 1}`}
            aria-current={i === current ? 'step' : undefined}
          >
            {i < current ? '✓' : i + 1}
          </button>
        ))}
      </div>

      <nav className="ft-nav" aria-label="Stapnavigatie">
        <button
          type="button"
          onClick={() => setCurrent((c) => c - 1)}
          disabled={current === 0}
        >
          ← Vorige
        </button>
        <button
          type="button"
          onClick={() => setCurrent((c) => c + 1)}
          disabled={current === steps.length - 1}
        >
          Volgende →
        </button>
      </nav>
    </div>
  );
}
