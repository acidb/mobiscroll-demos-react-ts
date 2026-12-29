To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/popup/mobile-desktop-display#).

## Demo description

The popup has six built-in display modes that can be controlled through the `display` option:

- `top` - popup that slides down from the top
- `bottom` - popup that slides up from the bottom
- `left` - full-height side panel that slides in from the left
- `right` - full-height side panel that slides in from the right
- `center` - popup that shows up in the middle with a pop animation
- `anchored` - popup that shows up anchored to an input or any dom element

A `left` or `right` panel shows on top of the page content and takes its width from its content or the `width` option.

Without `display`, the popup opens in the center.

- **Want to see how to set up responsiveness?** [Check out this example →](https://demo.mobiscroll.com/react/popup/responsive#)

## Related demos

- [Check out this example →](https://demo.mobiscroll.com/react/popup/responsive#)

## Implementation instructions

- The demo has six separate popups, one for each `display` value: `'top'` (slides down from the top edge), `'bottom'` (slides up from the bottom edge), `'left'` and `'right'` (full-height side panels that slide in from that edge, from 6.4.0), `'center'` (pops up centered with a scale/fade animation), and `'anchored'` (positions relative to a DOM element rather than the viewport).
- A `'left'` or `'right'` panel takes its width from its content, or from `width`, capped by `maxWidth` (600px if it isn't set) and the viewport. On a screen narrower than its width it takes the full width. `height` and `maxHeight` don't apply. It shows on top of the page and doesn't push the content aside.
- Set `display` on each popup, as the demo does. Without it, a popup opens in the center.
- Put the content (the logo, the heading, and the text) between the tags of the `Popup` component.
- `display: 'anchored'` requires an `anchor` (a DOM element) to position against. Without it, the popup has nothing to attach to. The other modes need none.
- `anchor` is the DOM element of the button. Keep it in state: get the button with a `ref`, and set the state to `buttonRef.current.nativeElement` in its `onClick`, before the popup opens.
- Each popup has its own open state in `useState`, passed as `isOpen`. The `onClick` of its button sets it to `true`, and `onClose` sets it back to `false`: a popup doesn't close by itself while `isOpen` is `true`.
- `buttons: ['cancel', 'ok']` shows the two predefined buttons at the bottom of every popup in this demo. Without `buttons`, a popup has none. A side panel can fill the whole screen of a small phone. Then nothing is left outside to tap, and it needs a button that closes it.
- `touchUi` chooses between the touch-optimized (`true`) and the pointer-optimized (`false`) look, independent of `display`. With `touchUi: true`, the anchored popup darkens the page too, and the top and bottom popups are closer to the edge. The default, `'auto'`, follows the device.
- The demo doesn't set `touchUi`, so the default applies.
- **Also possible, not in this demo: `display: 'inline'`.** It shows the content of the popup directly on the page. It isn't opened or closed.

## What this demo shows

- Six popups demonstrate the display modes, each opened by its own button: `Try anchored display mode`, `Try top display mode`, and so on, under the title `Try different display modes`.
- **Anchored popup** Opens next to its button, below it if there is enough space, with an arrow that points at the button.
- **Top popup** Opens as a modal that slides down from the top of the viewport.
- **Center popup** Opens in the middle of the viewport with a pop animation.
- **Bottom popup** Opens as a modal that slides up from the bottom of the viewport.
- **Left and right popups** Open as full-height side panels that slide in from the left or right edge of the viewport, on top of the page content.
- **Custom content** Each popup contains a logo, the heading `Welcome to our website!`, and a line of text.
- **Button actions** Each popup has a gray `Cancel` and a blue `Ok` button. Both close it, and so do a click outside and the Esc key.
- **Visual separation** A shadow and a modal overlay, which darkens the page, separate the popup from the underlying content. With a mouse, the anchored popup doesn't darken the page.

## Best for

- **Anchored popups** Contextual information or actions that need to remain visually connected to an input or another page element.
- **Top popups** Messages and prompts that should enter from the top of the viewport.
- **Center popups** Confirmations and focused messages that need a prominent position in the viewport.
- **Bottom popups** Mobile-friendly prompts and actions that should enter from the bottom of the viewport.
- **Left and right popups** Side panels, such as an editor, filters or details, that keep the page visible behind them.
