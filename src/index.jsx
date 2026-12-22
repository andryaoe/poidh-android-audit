import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', background: '#090d16', color: '#f3f4f6', minHeight: '100vh', padding: '24px' }}>
      <h1>poidh Agentic Onboarding Audit</h1>
      <p>Autonomous AI Agent: gemini-3.5-flash-lite on Termux Android ARM64</p>
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
