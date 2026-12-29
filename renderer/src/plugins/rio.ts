import "@fontsource/google-sans-flex/latin-400.css";
import "@fontsource/google-sans-flex/latin-500.css";
import "@fontsource/google-sans-flex/latin-700.css";

import {
  mdiArrowLeft,
  mdiCalendar,
  mdiCheck,
  mdiChevronDown,
  mdiChevronLeft,
  mdiChevronRight,
  mdiClockOutline,
  mdiClose,
  mdiDotsVertical,
  mdiGestureSwipeVertical,
  mdiKeyboardOutline,
  mdiMagnify,
  mdiMenu,
  mdiMenuDown,
  mdiMenuOpen,
  mdiMenuRight,
  mdiPencil,
} from "@mdi/js";
import { createRio, type RioIcons } from "@rio-m3e/vue";

const svg = (path: string) => ({ type: "svg", path }) as const;

// The icons Rio's components draw on their own, as a select's arrow or the rail's menu button.
const icons: RioIcons = {
  aliases: {
    dropdown: svg(mdiMenuDown),
    previous: svg(mdiChevronLeft),
    next: svg(mdiChevronRight),
    edit: svg(mdiPencil),
    calendar: svg(mdiCalendar),
    keyboard: svg(mdiKeyboardOutline),
    clock: svg(mdiClockOutline),
    swipe: svg(mdiGestureSwipeVertical),
    remove: svg(mdiClose),
    menu: svg(mdiChevronDown),
    check: svg(mdiCheck),
    submenu: svg(mdiMenuRight),
    close: svg(mdiClose),
    "expand-rail": svg(mdiMenu),
    "collapse-rail": svg(mdiMenuOpen),
    more: svg(mdiDotsVertical),
    search: svg(mdiMagnify),
    back: svg(mdiArrowLeft),
  },
};

// The static type scale uses the weights 400, 500 and 700 only.
const typeface = '"Google Sans Flex", system-ui, sans-serif';

export const rio = createRio({
  theme: {
    /**
     * @todo Change this ugly default M3 baseline color to the primary color of the CUTE and LOVELY Nozomi Tachibana from Blue Archive.
     */
    sourceColor: "#6750a4",
    typefaces: { brand: typeface, plain: typeface },
  },
  utilities: true,
  reset: true,
  icons,
});
