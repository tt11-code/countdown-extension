# Minimalist Birthday & Milestone Countdown

This Manifest V3 extension opens the Google homepage in new tabs and adds your
birthday and milestone countdowns above the logo. Chrome does not let extensions
modify its built-in New Tab page, so Chrome's shortcuts and theme are not shown,
and new tabs need an internet connection.

Countdown data stays in `chrome.storage.local` under `countdownData`, and the
extension sends it nowhere. Countdowns are drawn inside the Google page, so that
page is technically able to read the displayed text.

## Daily inspiration

The birthday countdown shows one achievement by someone who was your current age,
linked to its Wikipedia source. It changes daily and can be turned off in the
popup. The facts are bundled in `inspirations.js`, so nothing is looked up or sent
anywhere. They cover ages 16 to 40. Ages are calculated from the birth and event
dates stored with each fact.

## Load locally

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select this folder.
4. Configure countdowns from the toolbar popup.
5. Reload the extension after changing files and open a fresh New Tab.

Dates and optional times use the computer's local timezone. Date-only
milestones use local midnight. February 29 birthdays are observed on February
28 during non-leap years. Countdown values update every second. Arrived
milestones are hidden from the next day but stay in the popup.

Run the date logic check with `node countdown.test.js`.
