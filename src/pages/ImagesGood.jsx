import React from 'react';
import './ImagesGood.css';

export default function ImagesGood() {
  return (
    <div className="images-good">
      <section aria-labelledby="info-img-heading">
        <h2 id="info-img-heading">Informatieve afbeelding</h2>
        <figure>
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
            alt="Een persoon die typt op een laptop aan een bureau met een koffiekopje en notitieboek erbij, werkend in een moderne co-werkruimte met natuurlijk licht"
            width="600"
            height="400"
            loading="lazy"
            className="good-img"
          />
          <figcaption>
            Een ontwikkelaar aan het werk in een co-werkruimte — afbeeldingen zoals deze hebben beschrijvende
            alt-tekst nodig die de inhoud en context van de afbeelding overbrengt.
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="decorative-img-heading">
        <h2 id="decorative-img-heading">Decoratieve afbeelding</h2>
        <p>
          Decoratieve afbeeldingen die geen informatie toevoegen moeten een leeg <code>alt=""</code>-attribuut
          hebben zodat schermlezers ze volledig overslaan.
        </p>
        <div className="decorative-example">
          <img
            src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800&h=200&fit=crop"
            alt=""
            role="presentation"
            className="decorative-img"
            loading="lazy"
          />
          <p>De kleurrijke verloopbanner hierboven is puur decoratief en heeft <code>alt=""</code>.</p>
        </div>
      </section>

      <section aria-labelledby="complex-img-heading">
        <h2 id="complex-img-heading">Complexe afbeelding (grafiek/infographic)</h2>
        <figure>
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
            alt="Dashboard met analysegegevens met een staafdiagram van maandelijkse omzet van januari tot juni, lijngrafiek met stijgende gebruikersgroei, en een cirkeldiagram met verkeersbronnen: 40% organisch zoeken, 30% direct, 20% sociale media, 10% verwijzing"
            width="600"
            height="400"
            loading="lazy"
            className="good-img"
            aria-describedby="chart-desc"
          />
          <figcaption id="chart-desc">
            Analysedashboard met belangrijke bedrijfscijfers. Voor complexe datavisualisaties
            is het belangrijk om zowel korte alt-tekst als een langere beschrijving met de feitelijke datapunten te bieden.
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="linked-img-heading">
        <h2 id="linked-img-heading">Gekoppelde afbeelding</h2>
        <p>Wanneer een afbeelding als link wordt gebruikt, moet de alt-tekst de linkbestemming beschrijven, niet de afbeelding.</p>
        <a href="https://www.w3.org/WAI/" aria-label="Bezoek de W3C Web Accessibility Initiative website">
          <img
            src="https://www.w3.org/WAI/content-images/wai-media-guide/body.svg"
            alt="W3C Web Accessibility Initiative — ga naar WAI-startpagina"
            width="300"
            loading="lazy"
            className="good-img linked-img"
          />
        </a>
      </section>

      <section aria-labelledby="svg-heading">
        <h2 id="svg-heading">Inline SVG met toegankelijkheid</h2>
        <svg
          role="img"
          aria-labelledby="svg-title svg-desc"
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="good-svg"
        >
          <title id="svg-title">Toegankelijkheidspictogram</title>
          <desc id="svg-desc">Een cirkelvormig pictogram met een gestileerd persoon met uitgestrekte armen, dat universele toegankelijkheid vertegenwoordigt</desc>
          <circle cx="100" cy="100" r="95" fill="#0066cc" />
          <circle cx="100" cy="55" r="15" fill="white" />
          <line x1="100" y1="75" x2="100" y2="130" stroke="white" strokeWidth="8" strokeLinecap="round" />
          <line x1="60" y1="95" x2="140" y2="95" stroke="white" strokeWidth="8" strokeLinecap="round" />
          <line x1="100" y1="130" x2="70" y2="175" stroke="white" strokeWidth="8" strokeLinecap="round" />
          <line x1="100" y1="130" x2="130" y2="175" stroke="white" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </section>

      <div className="explanation-box">
        <h2>Wat maakt deze afbeeldingen toegankelijk?</h2>
        <ul>
          <li>Informatieve afbeeldingen hebben beschrijvende <code>alt</code>-tekst die inhoud en context overbrengt</li>
          <li>Decoratieve afbeeldingen gebruiken <code>alt=""</code> en <code>role="presentation"</code></li>
          <li>Complexe afbeeldingen hebben zowel korte alt-tekst als uitgebreide <code>aria-describedby</code>-beschrijving</li>
          <li>Gekoppelde afbeeldingen beschrijven de bestemming in hun alt-tekst</li>
          <li>SVG's gebruiken <code>role="img"</code> met <code>&lt;title&gt;</code> en <code>&lt;desc&gt;</code></li>
          <li>Alle afbeeldingen verpakt in <code>&lt;figure&gt;</code> met <code>&lt;figcaption&gt;</code> waar nodig</li>
          <li><code>width</code>- en <code>height</code>-attributen voorkomen layoutverschuiving</li>
          <li><code>loading="lazy"</code> voor prestaties</li>
        </ul>
      </div>
    </div>
  );
}
