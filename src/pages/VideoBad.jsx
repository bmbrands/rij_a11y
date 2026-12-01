import React from 'react';
import './VideoBad.css';

export default function VideoBad() {
  return (
    <div className="video-bad">
      <div>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Een video</div>
        <p>Hier is een video. Geen ondertiteling, geen beschrijving, geen transcriptie.</p>

        <div className="bad-video-container">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/20SHvU2PKsM"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Automatisch afspelende achtergrondvideo</div>
        <p>Deze video speelt automatisch af en heeft geen bedieningselementen — gebruikers kunnen hem niet pauzeren.</p>

        <div className="bad-autoplay-container">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="bad-background-video"
          >
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
          </video>
          <div className="bad-video-overlay">
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>
              WELKOM OP ONZE SITE
            </div>
            <div style={{ color: 'white' }}>Belangrijke tekst over een bewegende video</div>
          </div>
        </div>
      </div>

      <div className="explanation-box">
        <h2>Wat is hier fout?</h2>
        <ul>
          <li>Geen <code>title</code>-attribuut op het iframe — schermlezers zeggen "iframe"</li>
          <li>Geen ondertiteling ingeschakeld op de YouTube-embed</li>
          <li>Geen <code>&lt;figure&gt;</code> of <code>&lt;figcaption&gt;</code> wrapper</li>
          <li>Geen transcriptie beschikbaar</li>
          <li>Geen beschrijving van wat de video bevat</li>
          <li>Automatisch afspelende achtergrondvideo zonder pauzeknop</li>
          <li>Tekst over bewegende video — moeilijk te lezen</li>
          <li>Vaste pixelafmetingen — niet responsief</li>
          <li>Bewegende inhoud kan misselijkheid of epileptische aanvallen veroorzaken</li>
        </ul>
      </div>
    </div>
  );
}
