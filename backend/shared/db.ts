import { DatabaseSync } from 'node:sqlite';

export const db = new DatabaseSync('app.db');

//PRAGMA is used for reading/setting database settings
db.exec('PRAGMA journal_mode = WAL'); //enable reading in parallel
db.exec('PRAGMA foreign_keys = ON'); //turn on foreign keys

db.exec(`
        CREATE TABLE IF NOT EXISTS servers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE NOT NULL CHECK (length(name) <= 100),
            type TEXT NOT NULL,
            version TEXT NOT NULL,
            port INTEGER NOT NULL UNIQUE CHECK (port >= 1024 AND port <= 65535),
            properties TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(properties)),
            memory_mb INTEGER NOT NULL CHECK (memory_mb >= 512)
        );
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS sessions (
            id TEXT PRIMARY KEY,
            user_id INTEGER NOT NULL,
            expires_at INTEGER NOT NULL, -- Unix Time (number of seconds since 1970-01-01)
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        ); 
        
        -- backups (should)


        -- permissions (could)
    `)