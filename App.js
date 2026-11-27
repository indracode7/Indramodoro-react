import React, { useSyncExternalStore } from 'react';
import { Platform, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';

import { PHASE, PomodoroTimer, SESSIONS_PER_CYCLE } from './src/PomodoroTimer';

const COLORS = {
  background: '#FAF7F2',
  text: '#2B2B2B',
  muted: '#7A756E',
  accent: '#C0392B',
  border: '#D9D4CC',
};

const timer = new PomodoroTimer();

function formatTime(ms) {
  // Se redondea hacia arriba: muestra 25:00 al inicio y 00:01 hasta terminar.
  const total = Math.ceil(ms / 1000);
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export default function App() {
  const state = useSyncExternalStore(timer.subscribe, timer.getSnapshot);
  const isFocus = state.phase === PHASE.FOCUS;
  const current = isFocus ? state.cycleSessions : null;
  const primaryLabel = state.running ? 'Pausar' : state.hasProgress ? 'Reanudar' : 'Iniciar';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <Text style={styles.title}>indramodoro</Text>

      <View style={styles.body}>
        <Text style={styles.phase}>{isFocus ? 'CONCENTRACIÓN' : 'DESCANSO'}</Text>
        <Text style={styles.time}>{formatTime(state.remainingMs)}</Text>

        <View style={styles.tomatoes}>
          {Array.from({ length: SESSIONS_PER_CYCLE }, (_, i) => {
            const done = i < state.cycleSessions;
            const isCurrent = i === current;
            return (
              <View key={i} style={styles.tomatoItem}>
                <Text style={[styles.tomato, { opacity: done || isCurrent ? 1 : 0.3 }]}>🍅</Text>
                <View style={[styles.dot, isCurrent && styles.dotActive]} />
              </View>
            );
          })}
        </View>
      </View>

      <Pressable
        onPress={timer.toggle}
        style={({ pressed }) => [styles.button, styles.primary, pressed && styles.pressed]}
      >
        <Text style={styles.primaryText}>{primaryLabel}</Text>
      </Pressable>

      <Pressable
        onPress={timer.reset}
        style={({ pressed }) => [styles.button, styles.secondary, pressed && styles.pressed]}
      >
        <Text style={styles.secondaryText}>Reiniciar</Text>
      </Pressable>

      <Text style={styles.counter}>Sesiones completadas: {state.totalCompleted}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 24 : 64,
    paddingBottom: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phase: {
    fontSize: 16,
    letterSpacing: 1,
    color: COLORS.muted,
  },
  time: {
    marginTop: 16,
    fontSize: 72,
    fontWeight: '600',
    color: COLORS.text,
    fontVariant: ['tabular-nums'],
  },
  tomatoes: {
    marginTop: 24,
    flexDirection: 'row',
  },
  tomatoItem: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  tomato: {
    fontSize: 32,
  },
  dot: {
    marginTop: 6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'transparent',
  },
  dotActive: {
    backgroundColor: COLORS.accent,
  },
  button: {
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: COLORS.accent,
  },
  primaryText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  secondary: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  pressed: {
    opacity: 0.8,
  },
  counter: {
    marginTop: 16,
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
  },
});
