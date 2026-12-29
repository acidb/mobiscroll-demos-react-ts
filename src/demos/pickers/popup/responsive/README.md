To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/popup/responsive#).

## Demo description

The popup component adapts fluidly to its environment. There are times however when you would like to set the component up responsively.

Use the responsive option to configure the popup and change the options based on the viewport width. There are five predefined breakpoints:

- `xsmall` - min-width: 0px
- `small` - min-width: 576px
- `medium` - min-width: 768px
- `large` - min-width: 992px
- `xlarge` - min-width: 1200px
- use `custom` for setting a custom `breakpoint`

It is a good idea to adjust the `display` to tailor the UX. This allows you to have the popup **bottom-positioned on mobile devices**, **centered on tablets**, and **anchored to the button on larger screens** to enhance the user experience.

## Implementation instructions

- `responsive` is an object keyed by breakpoint name, each value an object of popup options (`display`, `anchor`, etc.) applied once the available width reaches that breakpoint's minimum width. That is the width of the window, or of the `context` element if it is set.
- Predefined breakpoint keys and their `min-width` thresholds: `xsmall` (0px), `small` (576px), `medium` (768px), `large` (992px), `xlarge` (1200px). The matching options apply from that width up to the next defined breakpoint.
- Any other key, such as `custom`, defines an arbitrary breakpoint. It needs a `breakpoint` (pixel width) property alongside the options to apply at that width, e.g. `custom: { breakpoint: 800, display: 'anchored' }`. It can be combined with the predefined keys in the same `responsive` object.
- In this demo: `xsmall: { display: 'bottom' }` (mobile — popup slides up from the bottom), `small: { display: 'center' }` (tablet — centered modal), and a `custom` entry with `breakpoint: 800` and `display: 'anchored'` (wider desktop — popup anchors to the trigger button).
- When the active breakpoint sets `display: 'anchored'`, an `anchor` must also be supplied, so the popup has an element to position against. The demo sets it inside the `custom` entry. It can also be a top-level option.
- `anchor` is the DOM element of the button. Keep it in state: get the button with a `ref`, and set the state to `buttonRef.current.nativeElement` in its `onClick`, before the popup opens.
- Options set via `responsive` override the popup's top-level options once their breakpoint is active. Options not overridden at a given breakpoint fall back to the top-level (or default) value, not to the entry of a smaller breakpoint.
- Put the content (the logo, the heading, and the text) between the tags of the `Popup` component.
- Pass the object to the `responsive` prop.
- Opening is declarative: keep the open state in `useState`, and pass it as `isOpen`. The `onClick` of the button sets it to `true`. `onClose` has to set it back to `false`: the popup doesn't close by itself while `isOpen` is `true`.
- `responsive` is evaluated again when the window is resized, also while the popup is open. Nothing has to be called or reopened for the options of the new breakpoint to take effect.

## What this demo shows

- A popup that opens from the `Open popup` button. Its display mode follows the width of the screen.
- **Small screen layout** Below `576px`, the popup opens at the bottom of the screen.
- **Medium screen layout** From `576px`, the popup opens as a centered modal.
- **Large screen layout** From `800px`, a custom breakpoint, the popup opens as a popover anchored to the button, with an arrow that points at it.
- **Closing** The popup has no buttons. A click outside and the Esc key close it.
- **Custom content** The popup contains a logo, the heading `Welcome to our website!`, and a line of text.
- **Visual separation** A shadow and a modal overlay, which darkens the page, separate the popup from the underlying content. With a mouse, the anchored popup doesn't darken the page.

## Best for

- **Cross-device workflows** Presenting the same popup content in layouts suited to phones, tablets, and desktop screens.
- **Touch-friendly interactions** Positioning popups at the bottom of small screens for easier access on touch devices.
- **Focused tablet experiences** Displaying popup content in a centered modal at medium viewport widths.
- **Contextual desktop actions** Anchoring a popover to its trigger on larger screens so the popup stays visually connected to the action that opened it.
- **Responsive applications** Changing popup display options at predefined or custom breakpoints without maintaining separate implementations for each screen size.
