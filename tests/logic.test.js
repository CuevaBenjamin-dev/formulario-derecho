import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE_OPTIONS, ACTIVITY_OPTIONS, EXPERIENCE_OPTIONS, TIME_OPTIONS, PROGRAM_OPTIONS, createEmptyAnswers, activityOptionsForProfile, diagnosticRoute, selectActivity, updateMeasuredAnswers, measurementCopy, needsMeasurement } from '../js/questions.js';
import { configuredSlots, dayStatus, hasExactDuration, limaToday } from '../js/calendar.js';
import { SCHEDULE, DEMO_STORAGE_KEY } from '../js/config.js';
import { normalizeWhatsapp } from '../js/validation.js';
import { createDemoApi } from '../js/api.js';
const now = () => new Date('2026-12-11T18:00:00Z');
const fakeStorage = () => { const data = new Map(); return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }; };
function payload(slot, id = 'op-1') { return { schemaVersion: 1, submissionId: id, participant: { fullName: 'Participante de Prueba', whatsapp: '+51900000000' }, answers: { ...createEmptyAnswers(), professionalStatus: 'student', aiExperience: 'never', activities: ['unknown'] }, booking: { ...slot } }; }

test('P01, P02, P03, P05 y P06: opciones e IDs únicos', () => {
  for (const options of [PROFILE_OPTIONS, ACTIVITY_OPTIONS, EXPERIENCE_OPTIONS, TIME_OPTIONS, PROGRAM_OPTIONS]) assert.equal(new Set(options.map(item => item.id)).size, options.length);
  assert.deepEqual(PROFILE_OPTIONS.map(item => item.id), ['student','graduate','lawyer','legal_work','other']);
  assert.deepEqual(EXPERIENCE_OPTIONS.map(item => item.id), ['never','sometimes','frequently_studies','frequently_work','frequently_both']);
  assert.equal(ACTIVITY_OPTIONS.length, 12);
  assert.deepEqual(TIME_OPTIONS.map(item => item.id).slice(-3), ['2_to_4_hours','over_4_hours','unknown']);
  assert.equal(PROGRAM_OPTIONS.length, 7);
});

test('P01 prioriza sin excluir ni borrar actividades al cambiar perfil', () => {
  const student = activityOptionsForProfile('student').map(item => item.id);
  const lawyer = activityOptionsForProfile('lawyer').map(item => item.id);
  assert.equal(student[0], 'academic_research');
  assert.equal(lawyer[0], 'legal_research');
  assert.deepEqual(new Set(student), new Set(lawyer));
  const a = { ...createEmptyAnswers(), professionalStatus: 'student', activities: ['legal_drafting'], frequency: '1_day', timeSpent: 'up_to_30_min', programs: ['canva'], expectations: 'Investigar' };
  a.professionalStatus = 'lawyer';
  assert.deepEqual(a.activities, ['legal_drafting']);
  assert.equal(a.frequency, '1_day');
  assert.equal(a.timeSpent, 'up_to_30_min');
  assert.deepEqual(a.programs, ['canva']);
  assert.equal(a.expectations, 'Investigar');
});

test('P03 excluye Aún no lo sé y limpia Otra actividad', () => {
  assert.deepEqual(selectActivity(['legal_research'], 'unknown'), ['unknown']);
  assert.deepEqual(selectActivity(['unknown'], 'academic_research'), ['academic_research']);
  const a = { ...createEmptyAnswers(), activities: ['other'] };
  assert.equal(needsMeasurement(a), false);
  updateMeasuredAnswers(a, { otherActivity: 'Comparar documentos' });
  assert.equal(needsMeasurement(a), true);
  updateMeasuredAnswers(a, { activities: [], otherActivity: '' });
  assert.equal(a.otherActivity, '');
  assert.equal(needsMeasurement(a), false);
});

test('P04/P05 dinámicas, actividades visibles e invalidación selectiva', () => {
  const a = { ...createEmptyAnswers(), activities: ['legal_research'], frequency: '1_day', timeSpent: 'up_to_30_min', programs: ['canva'], expectations: 'Redactar' };
  assert.match(measurementCopy(a).frequency, /buscas y analizas información jurídica/);
  assert.match(measurementCopy(a).time, /buscar y analizar información jurídica/);
  assert.deepEqual(measurementCopy(a).labels, ['Buscar y analizar información jurídica']);
  updateMeasuredAnswers(a, { activities: ['legal_research','academic_research'] });
  assert.equal(a.frequency, null); assert.equal(a.timeSpent, null);
  assert.deepEqual(measurementCopy(a).labels, ['Buscar y analizar información jurídica','Preparar trabajos académicos e investigaciones']);
  a.frequency = 'unknown'; a.timeSpent = 'unknown';
  updateMeasuredAnswers(a, { activities: ['academic_research','legal_research'] });
  assert.equal(a.frequency, 'unknown'); assert.equal(a.timeSpent, 'unknown');
  assert.deepEqual(a.programs, ['canva']); assert.equal(a.expectations, 'Redactar');
  updateMeasuredAnswers(a, { activities: ['unknown'] });
  assert.equal(a.frequency, null); assert.equal(a.timeSpent, null);
  assert.deepEqual(diagnosticRoute(a), ['p01','p02','p03','p06','p07']);
});

test('P06/P07 admiten vacío y WhatsApp conserva validación', () => {
  const a = createEmptyAnswers();
  assert.deepEqual(a.programs, []); assert.equal(a.otherPrograms, ''); assert.equal(a.expectations, '');
  assert.equal(normalizeWhatsapp('900 000 000'), '+51900000000');
  assert.equal(normalizeWhatsapp('0044 7700 900123'), '+447700900123');
  assert.equal(normalizeWhatsapp('900abc000'), null);
});

test('Agenda ficticia local y duración exacta de 50 minutos', () => {
  assert.equal(SCHEDULE.sessionMinutes, 50);
  assert.equal(limaToday(new Date('2026-12-12T02:00:00Z')), '2026-12-11');
  const slots = configuredSlots().map(slot => ({ ...slot, status: 'available' }));
  assert.ok(slots.length > 0);
  assert.ok(slots.every(hasExactDuration));
  assert.equal(hasExactDuration({ startTime: '16:00', endTime: '16:35' }), false);
  assert.equal(dayStatus('2026-12-14', slots, '2026-12-11'), 'closed');
});

test('Demo local: reserva única, idempotencia, conflicto y datos personales fuera del almacenamiento', async () => {
  const storage = fakeStorage(), api = createDemoApi({ storage, now });
  const slot = (await api.getAvailability()).slots[0];
  const [one, two] = await Promise.all([api.submitBooking(payload(slot)), api.submitBooking(payload(slot))]);
  assert.equal(one.bookingId, two.bookingId);
  assert.equal(JSON.parse(storage.getItem(DEMO_STORAGE_KEY)).length, 1);
  const reloaded = createDemoApi({ storage, now });
  assert.equal((await reloaded.getAvailability()).slots.find(item => item.slotId === slot.slotId).status, 'reserved');
  assert.equal((await reloaded.submitBooking(payload(slot))).bookingId, one.bookingId);
  await assert.rejects(reloaded.submitBooking(payload(slot, 'op-2')), { code: 'SLOT_UNAVAILABLE' });
  assert.doesNotMatch(storage.getItem(DEMO_STORAGE_KEY), /Participante de Prueba|900000000/);
});

test('Demo local: respuesta conservada tras error y reintento incierto', async () => {
  const slot = configuredSlots()[0];
  for (const failureMode of ['error-once','uncertain-once']) {
    const storage = fakeStorage(), api = createDemoApi({ storage, now, failureMode });
    const data = payload(slot); data.answers.expectations = 'Analizar sentencias';
    await assert.rejects(api.submitBooking(data), { code: 'NETWORK_ERROR' });
    assert.equal((await api.submitBooking(data)).slot.slotId, slot.slotId);
    assert.equal(data.answers.expectations, 'Analizar sentencias');
  }
});
