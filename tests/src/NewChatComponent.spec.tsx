import {act} from 'react';
import {createRoot, type Root} from 'react-dom/client';
import {afterEach, beforeEach, describe, expect, test} from 'vitest';
import {NewChatComponent} from '../../src/chat/NewChatComponent';

(globalThis as typeof globalThis & {IS_REACT_ACT_ENVIRONMENT: boolean}).IS_REACT_ACT_ENVIRONMENT = true;

describe('desktop chat', () => {
  let container: HTMLDivElement;
  let root: Root;
  beforeEach(() => {
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    act(() => root.render(<NewChatComponent />));
  });
  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });
  const input = () => container.querySelector<HTMLInputElement>('input')!;
  const button = (label: string) => Array.from(container.querySelectorAll('button'))
    .find((element) => element.textContent === label)!;
  const type = (text: string) => {
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input(), text);
      input().dispatchEvent(new Event('input', {bubbles: true}));
    });
  };
  const submit = () => act(() => {
    container.querySelector('form')!.dispatchEvent(new Event('submit', {bubbles: true, cancelable: true}));
  });
  test('appends a local message with the player name and clears the input', () => {
    type('  Hello everyone!  ');
    submit();
    const messages = container.querySelectorAll('li');
    expect(messages).toHaveLength(4);
    expect(messages[3].querySelector('strong')!.textContent).toBe('You');
    expect(messages[3].querySelector('p')!.textContent).toBe('Hello everyone!');
    expect(input().value).toBe('');
  });
  test('rejects whitespace even when the form is submitted directly', () => {
    type('   ');
    expect(button('Send').disabled).toBe(true);
    submit();
    expect(container.querySelectorAll('li')).toHaveLength(3);
  });
  test('hides and reopens the panel while retaining messages, draft and font preference', () => {
    type('A new message');
    submit();
    type('Unsent draft');
    act(() => button('Larger text').click());
    act(() => button('Close chat').click());
    expect(container.querySelector<HTMLElement>('#chat-panel')!.hidden).toBe(true);
    expect(document.activeElement).toBe(button('Open chat'));
    act(() => button('Open chat').click());
    expect(container.querySelector<HTMLElement>('#chat-panel')!.hidden).toBe(false);
    expect(container.querySelectorAll('li')).toHaveLength(4);
    expect(input().value).toBe('Unsent draft');
    expect(button('Smaller text').getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(input());
  });
  test('renders user content as text', () => {
    type('<img src=x onerror=alert(1)>');
    submit();
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('ol')!.textContent).toContain('<img src=x onerror=alert(1)>');
  });
});
