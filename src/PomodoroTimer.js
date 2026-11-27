export const PHASE = { FOCUS: 'focus', SHORT: 'short', LONG: 'long' };
export const SESSIONS_PER_CYCLE = 4;

const MINUTE = 60 * 1000;
const DURATION = {
  [PHASE.FOCUS]: 25 * MINUTE,
  [PHASE.SHORT]: 5 * MINUTE,
  [PHASE.LONG]: 15 * MINUTE,
};

/**
 * Lógica del Pomodoro, sin nada de interfaz.
 *
 * El tiempo restante NO se calcula restando 1 segundo por cada tick.
 * Mientras corre, se guarda la hora exacta en la que termina la etapa
 * (`endsAt`) y el tiempo restante siempre es `endsAt - ahora`.
 * Así pausar, reanudar o que el tick llegue tarde no desincroniza nada.
 */
export class PomodoroTimer {
  constructor(now = Date.now) {
    this._now = now;
    this._phase = PHASE.FOCUS;
    this._cycleSessions = 0; // sesiones de concentración completadas en el ciclo (0-4)
    this._totalCompleted = 0;
    this._remaining = DURATION[PHASE.FOCUS];
    this._endsAt = null; // solo tiene valor mientras corre
    this._interval = null;
    this._listeners = new Set();
    this._snapshot = this._buildSnapshot();
  }

  // Para useSyncExternalStore
  subscribe = (listener) => {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  };

  getSnapshot = () => this._snapshot;

  toggle = () => (this._endsAt !== null ? this.pause() : this.start());

  start() {
    if (this._endsAt !== null) return;
    this._endsAt = this._now() + this._remaining;
    // El intervalo solo refresca; el tiempo real sale de _endsAt.
    this._interval = setInterval(() => this.tick(), 250);
    this._emit();
  }

  pause() {
    if (this._endsAt === null) return;
    this.tick(); // actualiza _remaining (y cambia de etapa si ya había terminado)
    this._stop();
    this._emit();
  }

  /** Reinicia la etapa actual y la deja en pausa. */
  reset = () => {
    this._stop();
    this._remaining = DURATION[this._phase];
    this._emit();
  };

  /** Recalcula el tiempo restante a partir del reloj. Público para poder probarlo. */
  tick() {
    if (this._endsAt === null) return;
    let left = this._endsAt - this._now();
    // Si pasó más de una etapa (p. ej. app en segundo plano), se ponen al día.
    while (left <= 0) {
      this._advancePhase();
      this._endsAt += this._remaining;
      left = this._endsAt - this._now();
    }
    this._remaining = left;
    this._emit();
  }

  _advancePhase() {
    if (this._phase === PHASE.FOCUS) {
      this._totalCompleted += 1;
      this._cycleSessions += 1;
      this._phase = this._cycleSessions === SESSIONS_PER_CYCLE ? PHASE.LONG : PHASE.SHORT;
    } else {
      if (this._phase === PHASE.LONG) this._cycleSessions = 0;
      this._phase = PHASE.FOCUS;
    }
    this._remaining = DURATION[this._phase];
  }

  _stop() {
    clearInterval(this._interval);
    this._interval = null;
    this._endsAt = null;
  }

  _buildSnapshot() {
    return {
      phase: this._phase,
      cycleSessions: this._cycleSessions,
      totalCompleted: this._totalCompleted,
      remainingMs: this._remaining,
      running: this._endsAt !== null,
      hasProgress: this._remaining < DURATION[this._phase],
    };
  }

  _emit() {
    this._snapshot = this._buildSnapshot();
    this._listeners.forEach((listener) => listener());
  }
}
