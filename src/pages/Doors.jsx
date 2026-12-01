import React from 'react';
import './Doors.css';
import slidingdoors from '../images/slidingdoors.png';
import pushdoors from '../images/pushdoors.png';

export default function Doors() {
  return (
    <div className="doors-page">
      <h1>Welke zou je kiezen?</h1>

      <div className="doors-images">
        <figure className="door-figure">
          <img src={slidingdoors} alt="Automatic sliding doors that open as you approach" />
        </figure>
        <figure className="door-figure">
          <img src={pushdoors} alt="Heavy doors that must be pulled open manually" />
        </figure>
      </div>

      <details className="doors-summary">
        <summary>Samenvatting: Accessible Web Design &mdash; The Door Analogy</summary>
        <div className="doors-summary-content">
          <p>
            Twee deuren gaan naar hetzelfde gebouw. Links schuift automatisch open,
            rechts moet je aan trekken. In elke situatie &mdash; rolstoel, rollator,
            kinderwagen, dozen onder je armen &mdash; kiest vrijwel iedereen de
            automatische deur. Niet omdat het moet, maar omdat het makkelijker is.
          </p>
          <p>
            Toegankelijk webdesign werkt precies zo: bied mensen met verschillende
            behoeften alternatieve manieren om dezelfde informatie te bereiken.
            Het gaat niet om wetgeving, maar om inclusiviteit. En als mensen hun
            geld niet bij jou kunnen uitgeven, gaan ze naar de concurrent.
          </p>
          <p className="doors-source">
            Bron:{' '}
            <a
              href="https://www.youtube.com/watch?v=i_Tjr6Mli4s&t=699s"
              target="_blank"
              rel="noopener noreferrer"
            >
              Accessible Web Design &mdash; YouTube
            </a>
          </p>
        </div>
      </details>
    </div>
  );
}
