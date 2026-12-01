import React, { useState } from 'react';
import './FormTutorial.css';

const steps = [
  {
    title: 'Stap 1: Het kale formulier',
    desc: 'Geen labels, geen focus-indicatie, geen structuur — zo begint het vaak.',
  },
  {
    title: 'Stap 2: Labels toevoegen',
    desc: 'Koppel labels aan invoervelden met het for/id-attribuut.',
  },
  {
    title: 'Stap 3: Focusindicatie',
    desc: 'Maak zichtbaar welk veld actief is bij toetsenbordnavigatie.',
  },
  {
    title: 'Stap 4: Validatie & hulptekst',
    desc: 'Geef duidelijke foutmeldingen, verplichte velden en hulptekst zodat iedereen het formulier correct kan invullen.',
  },
];

/* ─── STEP 1: Bare form ─── */
function Form1() {
  return (
    <div className="ft-form-preview ft-step1">
      <div className="form-group">
        <div className="ft-no-label">Naam</div>
        <input type="text" />
      </div>
      <div className="form-group">
        <div className="ft-no-label">E-mail</div>
        <input type="text" />
      </div>
      <div className="form-group">
        <div className="ft-no-label">Bericht</div>
        <textarea></textarea>
      </div>
      <div className="fake-button ft-submit" style={{ display: 'inline-block' }}>Versturen</div>
    </div>
  );
}

function Code1() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Geen labels, geen semantiek -->'}</span>{'\n'}
        <span className="code-tag">{'<div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<div>'}</span><span className="code-text">Naam</span><span className="code-tag">{'</div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<input'}</span> <span className="code-attr">type</span>=<span className="code-value">"text"</span><span className="code-tag">{' />'}</span>{'\n'}
        <span className="code-tag">{'</div>'}</span>{'\n\n'}
        <span className="code-tag">{'<div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<div>'}</span><span className="code-text">E-mail</span><span className="code-tag">{'</div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<input'}</span> <span className="code-attr">type</span>=<span className="code-value">"text"</span><span className="code-tag">{' />'}</span>{'\n'}
        <span className="code-tag">{'</div>'}</span>{'\n\n'}
        <span className="code-tag">{'<div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<div>'}</span><span className="code-text">Bericht</span><span className="code-tag">{'</div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<textarea'}</span><span className="code-tag">{'>'}</span><span className="code-tag">{'</textarea>'}</span>{'\n'}
        <span className="code-tag">{'</div>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- div in plaats van button -->'}</span>{'\n'}
        <span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"button"</span><span className="code-tag">{'>'}</span><span className="code-text">Versturen</span><span className="code-tag">{'</div>'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 2: Labels ─── */
function Form2() {
  return (
    <div className="ft-form-preview ft-step2">
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="s2-naam">Naam</label>
          <input type="text" id="s2-naam" />
        </div>
        <div className="form-group">
          <label htmlFor="s2-email">E-mailadres</label>
          <input type="email" id="s2-email" />
        </div>
        <div className="form-group">
          <label htmlFor="s2-bericht">Bericht</label>
          <textarea id="s2-bericht"></textarea>
        </div>
        <button type="submit" className="ft-submit">Versturen</button>
      </form>
    </div>
  );
}

function Code2() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Labels gekoppeld via for/id -->'}</span>{'\n'}
        <span className="code-tag">{'<div>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<label'}</span> <span className="code-attr">for</span>=<span className="code-value">"naam"</span><span className="code-tag">{'>'}</span><span className="code-text">Naam</span><span className="code-tag">{'</label>'}</span></span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<input'}</span> <span className="code-attr">type</span>=<span className="code-value">"text"</span> <span className="code-attr">id</span>=<span className="code-value">"naam"</span><span className="code-tag">{' />'}</span></span>{'\n'}
        <span className="code-tag">{'</div>'}</span>{'\n\n'}
        <span className="code-tag">{'<div>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<label'}</span> <span className="code-attr">for</span>=<span className="code-value">"email"</span><span className="code-tag">{'>'}</span><span className="code-text">E-mailadres</span><span className="code-tag">{'</label>'}</span></span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<input'}</span> <span className="code-attr">type</span>=<span className="code-value">"email"</span> <span className="code-attr">id</span>=<span className="code-value">"email"</span><span className="code-tag">{' />'}</span></span>{'\n'}
        <span className="code-tag">{'</div>'}</span>{'\n\n'}
        <span className="code-tag">{'<div>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<label'}</span> <span className="code-attr">for</span>=<span className="code-value">"bericht"</span><span className="code-tag">{'>'}</span><span className="code-text">Bericht</span><span className="code-tag">{'</label>'}</span></span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<textarea'}</span> <span className="code-attr">id</span>=<span className="code-value">"bericht"</span><span className="code-tag">{'>'}</span><span className="code-tag">{'</textarea>'}</span></span>{'\n'}
        <span className="code-tag">{'</div>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- Echte button in plaats van div -->'}</span>{'\n'}
        <span className="code-new"><span className="code-tag">{'<button'}</span> <span className="code-attr">type</span>=<span className="code-value">"submit"</span><span className="code-tag">{'>'}</span><span className="code-text">Versturen</span><span className="code-tag">{'</button>'}</span></span>
      </pre>
    </div>
  );
}

/* ─── STEP 3: Focus ─── */
function Form3() {
  return (
    <div className="ft-form-preview ft-step3">
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="s3-naam">Naam</label>
          <input type="text" id="s3-naam" />
        </div>
        <div className="form-group">
          <label htmlFor="s3-email">E-mailadres</label>
          <input type="email" id="s3-email" />
        </div>
        <div className="form-group">
          <label htmlFor="s3-bericht">Bericht</label>
          <textarea id="s3-bericht"></textarea>
        </div>
        <button type="submit" className="ft-submit">Versturen</button>
      </form>
    </div>
  );
}

function Code3() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- CSS: zichtbare focusindicatie -->'}</span>{'\n\n'}
        <span className="code-tag">{'<style>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-attr">{'input:focus, textarea:focus'}</span> {'{'}{'\n'}
        {'    '}<span className="code-attr">outline</span>: <span className="code-value">3px solid #66aaff</span>;{'\n'}
        {'    '}<span className="code-attr">outline-offset</span>: <span className="code-value">1px</span>;{'\n'}
        {'    '}<span className="code-attr">border-color</span>: <span className="code-value">#0066cc</span>;{'\n'}
        {'  }'}</span>{'\n'}
        <span className="code-tag">{'</style>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- Verwijder NOOIT de outline! -->'}</span>{'\n'}
        <span className="code-removed"><span className="code-attr">{'input { outline: none; }'}</span></span>{'\n\n'}
        <span className="code-comment">{'<!-- Klik in het formulier hiernaast'}</span>{'\n'}
        <span className="code-comment">{'     en druk op Tab om het te zien -->'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 4: Validation & help text ─── */
function Form4() {
  const [submitted, setSubmitted] = useState(false);
  const [naam, setNaam] = useState('');
  const [email, setEmail] = useState('');
  const [bericht, setBericht] = useState('');

  const naamError = submitted && !naam.trim();
  const emailError = submitted && (!email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(email));
  const berichtError = submitted && !bericht.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="ft-form-preview ft-step5">
      <form onSubmit={handleSubmit} noValidate>
        <div className={`form-group ${naamError ? 'error-field' : submitted && naam.trim() ? 'success-field' : ''}`}>
          <label htmlFor="s4-naam">
            Naam <span className="required-star" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="s4-naam"
            value={naam}
            onChange={(e) => setNaam(e.target.value)}
            aria-required="true"
            aria-invalid={naamError || undefined}
            aria-describedby="s4-naam-hint s4-naam-error"
          />
          <div className="field-hint" id="s4-naam-hint">Vul je voor- en achternaam in.</div>
          {naamError && (
            <div className="error-msg" id="s4-naam-error" role="alert">⚠ Naam is verplicht.</div>
          )}
          {submitted && naam.trim() && (
            <div className="success-msg">✓ Ziet er goed uit!</div>
          )}
        </div>

        <div className={`form-group ${emailError ? 'error-field' : submitted && !emailError && email ? 'success-field' : ''}`}>
          <label htmlFor="s4-email">
            E-mailadres <span className="required-star" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="s4-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-required="true"
            aria-invalid={emailError || undefined}
            aria-describedby="s4-email-hint s4-email-error"
          />
          <div className="field-hint" id="s4-email-hint">Bijv. naam@voorbeeld.nl</div>
          {emailError && (
            <div className="error-msg" id="s4-email-error" role="alert">⚠ Vul een geldig e-mailadres in.</div>
          )}
          {submitted && !emailError && email && (
            <div className="success-msg">✓ Ziet er goed uit!</div>
          )}
        </div>

        <div className={`form-group ${berichtError ? 'error-field' : submitted && bericht.trim() ? 'success-field' : ''}`}>
          <label htmlFor="s4-bericht">
            Bericht <span className="required-star" aria-hidden="true">*</span>
          </label>
          <textarea
            id="s4-bericht"
            value={bericht}
            onChange={(e) => setBericht(e.target.value)}
            aria-required="true"
            aria-invalid={berichtError || undefined}
            aria-describedby="s4-bericht-hint s4-bericht-error"
          ></textarea>
          <div className="field-hint" id="s4-bericht-hint">Minimaal een paar woorden.</div>
          {berichtError && (
            <div className="error-msg" id="s4-bericht-error" role="alert">⚠ Bericht is verplicht.</div>
          )}
          {submitted && bericht.trim() && (
            <div className="success-msg">✓ Ziet er goed uit!</div>
          )}
        </div>

        <button type="submit" className="ft-submit">Versturen</button>
      </form>
    </div>
  );
}

function Code4() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Verplicht veld met hulptekst -->'}</span>{'\n'}
        <span className="code-tag">{'<label'}</span> <span className="code-attr">for</span>=<span className="code-value">"naam"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}<span className="code-text">Naam</span>{' '}
        <span className="code-new"><span className="code-tag">{'<span'}</span> <span className="code-attr">aria-hidden</span>=<span className="code-value">"true"</span><span className="code-tag">{'>'}</span><span className="code-text">*</span><span className="code-tag">{'</span>'}</span></span>{'\n'}
        <span className="code-tag">{'</label>'}</span>{'\n\n'}
        <span className="code-tag">{'<input'}</span>{' '}
        <span className="code-attr">type</span>=<span className="code-value">"text"</span>{' '}
        <span className="code-attr">id</span>=<span className="code-value">"naam"</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-attr">aria-required</span>=<span className="code-value">"true"</span></span>{'\n'}
        {'  '}<span className="code-new"><span className="code-attr">aria-invalid</span>=<span className="code-value">"true"</span></span>{'\n'}
        {'  '}<span className="code-new"><span className="code-attr">aria-describedby</span>=<span className="code-value">"naam-hint naam-err"</span></span>{'\n'}
        <span className="code-tag">{'/>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- Hulptekst gekoppeld via id -->'}</span>{'\n'}
        <span className="code-new"><span className="code-tag">{'<div'}</span> <span className="code-attr">id</span>=<span className="code-value">"naam-hint"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}<span className="code-text">Vul je voor- en achternaam in.</span>{'\n'}
        <span className="code-tag">{'</div>'}</span></span>{'\n\n'}
        <span className="code-comment">{'<!-- Foutmelding met role="alert" -->'}</span>{'\n'}
        <span className="code-new"><span className="code-tag">{'<div'}</span> <span className="code-attr">id</span>=<span className="code-value">"naam-err"</span>{' '}<span className="code-attr">role</span>=<span className="code-value">"alert"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}<span className="code-text">⚠ Naam is verplicht.</span>{'\n'}
        <span className="code-tag">{'</div>'}</span></span>
      </pre>
    </div>
  );
}

const formComponents = [Form1, Form2, Form3, Form4];
const codeComponents = [Code1, Code2, Code3, Code4];

export default function FormTutorial() {
  const [current, setCurrent] = useState(0);
  const step = steps[current];
  const FormView = formComponents[current];
  const CodeView = codeComponents[current];

  return (
    <div className="form-tutorial">
      <div className="ft-slide">
        <div className="ft-header">
          <div className="ft-counter">
            Stap {current + 1} van {steps.length}
          </div>
          <h2>{step.title}</h2>
          <p>{step.desc}</p>
        </div>

        <div className="ft-columns">
          <div className="ft-col">
            <h2 className="ft-col-label">Formulier</h2>
            <FormView />
          </div>
          <div className="ft-col">
            <h2 className="ft-col-label">HTML-code</h2>
            <CodeView />
          </div>
        </div>
      </div>

      <div className="ft-steps-bar" role="group" aria-label="Stappen">
        {steps.map((s, i) => (
          <button
            key={i}
            type="button"
            className={`ft-step-btn ${i === current ? 'active' : ''} ${i < current ? 'done' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Stap ${i + 1}`}
            aria-current={i === current ? 'step' : undefined}
          >
            {i < current ? '✓' : i + 1}
          </button>
        ))}
      </div>

      <nav className="ft-nav" aria-label="Stapnavigatie">
        <button
          type="button"
          onClick={() => setCurrent((c) => c - 1)}
          disabled={current === 0}
        >
          ← Vorige
        </button>
        <button
          type="button"
          onClick={() => setCurrent((c) => c + 1)}
          disabled={current === steps.length - 1}
        >
          Volgende →
        </button>
      </nav>
    </div>
  );
}
