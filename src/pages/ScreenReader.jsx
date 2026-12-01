import React, { useState } from 'react';
import './ScreenReader.css';
import cows from '../images/Cows.jpg';
import dog from '../images/Dog.jpeg';
import lion from '../images/Lion.jpg';
import vet from '../images/Veterinary_Surgeon.jpg';

export default function ScreenReader() {
  const [showGood, setShowGood] = useState(false);

  return (
    <div className="sr-page">
      <h1>Screenreader Demo</h1>
      <p className="sr-intro">
        Zet je screenreader aan (VoiceOver: mac <kbd>Cmd + F5</kbd>, win <kbd>win + ctrl + enter</kbd>) en navigeer door deze pagina in Google Chrome.
      </p>

      {/* ===== SLECHT VOORBEELD ===== */}
      <div className="sr-version">

        <div className="sr-hero">
          <img src={vet} />
          <div>Dierenarts worden</div>
        </div>

        <div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', margin: '1.5rem 0 0.5rem' }}>Over de opleiding</div>
          <div>
            De opleiding diergeneeskunde duurt zes jaar en wordt aangeboden aan de Universiteit Utrecht.
            Studenten leren alles over de gezondheid en het welzijn van dieren — van huisdieren tot landbouwdieren.
            In het laatste jaar kies je een specialisatie. Voor meer informatie <a href="https://www.uu.nl/organisatie/faculteit-diergeneeskunde">klik hier</a>.
          </div>
        </div>

        <div style={{ fontSize: '20px', fontWeight: 'bold', margin: '1.5rem 0 0.5rem' }}>Wat leer je?</div>

        <div className="sr-card-row">
          <div className="sr-card">
            <img src={cows} />
            <div style={{ fontWeight: 'bold' }}>Landbouwhuisdieren</div>
            <div>Je leert over de verzorging van koeien, varkens en pluimvee. <a href="https://www.wur.nl">Klik hier</a> voor meer info.</div>
          </div>
          <div className="sr-card">
            <img src={dog} />
            <div style={{ fontWeight: 'bold' }}>Gezelschapsdieren</div>
            <div>Honden, katten en konijnen — diagnose en behandeling. Lees meer door <a href="https://www.licg.nl">hier te klikken</a>.</div>
          </div>
          <div className="sr-card">
            <img src={lion} />
            <div style={{ fontWeight: 'bold' }}>Wilde dieren</div>
            <div>Leer over exotische dieren en dierentuin-geneeskunde. <a href="https://www.artis.nl">Klik hier</a>.</div>
          </div>
        </div>

        <div className="sr-fake-btn" onClick={() => setShowGood(true)}>Aanmelden</div>
      </div>

      {/* ===== GOED VOORBEELD ===== */}
      {showGood && (
        <div className="sr-version">

          <header className="sr-hero">
            <img src={vet} alt="Dierenarts onderzoekt een hond met een stethoscoop" lang="nl" />
            <h2>Dierenarts worden</h2>
          </header>

          <section>
            <h3>Over de opleiding</h3>
            <p>
              De opleiding diergeneeskunde duurt zes jaar en wordt aangeboden aan de Universiteit Utrecht.
              Studenten leren alles over de gezondheid en het welzijn van dieren — van huisdieren tot landbouwdieren.
              In het laatste jaar kies je een specialisatie. Lees meer op de site van de{' '}
              <a href="https://www.uu.nl/organisatie/faculteit-diergeneeskunde">Faculteit Diergeneeskunde Utrecht</a>.
            </p>
          </section>

          <section>
            <h3>Wat leer je?</h3>

            <div className="sr-card-row">
              <article className="sr-card">
                <img src={cows} alt="Groep bruine en witte koeien in een weiland" lang="nl" />
                <h4>Landbouwhuisdieren</h4>
                <p>Je leert over de verzorging van koeien, varkens en pluimvee. Bezoek <a href="https://www.wur.nl">Wageningen University &amp; Research</a> voor meer informatie.</p>
              </article>
              <article className="sr-card">
                <img src={dog} alt="Golden retriever kijkt vrolijk in de camera" lang="nl" />
                <h4>Gezelschapsdieren</h4>
                <p>Honden, katten en konijnen — diagnose en behandeling. Lees meer bij het <a href="https://www.licg.nl">Landelijk InformatieCentrum Gezelschapsdieren</a>.</p>
              </article>
              <article className="sr-card">
                <img src={lion} alt="Leeuw ligt te rusten in het gras" lang="nl" />
                <h4>Wilde dieren</h4>
                <p>Leer over exotische dieren en dierentuingeneeskunde. Bekijk de <a href="https://www.artis.nl">website van Artis</a>.</p>
              </article>
            </div>
          </section>

          <button type="button" className="sr-real-btn">Aanmelden voor de opleiding</button>
        </div>
      )}
    </div>
  );
}
