import React from 'react';
import './SemanticHTML.css';

export default function ScreenReaderHTML() {
  return (
    <div className="semantic-page" style={{ maxWidth: 900 }}>
      <h1>Screenreader HTML</h1>

      <div className="code-editor" style={{ marginBottom: '2rem' }}>
        <div className="editor-bar">
          <span className="editor-dot red"></span>
          <span className="editor-dot yellow"></span>
          <span className="editor-dot green"></span>
          <span className="editor-filename">versie-a.html</span>
        </div>
        <pre className="editor-code">
<span className="line-num"> 1</span>  <span className="tag">&lt;div&gt;</span>{'\n'}
<span className="line-num"> 2</span>    <span className="tag">&lt;img</span> <span className="attr">src</span>=<span className="text">"foto.jpg"</span> <span className="tag">/&gt;</span>{'\n'}
<span className="line-num"> 3</span>    <span className="tag">&lt;div&gt;</span><span className="text">Dierenarts worden</span><span className="tag">&lt;/div&gt;</span>{'\n'}
<span className="line-num"> 4</span>  <span className="tag">&lt;/div&gt;</span>{'\n'}
<span className="line-num"> 5</span>{'\n'}
<span className="line-num"> 6</span>  <span className="tag">&lt;div</span> <span className="attr">style</span>=<span className="text">"font-size:24px; font-weight:bold"</span><span className="tag">&gt;</span>{'\n'}
<span className="line-num"> 7</span>    <span className="text">Over de opleiding</span>{'\n'}
<span className="line-num"> 8</span>  <span className="tag">&lt;/div&gt;</span>{'\n'}
<span className="line-num"> 9</span>  <span className="tag">&lt;div&gt;</span>{'\n'}
<span className="line-num">10</span>    <span className="text">De opleiding duurt zes jaar...</span>{'\n'}
<span className="line-num">11</span>    <span className="tag">&lt;a</span> <span className="attr">href</span>=<span className="text">"..."</span><span className="tag">&gt;</span><span className="text">klik hier</span><span className="tag">&lt;/a&gt;</span>{'\n'}
<span className="line-num">12</span>  <span className="tag">&lt;/div&gt;</span>{'\n'}
<span className="line-num">13</span>{'\n'}
<span className="line-num">14</span>  <span className="tag">&lt;div</span> <span className="attr">style</span>=<span className="text">"font-size:20px; font-weight:bold"</span><span className="tag">&gt;</span>{'\n'}
<span className="line-num">15</span>    <span className="text">Wat leer je?</span>{'\n'}
<span className="line-num">16</span>  <span className="tag">&lt;/div&gt;</span>{'\n'}
<span className="line-num">17</span>{'\n'}
<span className="line-num">18</span>  <span className="tag">&lt;div</span> <span className="attr">class</span>=<span className="text">"card"</span><span className="tag">&gt;</span>{'\n'}
<span className="line-num">19</span>    <span className="tag">&lt;img</span> <span className="attr">src</span>=<span className="text">"koeien.jpg"</span> <span className="tag">/&gt;</span>{'\n'}
<span className="line-num">20</span>    <span className="tag">&lt;div&gt;</span><span className="text">Landbouwhuisdieren</span><span className="tag">&lt;/div&gt;</span>{'\n'}
<span className="line-num">21</span>    <span className="tag">&lt;div&gt;</span><span className="text">...verzorging van koeien </span><span className="tag">&lt;a</span> <span className="attr">href</span>=<span className="text">"..."</span><span className="tag">&gt;</span><span className="text">Klik hier</span><span className="tag">&lt;/a&gt;&lt;/div&gt;</span>{'\n'}
<span className="line-num">22</span>  <span className="tag">&lt;/div&gt;</span>{'\n'}
<span className="line-num">23</span>{'\n'}
<span className="line-num">24</span>  <span className="tag">&lt;div</span> <span className="attr">onclick</span>=<span className="text">"..."</span><span className="tag">&gt;</span><span className="text">Aanmelden</span><span className="tag">&lt;/div&gt;</span>
        </pre>
      </div>

      <div className="code-editor">
        <div className="editor-bar">
          <span className="editor-dot red"></span>
          <span className="editor-dot yellow"></span>
          <span className="editor-dot green"></span>
          <span className="editor-filename">versie-b.html</span>
        </div>
        <pre className="editor-code">
<span className="line-num"> 1</span>  <span className="tag">&lt;header&gt;</span>{'\n'}
<span className="line-num"> 2</span>    <span className="tag">&lt;img</span> <span className="attr">src</span>=<span className="text">"foto.jpg"</span> <span className="attr">alt</span>=<span className="text">"Dierenarts onderzoekt een hond"</span> <span className="tag">/&gt;</span>{'\n'}
<span className="line-num"> 3</span>    <span className="tag">&lt;h2&gt;</span><span className="text">Dierenarts worden</span><span className="tag">&lt;/h2&gt;</span>{'\n'}
<span className="line-num"> 4</span>  <span className="tag">&lt;/header&gt;</span>{'\n'}
<span className="line-num"> 5</span>{'\n'}
<span className="line-num"> 6</span>  <span className="tag">&lt;section&gt;</span>{'\n'}
<span className="line-num"> 7</span>    <span className="tag">&lt;h3&gt;</span><span className="text">Over de opleiding</span><span className="tag">&lt;/h3&gt;</span>{'\n'}
<span className="line-num"> 8</span>    <span className="tag">&lt;p&gt;</span>{'\n'}
<span className="line-num"> 9</span>      <span className="text">De opleiding duurt zes jaar...</span>{'\n'}
<span className="line-num">10</span>      <span className="tag">&lt;a</span> <span className="attr">href</span>=<span className="text">"..."</span><span className="tag">&gt;</span><span className="text">Faculteit Diergeneeskunde Utrecht</span><span className="tag">&lt;/a&gt;</span>{'\n'}
<span className="line-num">11</span>    <span className="tag">&lt;/p&gt;</span>{'\n'}
<span className="line-num">12</span>  <span className="tag">&lt;/section&gt;</span>{'\n'}
<span className="line-num">13</span>{'\n'}
<span className="line-num">14</span>  <span className="tag">&lt;section&gt;</span>{'\n'}
<span className="line-num">15</span>    <span className="tag">&lt;h3&gt;</span><span className="text">Wat leer je?</span><span className="tag">&lt;/h3&gt;</span>{'\n'}
<span className="line-num">16</span>    <span className="tag">&lt;article&gt;</span>{'\n'}
<span className="line-num">17</span>      <span className="tag">&lt;img</span> <span className="attr">src</span>=<span className="text">"koeien.jpg"</span> <span className="attr">alt</span>=<span className="text">"Koeien in een weiland"</span> <span className="tag">/&gt;</span>{'\n'}
<span className="line-num">18</span>      <span className="tag">&lt;h4&gt;</span><span className="text">Landbouwhuisdieren</span><span className="tag">&lt;/h4&gt;</span>{'\n'}
<span className="line-num">19</span>      <span className="tag">&lt;p&gt;</span><span className="text">...verzorging van koeien </span><span className="tag">&lt;a</span> <span className="attr">href</span>=<span className="text">"..."</span><span className="tag">&gt;</span><span className="text">Wageningen University</span><span className="tag">&lt;/a&gt;&lt;/p&gt;</span>{'\n'}
<span className="line-num">20</span>    <span className="tag">&lt;/article&gt;</span>{'\n'}
<span className="line-num">21</span>  <span className="tag">&lt;/section&gt;</span>{'\n'}
<span className="line-num">22</span>{'\n'}
<span className="line-num">23</span>  <span className="tag">&lt;button&gt;</span><span className="text">Aanmelden voor de opleiding</span><span className="tag">&lt;/button&gt;</span>
        </pre>
      </div>
    </div>
  );
}
