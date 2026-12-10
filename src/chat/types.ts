export interface ChatMessage {
  id: number;
  playerName: string;
  text: string;
}

export interface ChatState {
  messages: readonly ChatMessage[];
}
