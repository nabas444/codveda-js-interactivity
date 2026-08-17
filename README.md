# Ember & Origin — Interactive UI Components (Vanilla JS)

**Codveda Web Development Internship — Task 1.2**

A one-page site for a small-batch coffee roastery, built to demonstrate three
interactive components — a dropdown, a modal, and a validated form — using
plain HTML5, CSS3, and vanilla JavaScript (ES6+). No framework, no library.

Rather than three unrelated demo blocks stacked top to bottom, each component
does a real job on the page:

| Component | Where it lives | Why it's there |
|---|---|---|
| **Dropdown** | `Account` menu in the site header | The one place a returning customer actually looks for order history or their subscription |
| **Modal** | "Join the Roast Club" — opened from the hero CTA *and* the limited-drop banner | A low-commitment next step for a visitor who isn't ready to buy yet; reused from two different real moments on the page |
| **Form** | "Wholesale & events" section | A genuinely different job from the modal: someone requesting bulk orders or event coffee needs to say more than an email address |

## Project structure

```
js-interactivity/
├── index.html
├── css/styles.css
├── js/
│   ├── dropdown.js        (account menu: toggle, outside-click, Escape)
│   ├── modal.js            (open/close, focus trap, scroll lock, multi-trigger)
│   ├── formValidation.js   (live validation for the wholesale form)
│   └── main.js              (wires everything up, loaded with defer)
└── README.md
```

## How each requirement is met

**Dropdown menu**
- `classList.toggle`-style open/close on click, driven from `dropdown.js`
- Closes on outside click via a `document` click listener and `.contains()`
- Keyboard accessible: Enter/Space toggles, Escape closes and returns focus to the toggle

**Modal dialog**
- Opened by any element with `[data-modal-open]` — currently the hero CTA and the limited-drop CTA — closed by the close icon, backdrop click, or Escape
- Focus moves to the first focusable element inside the modal on open, and back to whichever button opened it on close
- Tab is trapped inside the modal while it's open; the backdrop dims the page and blocks background scroll

**Form with validation**
- Fields: name, email, message, and a required "agree to be contacted" checkbox
- Real-time feedback on `input`/`blur` — errors never appear before a field has been touched
- Regex-based email check, empty-field checks, and a minimum length on the message field
- Submit stays disabled until every field is valid; on submit, a success message replaces the form with no page reload

## Non-functional requirements

- No inline `onclick=` handlers anywhere — every binding goes through `addEventListener`
- All four script tags are loaded with `defer`
- Each component is a small, single-purpose file (`dropdown.js`, `modal.js`, `formValidation.js`), wired together by `main.js`
- If JavaScript fails to load, the page is still readable: nav links work, the form is visible (submit is disabled by default via the `disabled` attribute, which is the one JS-dependent piece of graceful degradation worth noting when testing)

## Testing this locally

1. Open `index.html` directly in a browser, or serve the folder with any static server.
2. **Dropdown**: click `Account` in the header. Click elsewhere on the page to confirm it closes. Reopen it and press `Escape`.
3. **Modal**: click "Join the Roast Club" in the hero, confirm focus lands inside the dialog, close it with the `×`, then reopen from "Notify me when it's live" in the limited-drop banner — confirm focus returns to *that* button afterward. Try closing with a backdrop click and with `Escape`.
4. **Form**: scroll to "Wholesale & events." Submit stays disabled. Type an invalid email and tab out — see the inline error. Fill every field correctly and check the box — submit becomes enabled. Submit and confirm the success message replaces the form without a reload.
5. Tab through the entire page using only the keyboard to confirm nothing is unreachable or untrappable.

## Submission

Per the internship guidelines: push to a public GitHub repository named
`codveda-js-interactivity`, record a short walkthrough video of the three
interactions, and share it on LinkedIn tagging **@Codveda** with
`#CodvedaJourney #CodvedaExperience #FutureWithCodveda`.
