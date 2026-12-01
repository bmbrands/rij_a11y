import React, { useState, useRef } from 'react';
import './KeyboardGood.css';

export default function KeyboardGood() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const modalRef = useRef(null);
  const triggerRef = useRef(null);

  const items = ['Dashboard', 'Profiel', 'Instellingen', 'Meldingen', 'Uitloggen'];

  const openModal = () => {
    setModalOpen(true);
    setTimeout(() => modalRef.current?.focus(), 0);
  };

  const closeModal = () => {
    setModalOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="keyboard-good">
      <p>Probeer deze pagina te navigeren met alleen je toetsenbord. Gebruik <kbd>Tab</kbd>, <kbd>Enter</kbd>, <kbd>Spatie</kbd>, <kbd>Escape</kbd> en pijltjestoetsen.</p>

      <section aria-labelledby="skip-section">
        <h2 id="skip-section">Skip-links</h2>
        <p>
          Deze pagina heeft een <a href="#main-content">ga naar hoofdinhoud</a>-link (zichtbaar bij focus)
          waarmee toetsenbordgebruikers de navigatie kunnen overslaan.
        </p>
      </section>

      <section aria-labelledby="buttons-section">
        <h2 id="buttons-section">Interactieve knoppen</h2>
        <div className="button-group">
          <button type="button" className="kb-btn primary" onClick={() => alert('Primaire actie!')}>
            Primaire actie
          </button>
          <button type="button" className="kb-btn secondary" onClick={() => alert('Secundaire actie!')}>
            Secundaire actie
          </button>
          <button type="button" className="kb-btn danger" onClick={() => alert('Verwijderactie!')}>
            Item verwijderen
          </button>
        </div>
      </section>

      <section aria-labelledby="dropdown-section">
        <h2 id="dropdown-section">Dropdownmenu</h2>
        <div className="dropdown-container">
          <button
            type="button"
            className="kb-btn"
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setMenuOpen(false);
              if (e.key === 'ArrowDown' && !menuOpen) {
                setMenuOpen(true);
                e.preventDefault();
              }
            }}
          >
            Menu: {selectedItem || 'Kies een optie'} ▾
          </button>
          {menuOpen && (
            <ul
              role="listbox"
              className="dropdown-list"
              aria-label="Menu-opties"
              tabIndex={-1}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setMenuOpen(false);
                }
              }}
            >
              {items.map((item, i) => (
                <li
                  key={item}
                  role="option"
                  tabIndex={0}
                  aria-selected={selectedItem === item}
                  className={selectedItem === item ? 'selected' : ''}
                  onClick={() => {
                    setSelectedItem(item);
                    setMenuOpen(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedItem(item);
                      setMenuOpen(false);
                    }
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="modal-section">
        <h2 id="modal-section">Modaalvenster</h2>
        <button
          type="button"
          className="kb-btn primary"
          ref={triggerRef}
          onClick={openModal}
        >
          Open modaalvenster
        </button>

        {modalOpen && (
          <div
            className="modal-overlay"
            onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
            role="presentation"
          >
            <div
              className="modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              ref={modalRef}
              tabIndex={-1}
              onKeyDown={(e) => {
                if (e.key === 'Escape') closeModal();
                // Focus vasthouden
                if (e.key === 'Tab') {
                  const focusable = e.currentTarget.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                  );
                  const first = focusable[0];
                  const last = focusable[focusable.length - 1];
                  if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                  } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                  }
                }
              }}
            >
              <h3 id="modal-title">Actie bevestigen</h3>
              <p>Weet je zeker dat je wilt doorgaan? De focus wordt vastgehouden binnen dit modaalvenster.</p>
              <div className="modal-actions">
                <button type="button" className="kb-btn primary" onClick={closeModal}>
                  Bevestigen
                </button>
                <button type="button" className="kb-btn secondary" onClick={closeModal}>
                  Annuleren
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <section aria-labelledby="form-section">
        <h2 id="form-section">Toegankelijk formulier</h2>
        <form className="kb-form" onSubmit={(e) => { e.preventDefault(); alert('Formulier verzonden!'); }}>
          <div className="form-group">
            <label htmlFor="kb-name">Volledige naam</label>
            <input type="text" id="kb-name" name="name" required />
          </div>
          <div className="form-group">
            <label htmlFor="kb-email">E-mail</label>
            <input type="email" id="kb-email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="kb-role">Rol</label>
            <select id="kb-role" name="role">
              <option value="">Kies een rol</option>
              <option value="dev">Ontwikkelaar</option>
              <option value="design">Ontwerper</option>
              <option value="pm">Productmanager</option>
            </select>
          </div>
          <button type="submit" className="kb-btn primary">Verzenden</button>
        </form>
      </section>

      <div className="explanation-box">
        <h2>Wat maakt dit toetsenbordtoegankelijk?</h2>
        <ul>
          <li>Alle interactieve elementen zijn natively focusbaar (<code>&lt;button&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;input&gt;</code>)</li>
          <li>Zichtbare focusindicatoren op alle interactieve elementen</li>
          <li>Modaalvenster houdt focus vast en geeft het terug aan de trigger bij sluiten</li>
          <li>Dropdown ondersteunt toetsenbord: Enter/Spatie om te selecteren, Escape om te sluiten</li>
          <li>Juiste <code>aria-expanded</code>, <code>aria-haspopup</code>, <code>aria-modal</code> attributen</li>
          <li>Formuliervelden hebben gekoppelde labels</li>
          <li>Logische tabvolgorde die de visuele layout volgt</li>
        </ul>
      </div>
    </div>
  );
}
