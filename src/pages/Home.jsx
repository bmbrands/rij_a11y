import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page">
      <h1>Webtoegankelijkheid Voorbeelden</h1>
      <p className="intro">
        Deze site laat het verschil zien tussen toegankelijke en ontoegankelijke webcontent.
        Klik op een onderwerp om te verkennen.
      </p>

      <div className="topic-grid">
        <Link to="/a11y" className="topic-card">
          <h2>A11Y</h2>
          <p>
            Wat betekent A11Y? De vier aspecten van toegankelijkheid
            en wat je gaat leren.
          </p>
        </Link>
        <Link to="/doors" className="topic-card">
          <h2>Deuren</h2>
          <p>
            Welke zou je kiezen? Ontdek de deur-analogie die laat zien
            waarom toegankelijk ontwerp voor iedereen beter werkt.
          </p>
        </Link>
        <Link to="/semantic" className="topic-card">
          <h2>Semantic HTML</h2>
          <p>
            Header, heading, section, paragraph — de basis
            van semantische HTML in één oogopslag.
          </p>
        </Link>
        <Link to="/legibility" className="topic-card">
          <h2>Leesbaarheid</h2>
          <p>
            Zie het verschil tussen leesbare typografie met goed ritme en uitlijning versus
            wilde lettertypen, knipperende tekst en slechte lay-outkeuzes.
          </p>
        </Link>
        <Link to="/screenreader" className="topic-card">
          <h2>Screenreader</h2>
          <p>
            Ervaar hoe een screenreader deze pagina voorleest. Ontdek de problemen
            met ontbrekende alt-tekst, vage links en meer.
          </p>
        </Link>
        <Link to="/screenreader-html" className="topic-card">
          <h2>Screenreader HTML</h2>
          <p>
            Bekijk de HTML-code van de screenreader-pagina.
            Vergelijk de twee versies en spot de verschillen.
          </p>
        </Link>
        <Link to="/kleur" className="topic-card">
          <h2>Het Server Dashboard</h2>
          <p>
            Bekijk een server-dashboard, wat gaat hier mis?
          </p>
        </Link>
        <Link to="/responsiveness" className="topic-card">
          <h2>Responsiviteit</h2>
          <p>
            Verklein je browser om te zien hoe responsief ontwerp zich aanpast versus een vaste
            breedte-layout die op mobiele apparaten breekt.
          </p>
        </Link>
        <Link to="/headings" className="topic-card">
          <h2>Headings &amp; Structuur</h2>
          <p>
            Vergelijk een pagina met alleen divs en CSS-kopjes met een pagina die echte
            h1, h2, h3, section en aside gebruikt.
          </p>
        </Link>
        <Link to="/tabel" className="topic-card">
          <h2>Tabel</h2>
          <p>
            Maak stap voor stap een tabel toegankelijk. Leer hoe een schermlezer kolom- en
            rijnamen voorleest met de juiste HTML-structuur.
          </p>
        </Link>
        <Link to="/formulier" className="topic-card">
          <h2>Formulier</h2>
          <p>
            Bouw stap voor stap een toegankelijk formulier. Leer hoe labels, fieldsets
            en foutmeldingen werken voor schermlezers.
          </p>
        </Link>

        <Link to="/links" className="topic-card">
          <h2>Links</h2>
          <p>
            Bekijk voorbeelden van toegankelijke en ontoegankelijke websites
            en vergelijk hun scores.
          </p>
        </Link>
        <Link to="/extra" className="topic-card">
          <h2>Extra</h2>
          <p>
            Bekijk een video over hoe screenreaders werken
            voor blinde en slechtziende gebruikers.
          </p>
        </Link>


      </div>
    </div>
  );
}
