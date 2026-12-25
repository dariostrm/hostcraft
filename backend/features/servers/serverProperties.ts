export type ServerProperties = {
  motd: string;
  difficulty: 'peaceful' | 'easy' | 'normal' | 'hard';
  maxPlayers: number;
  // more properties can be added here then, as needed
};

export const DEFAULT_PROPERTIES: ServerProperties = {
  motd: 'A HostCraft server',
  difficulty: 'easy',
  maxPlayers: 20,
};