import React from 'react';
import './SemanticHTML.css';

export default function SemanticHTML() {
  return (
    <div className="semantic-page">
      <h1>Semantic HTML</h1>

      <div className="code-editor">
        <div className="editor-bar">
          <span className="editor-dot red"></span>
          <span className="editor-dot yellow"></span>
          <span className="editor-dot green"></span>
          <span className="editor-filename">index.html</span>
        </div>
        <pre className="editor-code">
<span className="line-num"> 1</span>  <span className="tag">&lt;header&gt;</span>{'\n'}
<span className="line-num"> 2</span>    <span className="tag">&lt;h1&gt;</span><span className="text">Mijn Website</span><span className="tag">&lt;/h1&gt;</span>{'\n'}
<span className="line-num"> 3</span>  <span className="tag">&lt;/header&gt;</span>{'\n'}
<span className="line-num"> 4</span>{'\n'}
<span className="line-num"> 5</span>  <span className="tag">&lt;main&gt;</span>{'\n'}
<span className="line-num"> 6</span>    <span className="tag">&lt;section&gt;</span>{'\n'}
<span className="line-num"> 7</span>      <span className="tag">&lt;h2&gt;</span><span className="text">Over ons</span><span className="tag">&lt;/h2&gt;</span>{'\n'}
<span className="line-num"> 8</span>      <span className="tag">&lt;p&gt;</span><span className="text">Wij maken websites toegankelijk.</span><span className="tag">&lt;/p&gt;</span>{'\n'}
<span className="line-num"> 9</span>    <span className="tag">&lt;/section&gt;</span>{'\n'}
<span className="line-num">10</span>  <span className="tag">&lt;/main&gt;</span>
        </pre>
      </div>
    </div>
  );
}
