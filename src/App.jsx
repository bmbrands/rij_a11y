import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TopicPage from './components/TopicPage';
import LegibilityGood from './pages/LegibilityGood';
import LegibilityBad from './pages/LegibilityBad';
import ResponsivenessGood from './pages/ResponsivenessGood';
import ResponsivenessBad from './pages/ResponsivenessBad';
import HeadingsGood from './pages/HeadingsGood';
import HeadingsBad from './pages/HeadingsBad';
import TableTutorial from './pages/TableTutorial';
import FormTutorial from './pages/FormTutorial';
import Doors from './pages/Doors';
import Links from './pages/Links';
import A11yIntro from './pages/A11yIntro';
import ScreenReader from './pages/ScreenReader';
import SemanticHTML from './pages/SemanticHTML';
import ScreenReaderHTML from './pages/ScreenReaderHTML';
import Color from './pages/Color';
import Extra from './pages/Extra';

function App() {
  return (
    <Router>
      <div className="app">
        <main className="main-content" id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/legibility" element={<TopicPage title="Leesbaarheid" good={LegibilityGood} bad={LegibilityBad} />} />
            <Route path="/responsiveness" element={<TopicPage title="Responsiviteit" good={ResponsivenessGood} bad={ResponsivenessBad} />} />
            <Route path="/headings" element={<TopicPage title="Headings & Structuur" good={HeadingsGood} bad={HeadingsBad} />} />
            <Route path="/kleur" element={<Color />} />
            <Route path="/tabel" element={<TableTutorial />} />
            <Route path="/formulier" element={<FormTutorial />} />
            <Route path="/doors" element={<Doors />} />
            <Route path="/links" element={<Links />} />
            <Route path="/a11y" element={<A11yIntro />} />
            <Route path="/screenreader" element={<ScreenReader />} />
            <Route path="/screenreader-html" element={<ScreenReaderHTML />} />
            <Route path="/semantic" element={<SemanticHTML />} />
            <Route path="/extra" element={<Extra />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
