// Agenda FICTICIA para revisión local. No representa disponibilidad oficial.
// En producción, la disponibilidad provendrá de una hoja independiente de Derecho.
export const SCHEDULE = Object.freeze({
  year: 2026, month: 12, timeZone: 'America/Lima',
  firstDate: '2026-12-14', lastDate: '2026-12-20',
  weekdays: [2, 4, 6], // martes, jueves y sábado: datos ficticios
  closedDates: [], extraDates: [], sessionMinutes: 50, breakMinutes: 10,
  weekdayBlocks: [{ startTime: '16:00', sessionCount: 2 }],
  weekendBlocks: [{ startTime: '10:00', sessionCount: 2 }],
  initiallyReservedSlotIds: [], maxDirectQuestionLength: 150,
});
export const DEMO_STORAGE_KEY = 'derecho-demo-bookings-v1';
