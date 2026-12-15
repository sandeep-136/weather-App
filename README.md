# Weather App

A single page that looks up the current weather for a city you type: temperature, a short description and the weather icon, from the OpenWeatherMap current-weather endpoint.

## Add your own API key

`script.js` ships with a placeholder, not a key:

```js
let apiKey = "YOUR_OPENWEATHERMAP_API_KEY"; // put your own free key here
```

Put a free OpenWeatherMap key in that line and the page works. An earlier key was committed to this repository in March; it has been replaced here, but it remains in the old commits and should be treated as public. Revoking it in the OpenWeatherMap account is the real fix.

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
