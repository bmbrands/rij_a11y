import React, { useState } from 'react';
import './KeyboardBad.css';

export default function KeyboardBad() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const items = ['Dashboard', 'Profiel', 'Instellingen', 'Meldingen', 'Uitloggen'];

  return (
    <div className="keyboard-bad">
      <p>Probeer deze pagina te navigeren met alleen je toetsenbord. Je zult merken dat het meeste niet werkt.</p>

      <section>
        <h2>Interactieve "knoppen"</h2>
        <div className="bad-button-group">
          <div className="bad-btn primary" onClick={() => alert('Primaire actie!')}>
            Primaire actie
          </div>
          <div className="bad-btn secondary" onClick={() => alert('Secundaire actie!')}>
            Secundaire actie
          </div>
          <div className="bad-btn danger" onClick={() => alert('Verwijderactie!')}>
            Item verwijderen
          </div>
        </div>
      </section>

      <section>
        <h2>Dropdownmenu</h2>
        <div className="bad-dropdown-container">
          <div className="bad-btn" onClick={() => setMenuOpen(!menuOpen)}>
            Menu: {selectedItem || 'Kies een optie'} ▾
          </div>
          {menuOpen && (
            <div className="bad-dropdown-list">
              {items.map((item, i) => (
                <div
                  key={item}
                  className={'bad-dropdown-item' + (selectedItem === item ? ' selected' : '')}
                  onClick={() => {
                    setSelectedItem(item);
                    setMenuOpen(false);
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section>
        <h2>Modaalvenster</h2>
        <div className="bad-btn primary" onClick={() => setModalOpen(true)}>
          Open modaalvenster
        </div>

        {modalOpen && (
          <div className="bad-modal-overlay">
            <div className="bad-modal-dialog">
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Actie bevestigen</div>
              <p>Weet je zeker dat je wilt doorgaan? Er is geen manier om dit met alleen het toetsenbord te sluiten.</p>
              <div className="bad-modal-actions">
                <div className="bad-btn primary" onClick={() => setModalOpen(false)}>
                  Bevestigen
                </div>
                <div className="bad-btn secondary" onClick={() => setModalOpen(false)}>
                  Annuleren
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <section>
        <h2>Formulier zonder labels</h2>
        <div className="bad-form">
          <div className="bad-form-group">
            <div>Volledige naam</div>
            <input type="text" placeholder="Voer naam in" style={{ outline: 'none' }} />
          </div>
          <div className="bad-form-group">
            <div>E-mail</div>
            <input type="text" placeholder="Voer e-mail in" style={{ outline: 'none' }} />
          </div>
          <div className="bad-form-group">
            <div>Rol</div>
            <div className="bad-custom-select" onClick={() => {}}>
              Kies een rol ▾
            </div>
          </div>
          <div className="bad-btn primary" onClick={() => alert('Formulier verzonden!')}>Verzenden</div>
        </div>
      </section>

      <div className="explanation-box">
        <h2>Wat is hier fout?</h2>
        <ul>
          <li>Knoppen zijn <code>&lt;div&gt;</code>-elementen — niet focusbaar of activeerbaar met toetsenbord</li>
          <li>Geen focusindicatoren — <code>outline: none</code> op invoervelden</li>
          <li>Modaalvenster houdt focus niet vast — toetsenbordgebruikers kunnen erachter tabben</li>
          <li>Modaalvenster kan niet gesloten worden met Escape-toets</li>
          <li>Dropdown-items kunnen niet genavigeerd worden met pijltjestoetsen</li>
          <li>Geen <code>role</code>, <code>aria-expanded</code> of <code>aria-haspopup</code> attributen</li>
          <li>Aangepaste selectie is een div — volledig ontoegankelijk</li>
          <li>Formulierinvoer heeft geen gekoppelde labels</li>
          <li>Geen skip-links om navigatie over te slaan</li>
        </ul>
      </div>
    </div>
  );
}
