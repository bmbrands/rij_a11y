import React, { useState } from 'react';
import './Quiz.css';

const slides = [
  {
    title: 'Vraag 1: Leesbaarheid',
    subtitle: 'Welke kant is beter leesbaar en toegankelijker?',
  },
  {
    title: 'Vraag 2: Formuliervalidatie',
    subtitle: 'Welk formulier geeft betere feedback aan de gebruiker?',
  },
  {
    title: 'Vraag 3: Afbeeldingen',
    subtitle: 'Welke afbeelding is beter toegankelijk voor schermlezers?',
  },
  {
    title: 'Vraag 4: Interactie & focusindicatie',
    subtitle: 'Welke interface is beter te bedienen met het toetsenbord?',
  },
];

function Slide1() {
  return (
    <div className="quiz-columns">
      <div className="quiz-column">
        <span className="quiz-column-label">A</span>
        <div className="q1-good">
          <h3>Goede typografie maakt het verschil</h3>
          <p>
            Webtoegankelijkheid zorgt ervoor dat iedereen het web kan gebruiken, ongeacht
            beperkingen. Goede typografie speelt hierbij een belangrijke rol.
          </p>
          <p>
            Door leesbare lettertypen te kiezen, voldoende contrast te bieden en een comfortabele
            regelafstand aan te houden, maak je tekst toegankelijk voor een zo breed mogelijk publiek.
          </p>
        </div>
      </div>
      <div className="quiz-column">
        <span className="quiz-column-label">B</span>
        <div className="q1-bad">
          <div className="q1-bad-title">Goede typografie maakt het verschil</div>
          <p>
            Webtoegankelijkheid zorgt ervoor dat iedereen het web kan gebruiken, ongeacht
            beperkingen. Goede typografie speelt hierbij een belangrijke rol.
          </p>
          <p>
            Door leesbare lettertypen te kiezen, voldoende contrast te bieden en een comfortabele
            regelafstand aan te houden, maak je tekst toegankelijk voor een zo breed mogelijk publiek.
          </p>
        </div>
      </div>
    </div>
  );
}

function Slide2() {
  return (
    <div className="quiz-columns">
      <div className="quiz-column">
        <span className="quiz-column-label">A</span>
        <div className="q2-form q2-good">
          <div className="form-group success-field">
            <label htmlFor="q2a-name">
              Naam <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input id="q2a-name" type="text" defaultValue="Jan de Vries" readOnly />
            <div className="success-msg">✓ Ingevuld</div>
          </div>
          <div className="form-group error-field">
            <label htmlFor="q2a-email">
              E-mailadres <span className="required-star" aria-hidden="true">*</span>
            </label>
            <input
              id="q2a-email"
              type="email"
              defaultValue="jan@"
              aria-invalid="true"
              aria-describedby="q2a-email-err"
              readOnly
            />
            <div className="error-msg" id="q2a-email-err" role="alert">
              ✕ Voer een geldig e-mailadres in
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="q2a-tel">Telefoonnummer</label>
            <input id="q2a-tel" type="tel" placeholder="Optioneel" readOnly />
            <div className="field-hint">Niet verplicht</div>
          </div>
          <button type="button" className="q2-submit">Versturen</button>
        </div>
      </div>
      <div className="quiz-column">
        <span className="quiz-column-label">B</span>
        <div className="q2-form q2-bad">
          <div className="form-group">
            <label>Naam *</label>
            <input type="text" defaultValue="Jan de Vries" readOnly />
          </div>
          <div className="form-group error-field">
            <label>E-mailadres *</label>
            <input type="text" defaultValue="jan@" readOnly />
          </div>
          <div className="form-group">
            <label>Telefoonnummer</label>
            <input type="text" readOnly />
          </div>
          <button type="button" className="q2-submit">versturen</button>
        </div>
      </div>
    </div>
  );
}

function Slide3() {
  return (
    <div className="quiz-columns">
      <div className="quiz-column">
        <span className="quiz-column-label">A</span>
        <div>
          <figure className="q3-figure">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop"
              alt="Een ontwikkelaar werkt op een laptop in een moderne werkruimte met natuurlijk licht"
              loading="lazy"
            />
            <figcaption>Een ontwikkelaar aan het werk in een co-werkruimte.</figcaption>
          </figure>
          <div className="q3-code-preview">
{'<img\n  alt="'}
            <span className="attr-good">Een ontwikkelaar werkt op een laptop in een moderne werkruimte</span>
            {'")\n/>'}
{'\n<figcaption>'}Een ontwikkelaar aan het werk...{'</figcaption>'}
          </div>
        </div>
      </div>
      <div className="quiz-column">
        <span className="quiz-column-label">B</span>
        <div>
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=300&fit=crop"
            alt=""
            className="q3-img-bare"
            loading="lazy"
          />
          <div style={{ fontSize: '0.8rem', color: '#999', marginTop: '0.4rem' }}>Foto</div>
          <div className="q3-code-preview">
{'<img\n  alt="'}
            <span className="attr-bad">IMG_3847.jpg</span>
            {'"\n/>'}
{'\n<div>'}Foto{'</div>'}
          </div>
        </div>
      </div>
    </div>
  );
}

function Slide4() {
  return (
    <div className="quiz-columns">
      <div className="quiz-column">
        <span className="quiz-column-label">A</span>
        <div className="q4-good">
          <div className="q4-card">
            <h4>Navigatielinks</h4>
            <p>
              Lees meer over{' '}
              <a href="#!" className="q4-link" onClick={(e) => e.preventDefault()}>
                onze toegankelijkheidsrichtlijnen
              </a>{' '}
              en bekijk de{' '}
              <a href="#!" className="q4-link" onClick={(e) => e.preventDefault()}>
                veelgestelde vragen
              </a>.
            </p>
          </div>
          <div className="q4-card">
            <h4>Knop met focusindicatie</h4>
            <button type="button" className="q4-btn focus-ring-demo">
              Actie uitvoeren
            </button>
            <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>
              ↑ Zichtbare focusring bij toetsenbordnavigatie
            </div>
          </div>
          <div className="q4-card">
            <h4>Statusmelding</h4>
            <div className="q4-status-row">
              <span className="q4-status">
                <span className="q4-dot" style={{ background: '#2ecc71' }}></span>
                ✓ Actief
              </span>
              <span className="q4-status">
                <span className="q4-dot" style={{ background: '#e74c3c' }}></span>
                ✕ Fout
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="quiz-column">
        <span className="quiz-column-label">B</span>
        <div className="q4-bad">
          <div className="q4-card">
            <h4>Navigatielinks</h4>
            <p>
              Lees meer over{' '}
              <span className="q4-link-bad" style={{ cursor: 'pointer' }}>
                onze toegankelijkheidsrichtlijnen
              </span>{' '}
              en bekijk de{' '}
              <span className="q4-link-bad" style={{ cursor: 'pointer' }}>
                veelgestelde vragen
              </span>.
            </p>
          </div>
          <div className="q4-card">
            <h4>Knop zonder focusindicatie</h4>
            <div
              className="q4-fake-btn"
              style={{ outline: 'none' }}
              tabIndex={-1}
            >
              Actie uitvoeren
            </div>
            <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>
              ↑ Geen focusring, niet bereikbaar met Tab
            </div>
          </div>
          <div className="q4-card">
            <h4>Statusmelding</h4>
            <div className="q4-status-row">
              <span className="q4-status">
                <span className="q4-dot" style={{ background: '#2ecc71' }}></span>
                Actief
              </span>
              <span className="q4-status">
                <span className="q4-dot" style={{ background: '#e74c3c' }}></span>
                Fout
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const slideComponents = [Slide1, Slide2, Slide3, Slide4];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];
  const SlideContent = slideComponents[current];

  return (
    <div className="quiz-page">
      <div className="quiz-slide">
        <div className="quiz-header">
          <div className="slide-counter">
            {current + 1} / {slides.length}
          </div>
          <h2>{slide.title}</h2>
          <p>{slide.subtitle}</p>
        </div>

        <SlideContent />
      </div>

      <nav className="quiz-nav" aria-label="Quiznavigatie">
        <button
          type="button"
          onClick={() => setCurrent((c) => c - 1)}
          disabled={current === 0}
        >
          ← Vorige
        </button>
        <div className="slide-dots">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`slide-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Ga naar vraag ${i + 1}`}
              aria-current={i === current ? 'step' : undefined}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setCurrent((c) => c + 1)}
          disabled={current === slides.length - 1}
        >
          Volgende →
        </button>
      </nav>
    </div>
  );
}
