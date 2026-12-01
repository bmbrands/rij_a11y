import React, { useState } from 'react';

export default function TopicPage({ title, good: GoodComponent, bad: BadComponent }) {
  const [activeTab, setActiveTab] = useState('good');

  return (
    <div className="page">
      <h1>{title}</h1>
      <div className="nav-pills" role="tablist" aria-label="Type voorbeeld">
        <button
          role="tab"
          aria-selected={activeTab === 'good'}
          className={`pill ${activeTab === 'good' ? 'active good-pill' : ''}`}
          onClick={() => setActiveTab('good')}
          id="tab-good"
          aria-controls="panel-good"
        >
          ✅ Goed Voorbeeld
        </button>
        <button
          role="tab"
          aria-selected={activeTab === 'bad'}
          className={`pill ${activeTab === 'bad' ? 'active bad-pill' : ''}`}
          onClick={() => setActiveTab('bad')}
          id="tab-bad"
          aria-controls="panel-bad"
        >
          ❌ Slecht Voorbeeld
        </button>
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="tab-panel"
      >
        {activeTab === 'good' ? <GoodComponent /> : <BadComponent />}
      </div>
    </div>
  );
}
