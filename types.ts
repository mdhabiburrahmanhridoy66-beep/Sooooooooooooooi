
export enum Role {
  USER = 'user',
  SYSTEM = 'system',
  AI = 'ai'
}

export interface Message {
  id: string;
  role: Role;
  text: string;
  timestamp: number;
}

export interface SystemState {
  cpuUsage: number;
  memoryUsage: number;
  latency: number;
  encryptionStatus: 'ACTIVE' | 'BREACHED' | 'BYPASSING';
}
