# AI tools and prompts record

AI assistance was used to review the existing chat implementation, adapt it
into this project, write and revise code and tests, run checks, and prepare
the pull request. The candidate directed the work, reviewed the changes,
and edited the implementation during review.

## Tools used

- **OpenAI Codex in the Codex desktop app:** repository inspection, code and
  test generation, revisions from review feedback, documentation, and Git/PR
  operations. The work was performed in one continuing conversation.
- **Playwright browser tools:** desktop visual checks and screenshot
  inspection, plus browser interactions for sending with Enter, toggling text
  size, closing/reopening, focus restoration, and whitespace rejection.
- **Headless Google Chrome controlled through the Chrome DevTools Protocol
  from Python:** later narrow-screen, landscape and root-font scaling checks.
  This was used after the Playwright browser connection became unavailable;
  these later checks were not run through Playwright.
- **Vitest, Testing Library and user-event:** automated validation and
  interaction tests run by Codex. TypeScript and Vite were used for type
  checking, Sass compilation and production builds.
- **GitHub and npm metadata/advisory tools:** dependency review before
  implementation and pull-request management.

## Prompts supplied

The following are the implementation-related user prompts and meaningful
follow-ups, in chronological order. Original wording is retained, except
that the private absolute workspace path is replaced with `[local workspace]`
and the clipboard image is described rather than including its local path.
Unrelated conversation setup and the earlier security-only discussion are
omitted.

### 1. Working arrangement

> Got it. I wanted to fork the repo, but cloned the contents instead. I'll need you to help me out with integration and tests. You will do pull requests, I will review them

### 2. Review the existing chat against the assignment

> Repo copied to [local workspace]\rlx. You should have rights to create a branch for future PRs.
> I copied it on top of already working web project since it also has a chat that can be reused.
> I build and check the template, there is currently not ui or placement guidelines.
> Though the chat componend that ld-client uses already has a way to close-open it.
> Since this time we don't have BE, let's add mocked responses to the array of strings. Pushing new messages will simply add values to the chat.
>
> Now check ChatComponent.tsx and its children/related components (without gameroom parent) and confirm that it fits all requirements.

### 3. Standalone template and selectors

> There is no reason to use GenericButton. We can reuse NewChatComponent though. But no need to reuse mobile layout. Let's make it desktop only. Provide me with template for chat. I think we can also reuse chatSelectors without attaching it to redux

### 4. Review and revise the initial tests

> First thing I checked wasn't the code, but the tests. For a simple component, it expects to follow strict rules. Meaning if I will change sample message contents, then test will fail. Tests are necessary to make sure that fundamentals work. Realistically tests would check strings, allowed regex, expected button behaviour, expected string length, minimum string length. Some checks are fine like whitespace, but still written in scuffed expectation

### 5. Sass and scalable units

> Let's add sass support. It is more readable. Also what I forgot to mention, avoid using px in css. For scalable webapp, it's better to use rems

### 6. Candidate stylesheet cleanup

> I removed redundant css declaration and outline on click.

### 7. Simplify the message component

> I cleaned ChatContent.tsx of redundant labels that were added by you due to generic recommendations. Those are considered feature. We will leave that out of the test assignment. Simpler the better.

### 8. Review and publish the candidate's edits

> I applied the changes. Comment on them, push and update PR

### 9. Clear chat

> One last thing. Clear chat button. Also add test for it.

### 10. Final requirements review

> Check the final implementation against the assignment requirements

### 11. Correct the earlier desktop-only scope

> I checked myself. I missed an important thing. Apparently it should be mobile-friendly (narrow and wide screens)

### 12. Restore screen-reader semantics

> let's return aria- lables that I removed since they can be necessary for readers

### 13. Short landscape viewports

> we should scale the chat window for such cases (landscape)

This prompt included a screenshot of a **787 × 332** viewport where the
composer extended below the visible area.

### 14. AI-use documentation

> Review of this part done. Let's add the AI tools and prompts record required by the assignment.

Follow-up:

> you can also include that you used playwright for visual check

## How AI suggestions were reviewed

- The candidate reviewed the initial tests first and challenged their coupling
  to demo-message counts. Tests were revised to use isolated fixtures and
  user-level interactions through Testing Library and user-event.
- Suggested validation rules were checked against the assignment. Blank
  input is rejected; no unspecified character allowlist or maximum message
  length was introduced.
- The candidate simplified generated markup and styles. Tests were adjusted
  to the resulting behavior. Live-region semantics and toggle state were
  subsequently restored at the candidate's request.
- The initial desktop-only direction was corrected when the narrow/wide
  requirement was noticed. The candidate then supplied the landscape
  screenshot, leading to a height-aware layout correction.
- Code changes were committed to a branch and proposed through PR #1 for
  candidate review rather than merged automatically.

## Verification performed

- **19 automated test cases pass**, covering validation, sending by button
  and Enter, repeated sending, input clearing, literal text rendering,
  close/reopen, retained state, keyboard focus, font-size toggle state, and
  clearing messages followed by sending again.
- **`npm run build` passes:** TypeScript checking, Sass compilation and the
  Vite production build.
- **Playwright desktop checks** exercised the rendered interface at
  1280 × 800 and inspected screenshots and keyboard behavior.
- **Later headless Chrome layout checks** covered 787 × 332, 667 × 375,
  568 × 320, 844 × 390, 320 × 568, 375 × 667 and 1280 × 800, with both
  message font presets and 100%/125% root font sizing: 28 combinations.
  Checks included horizontal overflow, clipped controls and composer
  visibility in short landscape viewports. Long-message wrapping/scrolling
  and close/reopen behavior were also checked in the browser.

Browser emulation does not replace testing on physical phones. Real-device
touch, virtual keyboards and an actual screen-reader session were not
verified. These remain follow-up checks with more time.
