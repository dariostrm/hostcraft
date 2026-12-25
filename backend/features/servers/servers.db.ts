import { db } from "../../shared/db.ts";
import { DEFAULT_PROPERTIES, type ServerProperties } from "./serverProperties.ts";

type ServerRow = {
    id: number,
    name: string,
    type: string,
    version: string,
    memory_mb: number,
    port: number
    properties: string
}

export type Server = {
    id: number,
    name: string,
    type: string,
    version: string,
    memoryMb: number,
    port: number,
    properties: ServerProperties
}

export function getServers(): Server[] {
    const rows = db.prepare('SELECT * FROM servers').all() as unknown as ServerRow[];
    return rows.map(row => { return {
        id: row.id,
        name: row.name,
        type: row.type,
        version: row.version,
        memoryMb: row.memory_mb,
        port: row.port,
        properties: { ...DEFAULT_PROPERTIES, ...JSON.parse(row.properties) }
    }})
}