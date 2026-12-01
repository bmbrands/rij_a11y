import React from 'react';
import './VideoGood.css';

export default function VideoGood() {
  return (
    <div className="video-good">
      <section aria-labelledby="video-1-heading">
        <h2 id="video-1-heading">Video met ondertiteling</h2>
        <p>Deze video heeft correcte ondertiteling standaard ingeschakeld.</p>

        <figure className="video-figure">
          <div className="video-wrapper">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/20SHvU2PKsM?cc_load_policy=1"
              title="Introductie webtoegankelijkheid - Video met ondertiteling ingeschakeld"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              aria-describedby="video-1-desc"
            ></iframe>
          </div>
          <figcaption id="video-1-desc">
            Een introductie tot webtoegankelijkheid die uitlegt waarom het belangrijk is en hoe
            het web inclusiever gemaakt kan worden. Ondertiteling is beschikbaar in het Engels.
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="transcript-heading">
        <h2 id="transcript-heading">Videotranscriptie</h2>
        <details className="transcript">
          <summary>Bekijk volledige transcriptie</summary>
          <div className="transcript-content">
            <p><strong>0:00</strong> — Welkom bij deze introductie tot webtoegankelijkheid.</p>
            <p><strong>0:05</strong> — Webtoegankelijkheid betekent dat websites, tools en technologieën zo zijn ontworpen en ontwikkeld dat mensen met een beperking ze kunnen gebruiken.</p>
            <p><strong>0:15</strong> — Meer specifiek: mensen kunnen het web waarnemen, begrijpen, navigeren en ermee interacteren.</p>
            <p><strong>0:22</strong> — Webtoegankelijkheid omvat alle beperkingen die de toegang tot het web beïnvloeden, waaronder visuele, auditieve, fysieke, spraak-, cognitieve en neurologische beperkingen.</p>
            <p><strong>0:35</strong> — Toegankelijkheid is essentieel voor sommigen en nuttig voor iedereen.</p>
            <p><em>(Dit is een voorbeeldtranscriptie ter demonstratie)</em></p>
          </div>
        </details>
      </section>

      <div className="explanation-box">
        <h2>Wat maakt dit toegankelijk?</h2>
        <ul>
          <li>Video-embed heeft ondertiteling ingeschakeld via <code>cc_load_policy=1</code></li>
          <li>Beschrijvend <code>title</code>-attribuut op het iframe</li>
          <li>Verpakt in <code>&lt;figure&gt;</code> met <code>&lt;figcaption&gt;</code></li>
          <li><code>aria-describedby</code> koppelt de video aan zijn beschrijving</li>
          <li>Volledige transcriptie beschikbaar in een inklapbaar <code>&lt;details&gt;</code>-element</li>
          <li>Transcriptie bevat tijdstempels als referentie</li>
          <li>Responsieve videowrapper behoudt beeldverhouding</li>
        </ul>
      </div>
    </div>
  );
}
