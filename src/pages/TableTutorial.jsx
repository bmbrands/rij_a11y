import React, { useState } from 'react';
import './TableTutorial.css';

const steps = [
  {
    title: 'Stap 1: Div-tabel',
    desc: 'Een tabel gebouwd met divs — de schermlezer ziet geen tabel, rijen of kolommen.',
  },
  {
    title: 'Stap 2: Echte <table>',
    desc: 'Gebruik <table>, <tr> en <td> zodat de schermlezer weet dat het een tabel is.',
  },
  {
    title: 'Stap 3: Kolomkoppen met scope',
    desc: 'Voeg <th scope="col"> toe zodat de schermlezer bij elke cel de kolomnaam voorleest.',
  },
  {
    title: 'Stap 4: Caption & structuur',
    desc: 'Geef de tabel een titel met <caption> en gebruik <thead>/<tbody> voor structuur.',
  },
];

const data = [
  { naam: 'Jan de Vries', email: 'jan@voorbeeld.nl', rol: 'Beheerder', status: 'Actief' },
  { naam: 'Sara Bakker', email: 'sara@voorbeeld.nl', rol: 'Redacteur', status: 'Actief' },
  { naam: 'Tom Visser', email: 'tom@voorbeeld.nl', rol: 'Kijker', status: 'Inactief' },
];

/* ─── STEP 1: Div table ─── */
function Table1() {
  return (
    <div className="tt-preview tt-step1">
      <div className="tt-div-table">
        <div className="tt-div-row tt-div-header">
          <div className="tt-div-cell">Naam</div>
          <div className="tt-div-cell">E-mail</div>
          <div className="tt-div-cell">Rol</div>
          <div className="tt-div-cell">Status</div>
        </div>
        {data.map((r) => (
          <div className="tt-div-row" key={r.naam}>
            <div className="tt-div-cell">{r.naam}</div>
            <div className="tt-div-cell">{r.email}</div>
            <div className="tt-div-cell">{r.rol}</div>
            <div className="tt-div-cell">{r.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Code1() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Geen tabel-semantiek -->'}</span>{'\n\n'}
        <span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"table"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"row header"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"cell"</span><span className="code-tag">{'>'}</span>Naam<span className="code-tag">{'</div>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"cell"</span><span className="code-tag">{'>'}</span>E-mail<span className="code-tag">{'</div>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"cell"</span><span className="code-tag">{'>'}</span>Rol<span className="code-tag">{'</div>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"cell"</span><span className="code-tag">{'>'}</span>Status<span className="code-tag">{'</div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'</div>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"row"</span><span className="code-tag">{'>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<div'}</span> <span className="code-attr">class</span>=<span className="code-value">"cell"</span><span className="code-tag">{'>'}</span>Jan de Vries<span className="code-tag">{'</div>'}</span>{'\n'}
        {'    '}...{'\n'}
        {'  '}<span className="code-tag">{'</div>'}</span>{'\n'}
        <span className="code-tag">{'</div>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- ❌ Schermlezer ziet geen tabel'}</span>{'\n'}
        <span className="code-comment">{'     ❌ Geen kolom/rij-relaties'}</span>{'\n'}
        <span className="code-comment">{'     ❌ Pijltoetsnavigatie werkt niet -->'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 2: Real table ─── */
function Table2() {
  return (
    <div className="tt-preview tt-step2">
      <table>
        <tr>
          <td><strong>Naam</strong></td>
          <td><strong>E-mail</strong></td>
          <td><strong>Rol</strong></td>
          <td><strong>Status</strong></td>
        </tr>
        {data.map((r) => (
          <tr key={r.naam}>
            <td>{r.naam}</td>
            <td>{r.email}</td>
            <td>{r.rol}</td>
            <td>{r.status}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

function Code2() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Echte tabel, maar zonder headers -->'}</span>{'\n\n'}
        <span className="code-new"><span className="code-tag">{'<table>'}</span></span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<tr>'}</span></span>{'\n'}
        {'    '}<span className="code-tag">{'<td>'}</span><span className="code-tag">{'<strong>'}</span>Naam<span className="code-tag">{'</strong>'}</span><span className="code-tag">{'</td>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<td>'}</span><span className="code-tag">{'<strong>'}</span>E-mail<span className="code-tag">{'</strong>'}</span><span className="code-tag">{'</td>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<td>'}</span><span className="code-tag">{'<strong>'}</span>Rol<span className="code-tag">{'</strong>'}</span><span className="code-tag">{'</td>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<td>'}</span><span className="code-tag">{'<strong>'}</span>Status<span className="code-tag">{'</strong>'}</span><span className="code-tag">{'</td>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'</tr>'}</span></span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<tr>'}</span></span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<td>'}</span></span>Jan de Vries<span className="code-new"><span className="code-tag">{'</td>'}</span></span>{'\n'}
        {'    '}...{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'</tr>'}</span></span>{'\n'}
        <span className="code-new"><span className="code-tag">{'</table>'}</span></span>{'\n\n'}
        <span className="code-comment">{'<!-- ✓ Schermlezer herkent tabel'}</span>{'\n'}
        <span className="code-comment">{'     ❌ Maar weet niet wat de kolommen zijn'}</span>{'\n'}
        <span className="code-comment">{'     → <td> met <strong> is geen header -->'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 3: th + scope ─── */
function Table3() {
  return (
    <div className="tt-preview tt-step3">
      <table>
        <tr>
          <th scope="col">Naam</th>
          <th scope="col">E-mail</th>
          <th scope="col">Rol</th>
          <th scope="col">Status</th>
        </tr>
        {data.map((r) => (
          <tr key={r.naam}>
            <td>{r.naam}</td>
            <td>{r.email}</td>
            <td>{r.rol}</td>
            <td>{r.status}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

function Code3() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-comment">{'<!-- Headers met scope -->'}</span>{'\n\n'}
        <span className="code-tag">{'<table>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<tr>'}</span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<th'}</span> <span className="code-attr">scope</span>=<span className="code-value">"col"</span><span className="code-tag">{'>'}</span>Naam<span className="code-tag">{'</th>'}</span></span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<th'}</span> <span className="code-attr">scope</span>=<span className="code-value">"col"</span><span className="code-tag">{'>'}</span>E-mail<span className="code-tag">{'</th>'}</span></span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<th'}</span> <span className="code-attr">scope</span>=<span className="code-value">"col"</span><span className="code-tag">{'>'}</span>Rol<span className="code-tag">{'</th>'}</span></span>{'\n'}
        {'    '}<span className="code-new"><span className="code-tag">{'<th'}</span> <span className="code-attr">scope</span>=<span className="code-value">"col"</span><span className="code-tag">{'>'}</span>Status<span className="code-tag">{'</th>'}</span></span>{'\n'}
        {'  '}<span className="code-tag">{'</tr>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'<tr>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<td>'}</span>Jan de Vries<span className="code-tag">{'</td>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<td>'}</span>jan@voorbeeld.nl<span className="code-tag">{'</td>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<td>'}</span>Beheerder<span className="code-tag">{'</td>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'<td>'}</span>Actief<span className="code-tag">{'</td>'}</span>{'\n'}
        {'  '}<span className="code-tag">{'</tr>'}</span>{'\n'}
        <span className="code-tag">{'</table>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- scope="col" koppelt de header'}</span>{'\n'}
        <span className="code-comment">{'     aan alle cellen in die kolom.'}</span>{'\n'}
        <span className="code-comment">{'     Nu hoort de schermlezer:'}</span>{'\n'}
        <span className="code-comment">{'     "Rol: Beheerder" i.p.v. "Beheerder" -->'}</span>
      </pre>
    </div>
  );
}

/* ─── STEP 4: Caption + thead/tbody ─── */
function Table4() {
  return (
    <div className="tt-preview tt-step4">
      <table>
        <caption>Teamleden overzicht</caption>
        <thead>
          <tr>
            <th scope="col">Naam</th>
            <th scope="col">E-mail</th>
            <th scope="col">Rol</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.naam}>
              <td>{r.naam}</td>
              <td>{r.email}</td>
              <td>{r.rol}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Code4() {
  return (
    <div className="ft-code">
      <pre>
        <span className="code-tag">{'<table>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<caption>'}</span>Teamleden overzicht<span className="code-tag">{'</caption>'}</span></span>{'\n\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<thead>'}</span></span>{'\n'}
        {'    '}<span className="code-tag">{'<tr>'}</span>{'\n'}
        {'      '}<span className="code-tag">{'<th'}</span> <span className="code-attr">scope</span>=<span className="code-value">"col"</span><span className="code-tag">{'>'}</span>Naam<span className="code-tag">{'</th>'}</span>{'\n'}
        {'      '}<span className="code-tag">{'<th'}</span> <span className="code-attr">scope</span>=<span className="code-value">"col"</span><span className="code-tag">{'>'}</span>E-mail<span className="code-tag">{'</th>'}</span>{'\n'}
        {'      '}<span className="code-tag">{'<th'}</span> <span className="code-attr">scope</span>=<span className="code-value">"col"</span><span className="code-tag">{'>'}</span>Rol<span className="code-tag">{'</th>'}</span>{'\n'}
        {'      '}<span className="code-tag">{'<th'}</span> <span className="code-attr">scope</span>=<span className="code-value">"col"</span><span className="code-tag">{'>'}</span>Status<span className="code-tag">{'</th>'}</span>{'\n'}
        {'    '}<span className="code-tag">{'</tr>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'</thead>'}</span></span>{'\n\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'<tbody>'}</span></span>{'\n'}
        {'    '}<span className="code-tag">{'<tr>'}</span>{'\n'}
        {'      '}<span className="code-tag">{'<td>'}</span>Jan de Vries<span className="code-tag">{'</td>'}</span>{'\n'}
        {'      '}...{'\n'}
        {'    '}<span className="code-tag">{'</tr>'}</span>{'\n'}
        {'  '}<span className="code-new"><span className="code-tag">{'</tbody>'}</span></span>{'\n'}
        <span className="code-tag">{'</table>'}</span>{'\n\n'}
        <span className="code-comment">{'<!-- <caption> is de titel van de tabel —'}</span>{'\n'}
        <span className="code-comment">{'     wordt als eerste voorgelezen.'}</span>{'\n'}
        <span className="code-comment">{'     <thead>/<tbody> geven extra structuur. -->'}</span>
      </pre>
    </div>
  );
}

const tableComponents = [Table1, Table2, Table3, Table4];
const codeComponents = [Code1, Code2, Code3, Code4];

export default function TableTutorial() {
  const [current, setCurrent] = useState(0);
  const step = steps[current];
  const TableView = tableComponents[current];
  const CodeView = codeComponents[current];

  return (
    <div className="table-tutorial form-tutorial">
      <div className="ft-slide">
        <div className="ft-columns">
          <div className="ft-col">
            <h2 className="ft-col-label">Voorbeeld</h2>
            <TableView />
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
