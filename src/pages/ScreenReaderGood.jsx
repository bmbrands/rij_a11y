import React from 'react';

export default function ScreenReaderGood() {
  return (
    <div>
      <section aria-labelledby="sr-intro">
        <h2 id="sr-intro">Welkom bij onze webwinkel</h2>
        <p>Bekijk ons assortiment en vind wat je nodig hebt. Gebruik de navigatie hieronder om categorieën te verkennen.</p>
      </section>

      <nav aria-label="Productcategorieën">
        <h2>Categorieën</h2>
        <ul>
          <li><a href="#electronics">Elektronica</a></li>
          <li><a href="#clothing">Kleding</a></li>
          <li><a href="#books">Boeken</a></li>
        </ul>
      </nav>

      <section aria-labelledby="products-heading">
        <h2 id="products-heading">Uitgelichte producten</h2>

        <article aria-labelledby="product-1-title">
          <h3 id="product-1-title">Draadloze Bluetooth-koptelefoon</h3>
          <p>Hoogwaardige noise-cancelling koptelefoon met 30 uur batterijduur.</p>
          <p>
            Prijs: <span aria-label="49 euro en 99 cent">€49,99</span>
          </p>
          <p>
            Beoordeling: <span role="img" aria-label="4 van de 5 sterren">★★★★☆</span>
          </p>
          <button type="button" aria-label="Voeg Draadloze Bluetooth-koptelefoon toe aan winkelwagen">
            In winkelwagen
          </button>
        </article>

        <article aria-labelledby="product-2-title">
          <h3 id="product-2-title">Biologisch katoenen T-shirt</h3>
          <p>Comfortabel, duurzaam gemaakt T-shirt verkrijgbaar in 5 kleuren.</p>
          <p>
            Prijs: <span aria-label="24 euro en 99 cent">€24,99</span>
          </p>
          <p>
            Beoordeling: <span role="img" aria-label="5 van de 5 sterren">★★★★★</span>
          </p>
          <button type="button" aria-label="Voeg Biologisch katoenen T-shirt toe aan winkelwagen">
            In winkelwagen
          </button>
        </article>
      </section>

      <section aria-labelledby="newsletter-heading">
        <h2 id="newsletter-heading">Abonneer je op onze nieuwsbrief</h2>
        <form aria-label="Nieuwsbriefabonnement">
          <div className="form-group">
            <label htmlFor="sr-email">E-mailadres</label>
            <input
              type="email"
              id="sr-email"
              name="email"
              placeholder="jij@voorbeeld.nl"
              aria-required="true"
              aria-describedby="email-hint"
            />
            <span id="email-hint" className="hint-text">
              We delen je e-mailadres nooit met anderen.
            </span>
          </div>
          <fieldset>
            <legend>E-mailvoorkeuren</legend>
            <div className="form-group">
              <input type="checkbox" id="deals" name="deals" />
              <label htmlFor="deals">Wekelijkse aanbiedingen</label>
            </div>
            <div className="form-group">
              <input type="checkbox" id="news" name="news" />
              <label htmlFor="news">Productnieuws</label>
            </div>
          </fieldset>
          <button type="submit">Abonneren</button>
        </form>
      </section>

      <section aria-labelledby="table-heading">
        <h2 id="table-heading">Verzendtarieven</h2>
        <table>
          <caption>Verzendkosten per bezorgsnelheid en regio</caption>
          <thead>
            <tr>
              <th scope="col">Regio</th>
              <th scope="col">Standaard (5-7 dagen)</th>
              <th scope="col">Express (2-3 dagen)</th>
              <th scope="col">Overnight</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Binnenland</th>
              <td>€5,99</td>
              <td>€12,99</td>
              <td>€24,99</td>
            </tr>
            <tr>
              <th scope="row">Internationaal</th>
              <td>€15,99</td>
              <td>€29,99</td>
              <td>€49,99</td>
            </tr>
          </tbody>
        </table>
      </section>

      <aside aria-label="Nuttige informatie">
        <h2>Hulp nodig?</h2>
        <p>
          Neem contact op met ons supportteam via{' '}
          <a href="mailto:support@example.com">support@example.com</a> of bel{' '}
          <a href="tel:+31201234567">020-123 4567</a>.
        </p>
      </aside>

      <div className="explanation-box">
        <h2>Wat maakt dit toegankelijk?</h2>
        <ul>
          <li>Semantische HTML-elementen: <code>&lt;nav&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;aside&gt;</code></li>
          <li>Correcte kopjeshiërarchie (h1 → h2 → h3)</li>
          <li>ARIA-labels op interactieve elementen en regio's</li>
          <li>Labels gekoppeld aan formulierinvoer via <code>htmlFor</code></li>
          <li>Beschrijvende linktekst en knoplabels</li>
          <li>Tabel met bijschrift, scope en correcte headers</li>
          <li>Sterbeoordelingen hebben tekstalternatieven via <code>aria-label</code></li>
        </ul>
      </div>
    </div>
  );
}
