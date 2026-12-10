import type {ChatState} from './types';

// Plain selectors: no Redux, game-room state, or backend permissions.
export const getChatContentData = (state: ChatState) => ({messages: state.messages});
export const canSendMessage = (text: string): boolean => text.trim().length > 0;
