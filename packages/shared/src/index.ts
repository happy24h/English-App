// Types dùng chung giữa apps/web (Next.js) và apps/api (NestJS).

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface UserDTO {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface VocabularyResponse {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
  topic: string;
  level: CefrLevel;
}

export interface HealthResponse {
  status: 'ok';
  service: string;
  timestamp: string;
}
