import React from 'react';
import './App.css';
import RedirectTracer from './components/RedirectTracer';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Wheregoes - Link Tester</h1>
        <p>Enter a URL to trace its redirect chain and final destination.</p>
      </header>
      <main>
        <RedirectTracer />
      </main>
    </div>
  );
}

export default App;