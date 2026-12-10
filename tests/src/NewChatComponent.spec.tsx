import {cleanup, render, screen, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {afterEach, describe, expect, test} from 'vitest';
import {NewChatComponent} from '../../src/chat/NewChatComponent';
import type {ChatMessage} from '../../src/chat/types';

afterEach(cleanup);

function setup(initialMessages: readonly ChatMessage[] = []) {
  const user = userEvent.setup();
  render(<NewChatComponent initialMessages={initialMessages} playerName="Test player" />);
  return {
    user,
    input: screen.getByRole<HTMLInputElement>('textbox', {name: 'Your message'}),
    send: screen.getByRole<HTMLButtonElement>('button', {name: /^Send$/}),
    messages: within(screen.getByRole('log', {name: 'Chat messages'})).getByRole('list'),
  };
}

describe('message submission', () => {
  test.each([
    {text: 'a', expected: 'a'},
    {text: '  Hello everyone!  ', expected: 'Hello everyone!'},
    {text: 'Quotes " and @names {are allowed}', expected: 'Quotes " and @names {are allowed}'},
  ])('sends "$text" without changing existing messages', async ({text, expected}) => {
    const existing = {id: 42, playerName: 'Another player', text: 'An existing message'};
    const {user, input, send, messages} = setup([existing]);

    await user.click(input);
    await user.paste(text);
    expect(send.disabled).toBe(false);
    await user.click(send);

    const items = within(messages).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(within(items[0]).getByText(existing.playerName)).toBeTruthy();
    expect(within(items[0]).getByText(existing.text)).toBeTruthy();
    expect(within(items[1]).getByText('Test player')).toBeTruthy();
    expect(within(items[1]).getByText(expected)).toBeTruthy();
    expect(input.value).toBe('');
    expect(send.disabled).toBe(true);
  });

  test.each(['', '   '])('does not send an empty or whitespace-only draft (%j)', async (text) => {
    const {user, input, send, messages} = setup();
    await user.click(input);
    if (text) await user.paste(text);

    expect(send.disabled).toBe(true);
    await user.click(send);
    await user.keyboard('{Enter}');

    expect(within(messages).queryAllByRole('listitem')).toHaveLength(0);
  });

  test('sends once with Enter and allows another message immediately', async () => {
    const {user, input, send, messages} = setup();
    await user.type(input, 'First message{Enter}');
    expect(within(messages).getAllByRole('listitem')).toHaveLength(1);
    expect(within(messages).getByText('First message')).toBeTruthy();
    expect(input.value).toBe('');

    await user.type(input, 'Second message');
    await user.click(send);
    expect(within(messages).getAllByRole('listitem')).toHaveLength(2);
    expect(within(messages).getByText('Second message')).toBeTruthy();
  });

  test('shows markup as literal message text', async () => {
    const {user, input, send, messages} = setup();
    const text = '<img src=x onerror=alert(1)>';
    await user.click(input);
    await user.paste(text);
    await user.click(send);

    expect(within(messages).getByText(text)).toBeTruthy();
    expect(messages.querySelector('img')).toBeNull();
  });
});

describe('panel controls', () => {
  test('clears existing and sent messages and allows sending afterward', async () => {
    const {user, input, messages} = setup([
      {id: 42, playerName: 'Another player', text: 'An existing message'},
    ]);
    await user.type(input, 'A sent message{Enter}');

    await user.click(screen.getByRole('button', {name: 'Clear chat'}));

    expect(within(messages).queryAllByRole('listitem')).toHaveLength(0);
    await user.type(input, 'A fresh message{Enter}');
    const items = within(messages).getAllByRole('listitem');
    expect(items).toHaveLength(1);
    expect(within(items[0]).getByText('A fresh message')).toBeTruthy();
  });

  test('closes and reopens by keyboard, retaining the sent message and draft', async () => {
    const {user, input} = setup();
    await user.type(input, 'Keep this message{Enter}');
    await user.type(input, 'Keep this draft');
    screen.getByRole('button', {name: 'Close chat'}).focus();
    await user.keyboard('{Enter}');

    expect(screen.queryByRole('region', {name: 'Chat'})).toBeNull();
    const reopen = screen.getByRole('button', {name: 'Open chat'});
    expect(document.activeElement).toBe(reopen);
    await user.keyboard('{Enter}');

    expect(screen.getByRole('region', {name: 'Chat'})).toBeTruthy();
    expect(within(screen.getByRole('list')).getByText('Keep this message')).toBeTruthy();
    expect(input.value).toBe('Keep this draft');
    expect(document.activeElement).toBe(input);
  });

  test('toggles the text-size preference both ways and retains it after reopening', async () => {
    const {user} = setup();
    const toggle = screen.getByRole('button', {name: 'Larger text', pressed: false});
    toggle.focus();
    await user.keyboard(' ');
    expect(screen.getByRole('button', {name: 'Smaller text', pressed: true})).toBe(toggle);
    await user.click(screen.getByRole('button', {name: 'Close chat'}));
    await user.click(screen.getByRole('button', {name: 'Open chat'}));
    expect(screen.getByRole('button', {name: 'Smaller text', pressed: true})).toBe(toggle);
    await user.click(toggle);
    expect(screen.getByRole('button', {name: 'Larger text', pressed: false})).toBe(toggle);
  });
});
