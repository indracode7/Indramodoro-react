# indramodoro (React Native)

A minimalist Pomodoro timer: 25 min focus, 5 min short break, 15 min long break after 4 sessions.

![Indramodoro Flutter](indramodoro-react.png)

## How to run (first time, web)

### 1. Install Node.js

Skip this step if `node -v` already shows version 20 or higher. On Ubuntu / WSL:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install --lts
```

On other systems, download it from [nodejs.org](https://nodejs.org).

### 2. Install dependencies

From the project folder (the one with `package.json`):

```bash
npm install
```

Warnings about deprecated packages and vulnerabilities are normal. Do not run `npm audit fix --force`.

### 3. Add the web packages

Expo needs these to run in the browser:

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
```

### 4. Run

```bash
npx expo start --web
```

The first build takes a moment. When it finishes, open `http://localhost:8081` in your browser.

Press `r` in the terminal to reload, `Ctrl+C` to quit.

### Next times

Only step 4 is needed.

## Structure

- `src/PomodoroTimer.js`: timer logic
- `App.js`: UI
