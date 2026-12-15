# Weather App

A single page that looks up the current weather for a city you type: temperature, a short description and the weather icon, from the OpenWeatherMap current-weather endpoint.

## How to run it

1. Get a free API key from [openweathermap.org](https://openweathermap.org/api).
2. Put your key in `script.js` where it reads `let apiKey = "..."`.
3. Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` and go to `http://localhost:8000`.

## Limits

- Current conditions only: no forecast, no hourly or daily view.
- Errors are not handled: an unknown city logs to the browser console and the page keeps the previous result.
- The key lives in the browser file, so anyone who opens the page can read it. A real deployment would proxy the request through a small server and keep the key there.
- No tests. This is an early project, kept as it was written.

A project by Sandeep Sagar
