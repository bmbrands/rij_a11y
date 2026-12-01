import React from 'react';
import './Links.css';

const goedeSites = [
  {
    naam: 'Digitoegankelijk.nl',
    url: 'https://www.digitoegankelijk.nl',
    rank: '93.038',
    fouten: 3,
    dichtheid: '0,70%',
    badge: 'Top 10%',
    badgeClass: 'badge-top10',
    problemen: 'Laag contrast, ontbrekende alt-tekst',
    opmerking: 'De overheidssite over digitale toegankelijkheid. Practice what you preach — en dat doen ze goed!',
  },
  {
    naam: 'Rijksoverheid.nl',
    url: 'https://www.rijksoverheid.nl',
    rank: '71.471',
    fouten: 2,
    dichtheid: '0,65%',
    badge: 'Top 10%',
    badgeClass: 'badge-top10',
    problemen: 'Laag contrast tekst',
    opmerking: 'De overheid geeft het goede voorbeeld — wettelijk ook verplicht via de Wet digitale overheid.',
  },
  {
    naam: 'Marktplaats.nl',
    url: 'https://www.marktplaats.nl',
    rank: '90.897',
    fouten: 2,
    dichtheid: '0,08%',
    badge: 'Top 10%',
    badgeClass: 'badge-top10',
    problemen: 'Lege knop',
    opmerking: 'Verrassend goed voor zo\'n grote commerciële site met veel interactie.',
  },
  {
    naam: 'BBC.co.uk',
    url: 'https://www.bbc.co.uk',
    rank: '93.750',
    fouten: 3,
    dichtheid: '0,12%',
    badge: 'Top 10%',
    badgeClass: 'badge-top10',
    problemen: 'Ontbrekende alt-tekst, lege knop',
    opmerking: 'Internationaal bekend als voorbeeld van toegankelijk webdesign.',
  },
];

const slechteSites = [
  {
    naam: 'Coolblue.nl',
    url: 'https://www.coolblue.nl',
    rank: '858.544',
    fouten: 156,
    dichtheid: '4,44%',
    badge: 'Onder 25%',
    badgeClass: 'badge-bottom',
    problemen: 'Laag contrast, lege links, ontbrekende labels',
    opmerking: '"Alles voor een glimlach" — behalve voor gebruikers van hulptechnologie. 156 fouten!',
  },
  {
    naam: 'Buienradar.nl',
    url: 'https://www.buienradar.nl',
    rank: '641.952',
    fouten: 58,
    dichtheid: '2,19%',
    badge: 'Onder 50%',
    badgeClass: 'badge-bottom',
    problemen: 'Laag contrast, ontbrekende alt-tekst, lege links, ontbrekende labels',
    opmerking: 'Populaire site, maar met 58 fouten moeilijk bruikbaar voor schermlezers.',
  },
  {
    naam: 'Funda.nl',
    url: 'https://www.funda.nl',
    rank: '344.946',
    fouten: 15,
    dichtheid: '2,38%',
    badge: 'Onder 50%',
    badgeClass: 'badge-bottom',
    problemen: 'Laag contrast (22×!), ontbrekend formulierlabel',
    opmerking: 'De grootste huizensite van Nederland. WAVE AIM-score: 4,3/10. Bijna alle tekst heeft te weinig contrast.',
  },
];

function SiteCard({ site, type }) {
  return (
    <article className={`site-card site-card--${type}`}>
      <div className="site-card__header">
        <h3>
          <a href={site.url} target="_blank" rel="noopener noreferrer">
            {site.naam}
          </a>
        </h3>
        <span className={`site-badge ${site.badgeClass}`}>{site.badge}</span>
      </div>
      <dl className="site-card__stats">
        <div className="stat">
          <dt>Rang</dt>
          <dd>#{site.rank} / 1.000.000</dd>
        </div>
        <div className="stat">
          <dt>Fouten</dt>
          <dd className={site.fouten === 0 ? 'stat-perfect' : ''}>{site.fouten}</dd>
        </div>
        <div className="stat">
          <dt>Foutdichtheid</dt>
          <dd>{site.dichtheid}</dd>
        </div>
      </dl>
      <p className="site-card__issues">
        <strong>Problemen:</strong> {site.problemen}
      </p>
      <p className="site-card__note">{site.opmerking}</p>
      <a
        href={`https://wave.webaim.org/report?url=${site.url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="site-card__wave-link"
      >
        🔍 Bekijk WAVE-analyse
      </a>
    </article>
  );
}

export default function Links() {
  return (
    <div className="page links-page">
      <h1>🏆 Hall of Fame &amp; Shame</h1>
      <p className="intro">
        Hoe toegankelijk zijn bekende Nederlandse (en internationale) websites eigenlijk?
        We hebben ze opgezocht in de{' '}
        <a href="https://webaim.org/projects/million/" target="_blank" rel="noopener noreferrer">
          WebAIM Million 2026
        </a>
        , een jaarlijks onderzoek dat de homepagina's van de top 1.000.000 websites
        automatisch test op toegankelijkheidsfouten.
      </p>
      <p className="intro intro--disclaimer">
        <strong>Let op:</strong> deze ranking meet alleen <em>automatisch detecteerbare</em>{' '}
        WCAG-fouten op de homepagina. Handmatige tests onthullen vaak nog meer problemen.
        Een lage score betekent dus niet dat de rest van de site goed is.
      </p>

      <section className="links-section links-section--good" aria-labelledby="heading-good">
        <h2 id="heading-good">✅ Goede voorbeelden</h2>
        <div className="site-grid">
          {goedeSites.map((site) => (
            <SiteCard key={site.naam} site={site} type="good" />
          ))}
        </div>
      </section>

      <section className="links-section links-section--bad" aria-labelledby="heading-bad">
        <h2 id="heading-bad">❌ Slechte voorbeelden</h2>
        <div className="site-grid">
          {slechteSites.map((site) => (
            <SiteCard key={site.naam} site={site} type="bad" />
          ))}
        </div>
      </section>

      <section className="links-section links-section--try" aria-labelledby="heading-try">
        <h2 id="heading-try">🔎 Zelf proberen</h2>
        <p>
          Wil je zelf een website testen? Gebruik deze gratis tools:
        </p>
        <ul className="tool-list">
          <li>
            <a href="https://webaim.org/projects/million/lookup" target="_blank" rel="noopener noreferrer">
              <strong>WebAIM Million Lookup</strong>
            </a>{' '}
            — Zoek hoe een site scoort in het jaarlijkse onderzoek
          </li>
          <li>
            <a href="https://wave.webaim.org/" target="_blank" rel="noopener noreferrer">
              <strong>WAVE</strong>
            </a>{' '}
            — Analyseer elke pagina direct op toegankelijkheidsfouten
          </li>
          <li>
            <a href="https://www.deque.com/axe/browser-extensions/" target="_blank" rel="noopener noreferrer">
              <strong>axe DevTools</strong>
            </a>{' '}
            — Browser-extensie voor uitgebreide WCAG-tests
          </li>
          <li>
            <a href="https://developer.chrome.com/docs/lighthouse" target="_blank" rel="noopener noreferrer">
              <strong>Lighthouse</strong>
            </a>{' '}
            — Ingebouwd in Chrome DevTools (F12 → Lighthouse tab)
          </li>
        </ul>
      </section>
    </div>
  );
}
