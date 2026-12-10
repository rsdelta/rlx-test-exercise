import {useLayoutEffect, useRef, useState} from 'react';
import {ChatHeader} from './ChatHeader';
import {ChatContent} from './ChatContent';
import {ChatControls} from './ChatControls';
import {canSendMessage, getChatContentData} from './chatSelectors';
import {sampleMessages} from './sampleMessages';
import type {ChatMessage} from './types';

interface NewChatComponentProps {
  initialMessages?: readonly ChatMessage[];
  playerName?: string;
}

export function NewChatComponent({initialMessages = sampleMessages, playerName = 'You'}: NewChatComponentProps) {
  const [messages, setMessages] = useState<readonly ChatMessage[]>(initialMessages);
  const [text, setText] = useState('');
  const [open, setOpen] = useState(true);
  const [largeText, setLargeText] = useState(false);
  const nextId = useRef(Math.max(0, ...initialMessages.map((message) => message.id)) + 1);
  const panelRef = useRef<HTMLElement>(null);
  const reopenRef = useRef<HTMLButtonElement>(null);
  const previousOpen = useRef(open);
  const content = getChatContentData({messages});

  useLayoutEffect(() => {
    if (previousOpen.current !== open) {
      if (open) panelRef.current?.querySelector<HTMLInputElement>('input')?.focus();
      else reopenRef.current?.focus();
      previousOpen.current = open;
    }
  }, [open]);

  const sendMessage = () => {
    if (!canSendMessage(text)) return;
    const message = {id: nextId.current++, playerName, text: text.trim()};
    setMessages((current) => [...current, message]);
    setText('');
  };

  return (
    <div className="chat-template">
      <button ref={reopenRef} type="button" hidden={open} aria-controls="chat-panel"
        aria-expanded={open} onClick={() => setOpen(true)}>Open chat</button>
      <section ref={panelRef} id="chat-panel" aria-labelledby="chat-title" hidden={!open}
        className={`new-chat-component${largeText ? ' chat-large-text' : ''}`}>
        <ChatHeader largeText={largeText} onToggleFontSize={() => setLargeText((value) => !value)}
          onClear={() => setMessages([])} onClose={() => setOpen(false)} />
        <ChatContent messages={content.messages} />
        <ChatControls text={text} onTextChange={setText} onSend={sendMessage} />
      </section>
    </div>
  );
}
