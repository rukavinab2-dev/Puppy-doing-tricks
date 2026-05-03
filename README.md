* This project is a simple front-end web app. No build step required.

# Puppy-doing-tricks — Digital Clocks

A small web page that shows live digital clocks for multiple time zones. Users can add common time zones from a dropdown or enter an IANA timezone name.

How to use

1. Open index.html in a browser (double-click or serve with a static server).
2. Select a timezone from the list or type an IANA timezone (e.g. `America/Los_Angeles`) and click Add.
3. Each clock updates every second. Click the × button to remove a clock.

Notes

- The app uses the browser's Intl API (`toLocaleTimeString` / `toLocaleDateString`) with the `timeZone` option. Modern browsers support this for IANA tz names.
- If an invalid timezone is entered, the app will show an error for that entry.

License

This repository doesn't include a license file. Add one if you plan to reuse or publish the code.
