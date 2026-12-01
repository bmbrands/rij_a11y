import React from 'react';
import './ImagesBad.css';

export default function ImagesBad() {
  return (
    <div className="images-bad">
      <div>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Afbeelding zonder alt-tekst</div>
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
          width="600"
          className="bad-img"
        />
        <div style={{ fontSize: '12px', color: '#999' }}>Een of andere afbeelding hier</div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Afbeelding met nutteloze alt-tekst</div>
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
          alt="afbeelding"
          width="600"
          className="bad-img"
        />
        <div style={{ fontSize: '12px', color: '#999' }}>Alt-tekst zegt alleen "afbeelding"</div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Afbeelding met bestandsnaam als alt</div>
        <img
          src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&h=200&fit=crop"
          alt="IMG_20240315_142356_HDR.jpg"
          className="bad-img"
          style={{ width: '100%', maxWidth: '800px' }}
        />
      </div>

      <div style={{ marginTop: '2rem' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Decoratieve afbeelding aangekondigd door schermlezer</div>
        <img
          src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&h=100&fit=crop"
          alt="Een mooie verloop abstracte kleurrijke paars blauw roze achtergrond decoratie scheidingslijn element"
          style={{ width: '100%', maxWidth: '800px' }}
          className="bad-img"
        />
        <div style={{ fontSize: '12px', color: '#999' }}>
          Deze decoratieve afbeelding heeft een uitgebreide alt-tekst in plaats van leeg te zijn
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Afbeelding als tekst</div>
        <div className="bad-text-image">
          <svg width="500" height="80" viewBox="0 0 500 80">
            <rect width="500" height="80" fill="#333" />
            <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="24">
              BELANGRIJKE INFORMATIE HIER
            </text>
          </svg>
        </div>
        <div style={{ fontSize: '12px', color: '#999' }}>
          Deze tekst is weergegeven als afbeelding/SVG zonder toegankelijkheid — kan niet geselecteerd, vergroot of gelezen worden
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Niet-gekoppelde afbeeldingslink</div>
        <span onClick={() => window.open('https://www.w3.org/WAI/', '_blank')}>
          <img
            src="https://www.w3.org/WAI/content-images/wai-media-guide/body.svg"
            width="300"
            className="bad-img clickable"
          />
        </span>
        <div style={{ fontSize: '12px', color: '#999' }}>
          Afbeelding werkt als link maar gebruikt een span met onClick — niet focusbaar, geen linksemantiek
        </div>
      </div>

      <div className="explanation-box">
        <h2>Wat is hier fout?</h2>
        <ul>
          <li>Ontbrekend <code>alt</code>-attribuut — schermlezer leest de URL voor</li>
          <li>Nutteloze alt-tekst zoals "afbeelding" of de bestandsnaam</li>
          <li>Decoratieve afbeeldingen met uitgebreide alt-tekst die schermlezeruitvoer vervuilt</li>
          <li>Belangrijke tekst ingesloten in afbeeldingen/SVG zonder tekstalternatief</li>
          <li>Afbeeldingslinks met <code>&lt;span onClick&gt;</code> in plaats van <code>&lt;a&gt;</code></li>
          <li>Geen <code>&lt;figure&gt;</code> of <code>&lt;figcaption&gt;</code> structuur</li>
          <li>Geen <code>width</code>/<code>height</code>-attributen wat layoutverschuiving veroorzaakt</li>
          <li>Geen <code>loading="lazy"</code> voor prestaties</li>
        </ul>
      </div>
    </div>
  );
}
