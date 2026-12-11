import { SCHEDULE } from './config.js';

export const PROFILE_OPTIONS = Object.freeze([
  { id: 'student', label: 'Estoy estudiando Derecho.' },
  { id: 'graduate', label: 'Soy egresado de Derecho.' },
  { id: 'lawyer', label: 'Soy abogado en ejercicio.' },
  { id: 'legal_work', label: 'Trabajo en el ámbito jurídico, aunque no ejerzo como abogado.' },
  { id: 'other', label: 'Otra situación.' },
]);

export const ACTIVITY_OPTIONS = Object.freeze([
  { id: 'legal_research', label: 'Buscar y analizar información jurídica.', frequency: 'buscas y analizas información jurídica', infinitive: 'buscar y analizar información jurídica' },
  { id: 'sources_analysis', label: 'Analizar leyes, jurisprudencia y doctrina.', frequency: 'analizas leyes, jurisprudencia y doctrina', infinitive: 'analizar leyes, jurisprudencia y doctrina' },
  { id: 'legal_drafting', label: 'Redactar documentos jurídicos.', frequency: 'redactas documentos jurídicos', infinitive: 'redactar documentos jurídicos' },
  { id: 'long_documents', label: 'Leer, resumir y comprender documentos extensos.', frequency: 'lees, resumes y comprendes documentos extensos', infinitive: 'leer, resumir y comprender documentos extensos' },
  { id: 'contract_review', label: 'Revisar contratos y otros documentos.', frequency: 'revisas contratos y otros documentos', infinitive: 'revisar contratos y otros documentos' },
  { id: 'case_arguments', label: 'Analizar casos y estructurar argumentos jurídicos.', frequency: 'analizas casos y estructuras argumentos jurídicos', infinitive: 'analizar casos y estructurar argumentos jurídicos' },
  { id: 'academic_research', label: 'Preparar trabajos académicos e investigaciones.', frequency: 'preparas trabajos académicos e investigaciones', infinitive: 'preparar trabajos académicos e investigaciones' },
  { id: 'document_organization', label: 'Organizar documentos, expedientes e información.', frequency: 'organizas documentos, expedientes e información', infinitive: 'organizar documentos, expedientes e información' },
  { id: 'presentations', label: 'Preparar presentaciones y exposiciones.', frequency: 'preparas presentaciones y exposiciones', infinitive: 'preparar presentaciones y exposiciones' },
  { id: 'administration', label: 'Gestionar tareas y actividades administrativas.', frequency: 'gestionas tareas y actividades administrativas', infinitive: 'gestionar tareas y actividades administrativas' },
  { id: 'other', label: 'Otra actividad.' }, { id: 'unknown', label: 'Aún no lo sé.' },
]);
const PRIORITY = Object.freeze({
  student: ['academic_research','long_documents','case_arguments','presentations','legal_research','sources_analysis','legal_drafting','contract_review','document_organization','administration'],
  lawyer: ['legal_research','sources_analysis','legal_drafting','contract_review','case_arguments','document_organization','administration','long_documents','academic_research','presentations'],
  legal_work: ['legal_research','document_organization','long_documents','sources_analysis','legal_drafting','case_arguments','contract_review','administration','academic_research','presentations'],
  graduate: ['legal_research','academic_research','sources_analysis','case_arguments','legal_drafting','long_documents','contract_review','document_organization','presentations','administration'],
  other: ['legal_research','long_documents','sources_analysis','academic_research','legal_drafting','case_arguments','contract_review','document_organization','presentations','administration'],
});
export function activityOptionsForProfile(profile) {
  const order = PRIORITY[profile] || PRIORITY.other;
  return [...order.map(id => ACTIVITY_OPTIONS.find(option => option.id === id)), ...ACTIVITY_OPTIONS.filter(option => option.id === 'other' || option.id === 'unknown')];
}
export const EXPERIENCE_OPTIONS = Object.freeze([
  { id: 'never', label: 'Nunca.' }, { id: 'sometimes', label: 'Algunas veces.' },
  { id: 'frequently_studies', label: 'Frecuentemente en mis estudios.' },
  { id: 'frequently_work', label: 'Frecuentemente en mi trabajo.' },
  { id: 'frequently_both', label: 'Frecuentemente tanto en mis estudios como en mi trabajo.' },
]);
export const FREQUENCY_OPTIONS = Object.freeze([
  { id: '5_plus_days', label: '5 o más días por semana.' }, { id: '2_4_days', label: '2 a 4 días por semana.' },
  { id: '1_day', label: '1 día por semana.' }, { id: 'less_than_1_day', label: 'Menos de 1 día por semana.' },
  { id: 'unknown', label: 'No lo sé.' },
]);
export const TIME_OPTIONS = Object.freeze([
  { id: 'up_to_30_min', label: 'Hasta 30 minutos.' }, { id: '30_to_60_min', label: 'Más de 30 minutos y hasta 1 hora.' },
  { id: '1_to_2_hours', label: 'Más de 1 y hasta 2 horas.' }, { id: '2_to_4_hours', label: 'Más de 2 y hasta 4 horas.' },
  { id: 'over_4_hours', label: 'Más de 4 horas.' }, { id: 'unknown', label: 'No lo sé.' },
]);
export const PROGRAM_OPTIONS = Object.freeze([
  { id: 'microsoft_office', label: 'Microsoft Word, PowerPoint o Excel.' },
  { id: 'google_workspace', label: 'Google Drive, Docs o Slides.' },
  { id: 'ai_chat', label: 'ChatGPT, Claude o Gemini.' },
  { id: 'pdf_reader', label: 'Adobe Acrobat u otros lectores de PDF.' },
  { id: 'legal_platforms', label: 'Plataformas de consulta jurídica.' },
  { id: 'case_management', label: 'Sistemas de gestión de expedientes o casos.' },
  { id: 'canva', label: 'Canva.' },
]);
export const QUESTION_IDS = Object.freeze(['p01','p02','p03','p04','p05','p06','p07']);
export function createEmptyAnswers() { return { professionalStatus: null, professionalDetail: '', aiExperience: null, activities: [], otherActivity: '', frequency: null, timeSpent: null, programs: [], otherPrograms: '', expectations: '' }; }
export function selectActivity(activities, id) {
  if (id === 'unknown') return activities.includes('unknown') ? [] : ['unknown'];
  const next = activities.filter(item => item !== 'unknown');
  return next.includes(id) ? next.filter(item => item !== id) : [...next, id];
}
export function measuredActivities(answers) {
  const concrete = ACTIVITY_OPTIONS.filter(option => option.frequency && answers.activities.includes(option.id));
  const otherText = answers.activities.includes('other') ? answers.otherActivity.trim() : '';
  return { concrete, otherText };
}
export function measurementKey(answers) {
  const measured = measuredActivities(answers);
  return JSON.stringify({ ids: measured.concrete.map(item => item.id).sort(), otherText: measured.otherText });
}
export function needsMeasurement(answers) {
  const measured = measuredActivities(answers);
  return measured.concrete.length > 0 || measured.otherText.length > 0;
}
export function diagnosticRoute(answers) { return needsMeasurement(answers) ? [...QUESTION_IDS] : ['p01','p02','p03','p06','p07']; }
export function updateMeasuredAnswers(answers, change) {
  const before = measurementKey(answers);
  Object.assign(answers, change);
  if (measurementKey(answers) !== before || !needsMeasurement(answers)) { answers.frequency = null; answers.timeSpent = null; }
}
export function measurementCopy(answers) {
  const measured = measuredActivities(answers);
  const concrete = measured.concrete, otherText = measured.otherText;
  const labels = concrete.map(item => item.label.replace(/\.$/, ''));
  if (otherText) labels.push(otherText);
  if (concrete.length === 1 && !otherText) {
    const item = concrete[0];
    return { frequency: '¿Con qué frecuencia ' + item.frequency + '?', time: 'En un día en que realizas esta actividad, ¿cuánto tiempo dedicas a ' + item.infinitive + '?', labels };
  }
  if (concrete.length === 0 && otherText) return { frequency: '¿Con qué frecuencia realizas esta actividad?', time: 'En un día en que realizas esta actividad, ¿cuánto tiempo le dedicas?', labels };
  if (concrete.length === 2 && !otherText) {
    const frequency = '¿Con qué frecuencia ' + concrete.map(item => item.frequency).join(' o ') + '?';
    const time = 'En un día en que realizas alguna de estas actividades, ¿cuánto tiempo dedicas en total a ' + concrete.map(item => item.infinitive).join(' o ') + '?';
    if (frequency.length <= SCHEDULE.maxDirectQuestionLength && time.length <= SCHEDULE.maxDirectQuestionLength) return { frequency, time, labels };
  }
  return { frequency: '¿En cuántos días de una semana habitual realizas al menos una de estas actividades?', time: 'En un día en que realizas alguna de estas actividades, ¿cuánto tiempo les dedicas en total?', labels };
}
