# indramodoro (React Native)

Temporizador Pomodoro minimalista hecho con React Native + Expo. Sin librerías extra:
solo `expo`, `react` y `react-native`.

## Requisitos

- [Node.js](https://nodejs.org) 20 o superior
- La app **Expo Go** en tu celular (o un emulador de Android/iOS)

## Instalar y ejecutar

Estando dentro de esta carpeta:

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar
npm start
```

Escanea el código QR con Expo Go (Android) o con la cámara (iOS), o presiona `a` / `i`
en la terminal para abrir un emulador.

Si Expo Go te dice que la versión del SDK no coincide, alinea las versiones y vuelve a arrancar:

```bash
npx expo install expo@latest
npx expo install --fix
npm start
```

## Estructura

- `src/PomodoroTimer.js`: lógica (etapas, pausa, reinicio, cambio automático). Sin UI.
- `App.js`: la pantalla.
- `index.js`: punto de entrada.

## Cómo evita desincronizarse

Mientras corre, el temporizador guarda la hora exacta en la que termina la etapa y
el tiempo restante es siempre `hora de fin - hora actual`. El `setInterval` solo
sirve para refrescar la pantalla y detectar el fin; si un tick llega tarde, el
resultado sigue siendo correcto. Al pausar se guarda lo que faltaba, y al reanudar
se calcula una nueva hora de fin.
