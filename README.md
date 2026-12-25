# Minimalist Birthday & Milestone Countdown

This Manifest V3 extension opens the Google homepage in new tabs and adds your
birthday and milestone countdowns above the logo. Chrome does not let extensions
modify its built-in New Tab page, so Chrome's shortcuts and theme are not shown,
and new tabs need an internet connection.

Countdown data stays in `chrome.storage.local` under `countdownData`, and the
extension sends it nowhere. Countdowns are drawn inside the Google page, so scripts
on that page are technically able to read the displayed text. The birthday countdown
and the age it shows are enough to work out your full date of birth. Turn off the
birthday countdown in the popup if you do not want that.

## Daily inspiration

A card on the left shows something remarkable someone did at your current age, or,
every third day, at a younger age. It has a picture and a link to its source.
It changes daily, and the ↻ button moves on to another one in every open tab. In small
windows the card becomes a line under the birthday countdown. It can be turned off in
the popup.

The facts are in `inspirations.js` and the pictures in `images/`, so nothing is
looked up or sent anywhere. They cover ages 13 to 40. The comment at the top of
`inspirations.js` explains how to add a fact. Run the check below afterwards.

The pictures come from Wikimedia Commons and were resized. Each one keeps its own
licence, listed with its photographer and source in `inspirations.js`.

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
