// src/App.jsx
import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import './App.css';

function App() {
  const [input, setInput] = useState('');

  return (
    <div className="App">
      <h1>QR Code Generator</h1>
      <input
        type="text"
        placeholder="Enter text or URL"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div>
        {input && <QRCode value={input} />}
      </div>
    </div>
  );
}

export default App;
