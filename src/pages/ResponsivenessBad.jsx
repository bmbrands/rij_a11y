import React from 'react';
import './ResponsivenessGood.css';
import './ResponsivenessBad.css';

export default function ResponsivenessBad() {
  return (
    <div className="responsiveness-good responsiveness-bad">
      <p>Verklein je browser of gebruik mobiele emulatie — deze layout breekt flink.</p>

      <div className="fixed-width-wrapper">
        <section className="responsive-hero">
          <h2>BouwMarkt Pro</h2>
          <p>Alles voor de klus. Van boormachine tot schroefjes — wij hebben het.</p>
        </section>

        <section>
          <h2>Populaire categorieën</h2>
          <div className="responsive-grid">
            <div className="responsive-card">
              <img className="card-img" src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=250&fit=crop" alt="Boormachines" />
              <h3>Boormachines</h3>
              <p>Krachtige accuboormachines en klopboormachines voor elke klus.</p>
            </div>
            <div className="responsive-card">
              <img className="card-img" src="https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=400&h=250&fit=crop" alt="Verf en lak" />
              <h3>Verf &amp; Lak</h3>
              <p>Binnen- en buitenverf in alle kleuren. Inclusief lakken en beitsen.</p>
            </div>
            <div className="responsive-card">
              <img className="card-img" src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=250&fit=crop" alt="Tuingereedschap" />
              <h3>Tuingereedschap</h3>
              <p>Snoeischaren, grasmaaiers en alles om je tuin in topvorm te houden.</p>
            </div>
            <div className="responsive-card">
              <img className="card-img" src="https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=250&fit=crop" alt="Verlichting" />
              <h3>Verlichting</h3>
              <p>LED-lampen, spots en buitenverlichting voor elk project.</p>
            </div>
          </div>
        </section>

        <section>
          <h2>Prijzen</h2>
          <table className="responsive-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Basis</th>
                <th>Pro</th>
                <th>Industrieel</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Accuboormachine</td>
                <td>&euro;49</td>
                <td>&euro;129</td>
                <td>&euro;289</td>
              </tr>
              <tr>
                <td>Verfset (10L)</td>
                <td>&euro;24</td>
                <td>&euro;59</td>
                <td>&euro;99</td>
              </tr>
              <tr>
                <td>Garantie</td>
                <td>1 jaar</td>
                <td>3 jaar</td>
                <td>5 jaar</td>
              </tr>
              <tr>
                <td>Bezorging</td>
                <td>&euro;6,95</td>
                <td>Gratis</td>
                <td>Gratis + spoed</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>Neem contact op</h2>
          <form className="responsive-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="rb-first">Voornaam</label>
                <input type="text" id="rb-first" name="first" />
              </div>
              <div className="form-group">
                <label htmlFor="rb-last">Achternaam</label>
                <input type="text" id="rb-last" name="last" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="rb-email">E-mail</label>
              <input type="email" id="rb-email" name="email" />
            </div>
            <div className="form-group">
              <label htmlFor="rb-message">Bericht</label>
              <textarea id="rb-message" name="message" rows="4"></textarea>
            </div>
            <button type="submit" className="kb-btn primary">Bericht versturen</button>
          </form>
        </section>
      </div>
    </div>
  );
}
