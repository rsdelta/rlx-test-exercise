import type {FormEvent} from 'react';
import {canSendMessage} from './chatSelectors';

interface ChatControlsProps {
  text: string;
  onTextChange: (text: string) => void;
  onSend: () => void;
}

export function ChatControls({text, onTextChange, onSend}: ChatControlsProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSend();
  };
  return (
    <form className="chat-controls" onSubmit={handleSubmit}>
      <label htmlFor="chat-message">Your message</label>
      <div className="chat-compose">
        <input id="chat-message" name="message" type="text" placeholder="Join the conversation"
          value={text} onChange={(event) => onTextChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && event.nativeEvent.isComposing) event.preventDefault();
          }} />
        <button type="submit" disabled={!canSendMessage(text)}>Send</button>
      </div>
    </form>
  );
}
