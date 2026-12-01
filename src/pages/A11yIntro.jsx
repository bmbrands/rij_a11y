import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './A11yIntro.css';

export default function A11yIntro() {
  return (
    <div className="a11y-intro">

      <div className="a11y-explain">
        <div className="a11y-word">
          <span className="a11y-letter">A</span>
          <span className="a11y-number">11</span>
          <span className="a11y-letter">Y</span>
        </div>
        <div className="a11y-equals">=</div>
        <div className="a11y-full-word">
          <span className="a11y-char">A</span>
          <span className="a11y-middle">
            ccessibilit
            <div className="a11y-brace-group">
              <svg className="a11y-brace-svg" viewBox="0 0 200 24" preserveAspectRatio="none">
                <path d="M0 2 Q0 12 20 12 L88 12 Q100 12 100 22 Q100 12 112 12 L180 12 Q200 12 200 2"
                  fill="none" stroke="#0066cc" strokeWidth="2.5" />
              </svg>
              <span className="a11y-count">11 letters</span>
            </div>
          </span>
          <span className="a11y-char">Y</span>
        </div>
      </div>

      <div className="a11y-aspects">
        <h2>Vier aspecten van toegankelijkheid</h2>
        <div className="a11y-circle">
          <div className="a11y-aspect a11y-aspect-top">
            <span className="a11y-aspect-icon">👁️</span>
            <span className="a11y-aspect-label">Visueel</span>
          </div>
          <div className="a11y-aspect a11y-aspect-right">
            <span className="a11y-aspect-icon">✋</span>
            <span className="a11y-aspect-label">Motorisch</span>
          </div>
          <div className="a11y-aspect a11y-aspect-bottom">
            <span className="a11y-aspect-icon">🔊</span>
            <span className="a11y-aspect-label">Auditief</span>
          </div>
          <div className="a11y-aspect a11y-aspect-left">
            <span className="a11y-aspect-icon">🧠</span>
            <span className="a11y-aspect-label">Cognitief</span>
          </div>
        </div>
      </div>

      <div className="a11y-goals-row">
        <div className="a11y-goal-block">
          <h2>Leerdoel</h2>
          <ul>
            <li>Zelf problemen herkennen</li>
            <li className="a11y-arrow-li">Betere code schrijven</li>
            <li>Weten waarom je het doet</li>
          </ul>
        </div>
      </div>

    </div>
  );
}
