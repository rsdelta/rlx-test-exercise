import {useEffect, useRef} from 'react';
import type {ChatMessage} from './types';

export function ChatContent({messages}: {messages: readonly ChatMessage[]}) {
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const content = contentRef.current;
    if (content) content.scrollTop = content.scrollHeight;
  }, [messages]);

  return (
    <div ref={contentRef} className="chat-content" role="log" aria-label="Chat messages"
      aria-live="polite" aria-relevant="additions" tabIndex={0}>
      <ol className="chat-messages">
        {messages.map((message) => (
          <li className="chat-message" key={message.id}>
            <strong className="chat-player-name">{message.playerName}</strong>
            <p>{message.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
