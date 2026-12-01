import React, { useState } from 'react';
import './A11yModal.css';
import nowheelchair from '../images/nowheelchair.jpg';

export default function A11yModal() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="a11y-modal-overlay" onClick={() => setVisible(false)}>
      <div
        className="a11y-modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="a11y-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="a11y-modal-icons" aria-hidden="true">
          <img src={nowheelchair} alt="" style={{ width: '120px', height: '120px' }} />
        </div>
        <h2 id="a11y-modal-title">
          Deze website is niet geschikt voor mensen met een handicap
        </h2>
        <button
          className="a11y-modal-confirm"
          onClick={() => setVisible(false)}
        >
          Klik hier om te bevestigen dat u geen handicap heeft
        </button>
        <div className="a11y-modal-stat">
          <strong>95,9%</strong> van de websites is niet geschikt voor mensen
          met een handicap!
          <br />
          <a
            href="https://webaim.org/projects/million/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bron: WebAIM Million 2026
          </a>
        </div>
      </div>
    </div>
  );
}
