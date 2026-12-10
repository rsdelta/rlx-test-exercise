import {describe, expect, test} from 'vitest';
import {canSendMessage} from '../../src/chat/chatSelectors';

describe('message validation', () => {
  test.each(['', ' ', '\t\r\n', '\u00a0'])('rejects blank input (%j)', (text) => {
    expect(canSendMessage(text)).toBe(false);
  });

  test.each(['a', '0', ' a ', 'hello@example.com', '"quoted" {text}'])('accepts nonblank input (%j)', (text) => {
    expect(canSendMessage(text)).toBe(true);
  });
});
