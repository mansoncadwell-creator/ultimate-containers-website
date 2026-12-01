# Tawk.to and SMS Button Update

Updated: 30 November 2026

## Changes made

- Kept the existing Tawk.to property ID, embed URL, analytics script, and cookie-consent gate. When a visitor enables Live Chat, the existing Tawk.to loader still connects; `onBeforeLoad` and `onLoad` call Tawk's `hideWidget()` API so the vendor bubble stays hidden.
- Added one accessible, circular blue SMS button to each of the 13 public pages. It uses the exact destination `sms:+13262020106` and names the company number for screen readers.
- Added responsive styling for phone, tablet, and desktop sizes, keyboard focus, reduced motion, safe-area insets, and spacing above the cookie banner. No new dependency was added.
- Left existing page content, forms, navigation, WhatsApp links, and Tawk/analytics script tags in place.
- Nothing was published to the live website.

## Files modified

Public pages: `about.html`, `contact.html`, `containers.html`, `cookie-policy.html`, `faq.html`, `how-we-work.html`, `index.html`, `privacy-policy.html`, `returns-cancellation-policy.html`, `reviews.html`, `shipping-policy.html`, `terms-and-conditions.html`, and `why-choose-us.html`.

Shared files: `css/style.css`, `js/cookie-consent.js`, and `js/tawk.js`.

This report: `SMS-TAWK-UPDATE-REPORT.md`.

## Verification

- Checked all 13 public pages in a local browser preview: each had one SMS button, one Tawk loader, and one analytics script, with the exact SMS URI. No duplicate Tawk iframe appeared in the consent-off preview.
- Tested the button at 319 × 589, 375 × 812, 768 × 1024, and 1440 × 900. It remained visible, circular, and clear of the cookie notice. It measured 50 × 50 px on narrow phone widths and 54 × 54 px at tablet/desktop widths.
- Confirmed the consent gate in an isolated script check: Tawk did not load without Live Chat consent; with consent it requested the same Tawk embed URL and both hide callbacks invoked `hideWidget()`.
- Checked all 18 JavaScript files with Node syntax validation: no syntax errors. The local browser preview reported no JavaScript console errors while visiting the 13 public pages.
- Confirmed the anchor destination and screen-reader label. The preview did not launch a device messaging app, so SMS composition was not submitted or sent.

## Manual Tawk.to settings

For a dashboard-level fail-safe, log in to tawk.to, choose the website property, then open **Administration → Chat Widget → Widget Behavior → Visibility Settings**. Enable **Hide widget on load in desktop** and **Hide widget on load in mobile**. Tawk.to documents that visitor tracking continues while the widget is hidden. The site code also hides the widget through Tawk's JavaScript API callbacks.

For visitor alerts on iOS, open the tawk.to app and enable **You → App Settings → Notifications & Sounds → Visitor Visits**. Also allow notifications for tawk.to in iOS Settings and make sure Do Not Disturb/Focus is not suppressing alerts. On Android, enable **You → App Settings → Configure Alerts → Visitor visits** and allow tawk.to notifications in Android settings. These app and system settings control whether notifications arrive.

The current site keeps its existing privacy choice: Tawk.to loads only for visitors who enable **Live Chat**. Visitors who decline that optional category will not start a Tawk.to session, so they will not appear in Tawk visitor monitoring through this site.

Official references: [Tawk widget visibility and visitor tracking](https://help.tawk.to/article/change-how-the-widget-behaves-on-your-site), [Tawk JavaScript API](https://developer.tawk.to/jsapi/), [iOS notifications](https://help.tawk.to/article/how-to-manage-sounds-and-notifications-in-ios), and [Android notifications](https://help.tawk.to/article/enabling-notifications-on-android).
