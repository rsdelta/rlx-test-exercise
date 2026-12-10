# Take-home exercise: Chat panel

## Chat panel implementation

Run `npm ci`, then `npm run dev`. Run `npm test` for interaction tests and
`npm run build` for TypeScript checking and a production build.

The standalone template adapts the header/content/controls structure of
`NewChatComponent` using React and native HTML controls. It has no Redux,
game-room, service-bus, or backend dependencies. `src/chat/chatSelectors.ts`
contains plain functions over local state. Sample messages are defined in
`src/chat/sampleMessages.ts`; sending appends a message locally without a
network request or simulated server reply.

Closing hides the panel and retains messages, the draft and the font-size
preference until reload. Focus moves to the reopen button on close and to
the input on reopen. Message text has two presets: 0.875rem and 1.125rem.
Clear chat removes all displayed messages; new messages can be sent afterward.
State is retained so closing the panel does not discard the conversation or
an unfinished message.
The message area is a labelled live log for polite screen-reader announcements
of new messages. The font-size toggle exposes its pressed state.

Styles are authored in `src/css/style.scss` and compiled by Vite using Sass.
Dimensions, spacing, borders and font sizes use rem units relative to the
browser's root font size; the root font size is not fixed.

The same panel adapts to narrow and wide screens. On narrow screens it fills
the available width, reduces outer spacing, and wraps the header buttons
with larger touch targets. Message height is capped relative to the viewport
and messages scroll within the panel. The optional Player tab is omitted.
Short viewports use a wider panel, reduced spacing and a viewport-height cap
so the message area shrinks while the header and composer stay visible.

Tests use isolated message fixtures rather than the demo messages. Validation
tests cover blank input, the one-character minimum and ordinary punctuation.
User-level interaction tests cover Send and Enter, repeated sending, disabled
Send behavior, close/reopen, retained state, keyboard focus, the text-size
toggle and rendering user input as text. No character allowlist or maximum
length is imposed by the assignment.

Verified the layout in headless Chrome at widths from 320 to 1280, including
portrait and landscape viewports, both message font sizes, a larger root font
size, and long messages. All 19 test cases and the production build pass.
Short-viewport checks include 787×332, 667×375, 568×320 and 844×390 at both
message text sizes and 100%/125% root text size, with the composer visible.
With more time, verify real-device touch and virtual-keyboard behavior.

AI assistance, the supplied prompts, review decisions and verification are
recorded in [AI_USAGE.md](AI_USAGE.md).

---

Build a small, responsive chat panel for a bingo game using the starter project in this directory. The goal is to understand how you approach a frontend problem, not to produce a finished chat service.

## Timebox

Please spend **no more than two hours** on the exercise, including tests and notes. If you run out of time, submit what you have and describe what remains. You may use AI tools.

You are responsible for reviewing and understanding any AI-generated code you submit. We value code that is clear, maintainable by other developers, and appropriate for the task. Be prepared to explain your implementation and how you checked AI-generated suggestions.

## Getting started

Use Node.js 20 or later and npm. From this directory:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm test` for the tests and `npm run build` for a type check and production build. The existing test is a small example of the test setup; it does not count as the required interaction test below.

The starter uses TypeScript, plain DOM APIs, CSS, Vite, and Vitest with jsdom. No UI framework or backend is needed. You may organize the code as you see fit. You can use CSS or SCSS; if you choose SCSS, add the necessary tooling and update the lockfile.

## Requirements

- Provide a close button that hides the panel and a way to reopen it. Decide whether state is retained after closing and explain your choice.
- Show a few locally defined sample chat messages, each with a player name and message.
- Provide a text input, a **Send** button, and a font-size toggle with two preset sizes. Sending a non-empty message adds it to the chat and clears the input. A message containing only whitespace must not be added.
- Make the panel usable on narrow and wide screens. Use semantic controls and support keyboard interaction.
- Write at least **one automated test for a meaningful interaction**, such as sending a message or closing the panel.

**Optional:** Add **Chat** and **Player** tabs. Selecting a tab shows its page; the Player page displays a short list of sample players.

Use local data only. There is no need to implement a server, persistence, real-time communication, moderation, or an emoji picker. A clear, functional interface is more important than polished artwork.

## Submission

Submit the project source and lockfile, excluding `node_modules` and build output. Add a short note to this README or a separate file covering:

- Your run instructions if they differ from those above.
- Key decisions and trade-offs, what you verified, and what you would improve with more time.
- If you used AI, the tools used and the **prompts you supplied**, including meaningful follow-up prompts. Record them in a text or Markdown file in the submission so we can discuss them in the interview. Do not include credentials or other sensitive information. If you did not use AI, say so.

## What we look for

We will consider correctness, structure and TypeScript usage, CSS and responsive behavior, accessibility, and how you verify your work. We value clear reasoning and appropriate trade-offs over feature count.

In the follow-up interview, be ready to walk through your solution, discuss your decisions and testing, and explain how you evaluated any AI-generated suggestions.
