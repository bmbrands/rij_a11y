import React from 'react';
import './Extra.css';
import subtitleSrc from '../video/screenreader-demo.vtt';

export default function Extra() {
  return (
    <div className="extra-page">
      <h1>Extra</h1>

      <video className="extra-video" controls>
        <source src="https://badui.reasonstocreate.com/screenreader-demo.mp4" type="video/mp4" />
        <track src={subtitleSrc} kind="subtitles" srcLang="en" label="English" default />
      </video>
    </div>
  );
}
