import React, { useState } from "react";

interface MCPServer {
  name: string;
  url: string;
}

export const MCPDashboard: React.FC = () => {
  const [servers, setServers] = useState<MCPServer[]>([
    { name: "Local Tools", url: "http://localhost:3000/mcp" }
  ]);
  const [newName, setNewName] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newAuth, setNewAuth] = useState("");

  const handleAddServer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newUrl) return;

    // In a real implementation, this would post to the Worker API to save in D1
    setServers([...servers, { name: newName, url: newUrl }]);
    setNewName("");
    setNewUrl("");
    setNewAuth("");
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginTop: "20px" }}>
      <h3>MCP Server Configurations</h3>
      <ul>
        {servers.map((s, i) => (
          <li key={i}>
            <strong>{s.name}</strong> - {s.url}
          </li>
        ))}
      </ul>

      <form onSubmit={handleAddServer} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <input
          placeholder="Server Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          required
        />
        <input
          placeholder="URL"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          required
        />
        <input
          placeholder="Auth Header (Optional)"
          type="password"
          value={newAuth}
          onChange={(e) => setNewAuth(e.target.value)}
        />
        <button type="submit">Add Server</button>
      </form>
    </div>
  );
};
