interface ChatHeaderProps {
  largeText: boolean;
  onToggleFontSize: () => void;
  onClear: () => void;
  onClose: () => void;
}

export function ChatHeader({largeText, onToggleFontSize, onClear, onClose}: ChatHeaderProps) {
  return (
    <header className="chat-header">
      <div>
        <p className="chat-eyebrow">Bingo lounge</p>
        <h1 id="chat-title">Chat</h1>
      </div>
      <div className="chat-header-actions">
        <button type="button" aria-pressed={largeText} onClick={onToggleFontSize}>
          {largeText ? 'Smaller text' : 'Larger text'}
        </button>
        <button type="button" onClick={onClear}>Clear chat</button>
        <button type="button" onClick={onClose}>Close chat</button>
      </div>
    </header>
  );
}
