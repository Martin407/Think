-- Users table for tenant isolation
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    github_token_encrypted TEXT,
    settings JSON
);

-- Slack mappings for auto-routing Slack IDs to System Users
CREATE TABLE IF NOT EXISTS slack_mappings (
    slack_user_id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    slack_workspace_id TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Custom MCP server configurations for each user
CREATE TABLE IF NOT EXISTS mcp_servers (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    auth_header_encrypted TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Shared Skills Library for the agents to retrieve code snippets
CREATE TABLE IF NOT EXISTS skills_library (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
