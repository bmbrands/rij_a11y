import React from 'react';

export default function ScreenReaderBad() {
  return (
    <div>
      {/* Geen semantische HTML, geen ARIA, geen labels, overal generieke divs */}

      <div className="fake-section">
        <div style={{ fontSize: '24px', fontWeight: 'bold' }}>Welkom bij onze webwinkel</div>
        <div>Bekijk ons assortiment en vind wat je nodig hebt. Gebruik de navigatie hieronder om categorieën te verkennen.</div>
      </div>

      <div className="fake-nav">
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Categorieën</div>
        <div>
          <span className="fake-link" onClick={() => {}}>Elektronica</span>
          <span className="fake-link" onClick={() => {}}>Kleding</span>
          <span className="fake-link" onClick={() => {}}>Boeken</span>
        </div>
      </div>

      <div>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Uitgelichte producten</div>

        <div className="fake-card">
          <div style={{ fontSize: '18px', fontWeight: 'bold' }}>Draadloze Bluetooth-koptelefoon</div>
          <div>Hoogwaardige noise-cancelling koptelefoon met 30 uur batterijduur.</div>
          <div>€49,99</div>
          <div>★★★★☆</div>
          <div className="fake-button" onClick={() => {}}>In winkelwagen</div>
        </div>

        <div className="fake-card">
          <div style={{ fontSize: '18px', fontWeight: 'bold' }}>Biologisch katoenen T-shirt</div>
          <div>Comfortabel, duurzaam gemaakt T-shirt verkrijgbaar in 5 kleuren.</div>
          <div>€24,99</div>
          <div>★★★★★</div>
          <div className="fake-button" onClick={() => {}}>In winkelwagen</div>
        </div>
      </div>

      <div className="fake-section">
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Abonneer je op onze nieuwsbrief</div>
        <div>
          <div>E-mailadres</div>
          <input type="text" placeholder="jij@voorbeeld.nl" />
          <div style={{ fontSize: '12px', color: '#999' }}>We delen je e-mailadres nooit met anderen.</div>
        </div>
        <div>
          <div style={{ fontWeight: 'bold' }}>E-mailvoorkeuren</div>
          <div>
            <input type="checkbox" /> Wekelijkse aanbiedingen
          </div>
          <div>
            <input type="checkbox" /> Productnieuws
          </div>
        </div>
        <div className="fake-button" onClick={() => {}}>Abonneren</div>
      </div>

      <div className="fake-section">
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Verzendtarieven</div>
        <div className="fake-table">
          <div className="fake-row" style={{ fontWeight: 'bold' }}>
            <span>Regio</span>
            <span>Standaard</span>
            <span>Express</span>
            <span>Overnight</span>
          </div>
          <div className="fake-row">
            <span>Binnenland</span>
            <span>€5,99</span>
            <span>€12,99</span>
            <span>€24,99</span>
          </div>
          <div className="fake-row">
            <span>Internationaal</span>
            <span>€15,99</span>
            <span>€29,99</span>
            <span>€49,99</span>
          </div>
        </div>
      </div>

      <div>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Hulp nodig?</div>
        <div>
          Neem contact op met ons supportteam via support@example.com of bel 020-123 4567.
        </div>
      </div>

      <div className="explanation-box">
        <h2>Wat is hier fout?</h2>
        <ul>
          <li>Geen semantische HTML — alles is <code>&lt;div&gt;</code> en <code>&lt;span&gt;</code></li>
          <li>Geen kopjeshiërarchie — vetgedrukte tekst die eruitziet als kopjes</li>
          <li>Links zijn <code>&lt;span&gt;</code>-elementen met onClick — niet toetsenbordtoegankelijk</li>
          <li>Knoppen zijn <code>&lt;div&gt;</code>-elementen — kunnen niet gefocust of geactiveerd worden met toetsenbord</li>
          <li>Formulierinvoer heeft geen gekoppelde labels</li>
          <li>Selectievakjes hebben geen programmatische labelkoppeling</li>
          <li>Tabel is gebouwd met divs — geen rij/kolom-relaties voor schermlezers</li>
          <li>Sterbeoordelingen hebben geen tekstalternatief</li>
          <li>E-mail en telefoon zijn platte tekst — geen echte links</li>
          <li>Geen landmarks, geen ARIA-rollen, geen regio's</li>
        </ul>
      </div>
    </div>
  );
}
