import React, { useEffect, useState, useRef } from "react";

interface LogEntry {
  type: "monologue" | "tool_execution";
  content?: string;
  tool?: string;
  status?: string;
  result?: string;
}

interface Props {
  sessionId: string;
}

export const ConsoleOutput: React.FC<Props> = ({ sessionId }) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // In a real implementation this would point to the deployed Cloudflare Worker URL
    const wsUrl = `ws://localhost:8787/agent/${sessionId}`;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log(`Connected to agent session: ${sessionId}`);
    };

    ws.onmessage = (event) => {
      try {
        const data: LogEntry = JSON.parse(event.data);
        setLogs((prev) => [...prev, data]);
      } catch (err) {
        console.error("Failed to parse agent message", err);
      }
    };

    ws.onclose = () => {
      console.log("Disconnected from agent session");
    };

    return () => {
      ws.close();
    };
  }, [sessionId]);

  const handleSendMessage = () => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send("Build me a new login page.");
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginTop: "20px", height: "400px", display: "flex", flexDirection: "column" }}>
      <h3>Agent Console (Session: {sessionId})</h3>
      <div style={{ flex: 1, overflowY: "auto", backgroundColor: "#1e1e1e", color: "#00ff00", padding: "10px", fontFamily: "monospace" }}>
        {logs.length === 0 && <div>Waiting for agent activity...</div>}
        {logs.map((log, index) => (
          <div key={index} style={{ marginBottom: "8px" }}>
            {log.type === "monologue" && <span>[THINKING] {log.content}</span>}
            {log.type === "tool_execution" && (
              <span style={{ color: "#00aaff" }}>
                [{log.tool?.toUpperCase()}] {log.status} {log.result ? `- ${log.result}` : ""}
              </span>
            )}
          </div>
        ))}
      </div>
      <button onClick={handleSendMessage} style={{ marginTop: "10px", padding: "10px" }}>
        Trigger Task: "Build me a new login page."
      </button>
    </div>
  );
};
