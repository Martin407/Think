import { useState } from 'react';
import { ConsoleOutput } from './components/ConsoleOutput';
import { MCPDashboard } from './components/MCPDashboard';

function App() {
  const [sessionId, setSessionId] = useState<string>("session-" + Math.floor(Math.random() * 1000));

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>Cloudflare Background Agent</h1>
      <p>Tenant ID: user_123</p>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setSessionId("session-" + Math.floor(Math.random() * 1000))}>
          Start New Session
        </button>
      </div>

      <MCPDashboard />
      <ConsoleOutput sessionId={sessionId} />
    </div>
  );
}

export default App;
