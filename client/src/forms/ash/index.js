// Insurance progress forms — same questions as the American Specialty Health (ASH) portal
// patient forms (Health Statement / Progress Report) plus the Patient-Specific Functional Scale.
// Submitted as part of the intake PDF; stored option values are always English.

const L = {
  en: {
    hsTitle: 'Patient Health Statement',
    prTitle: 'Patient Progress Report',
    psfsTitle: 'Patient-Specific Functional Scale (PSFS)',
    sigHs: 'I certify the above information is accurate.',
    sigPr: 'I certify the above information is accurate.',
    sec: {
      vitals: 'Height & Weight',
      problem: 'Your Current Problem',
      pain: 'Pain & Symptoms',
      history: 'Health History',
      family: 'Family History',
      feel: '1. How do you feel?',
      better: '2. Are you getting better?',
      helpful: '3. Which type(s) of treatment have been helpful to your condition(s)?',
      new: '4. Is there anything new?',
    },
    height: 'Height (e.g., 5\'4")',
    weight: 'Weight (lbs)',
    underPhysician: 'Are you under the care of a physician?',
    physicianConditions: 'If yes, for what conditions?',
    currentProblem: 'Please describe your current health problem(s)',
    howBegan: 'How and when did it begin?',
    priorTreatment: 'What treatment have you received for the above condition(s)?',
    priorTreatmentOther: 'Other treatment (please describe)',
    progress: 'Please describe your progress',
    painAreas: 'Check your current pain areas',
    painAreasOther: 'Other pain area',
    currentPain: 'Current pain level',
    interferenceWeek: 'In the past week, how much has your pain interfered with your daily activities?',
    howOften: 'How often are your symptoms present?',
    healthCondition: 'Describe your current health condition',
    conditionsLabel: 'Please check all of the following that apply to you',
    medications: 'Medications you are taking',
    familyLabel: 'Has a family member had any of the following?',
    familyExplain: 'Please explain the relationship',
    comments: 'Comments',
    painToday: 'Indicate your pain level today',
    freqWeek: 'In the past week, how often have your symptoms been present?',
    avgPain: 'Indicate your average pain level over the past week',
    worstPain: 'Indicate your worst pain level over the past week',
    interferenceNow: 'Currently, how much has your pain interfered with your daily activities?',
    condition: n => `Current condition / complaint ${n}`,
    conditionProgress: n => `Overall progress since starting acupuncture — condition ${n}`,
    helpfulLabel: 'Check all that apply',
    helpfulOther: 'Other helpful treatment',
    newComplaints: 'Have you had any new complaints/conditions?',
    newComplaintsExplain: 'If yes, please explain',
    reinjury: 'Have you had any re-injuries or events that have prolonged your recovery?',
    reinjuryExplain: 'If yes, please explain',
    noPain: 'No pain',
    unbearable: 'Unbearable',
    noInterference: 'No interference',
    unableAll: 'Unable to carry on any activities',
    psfsIntro: 'Please list up to 5 important activities that you are unable to do or are having difficulty with because of your problem. For each one, rate how well you can do it today.\n\nIf you have filled this out before, please list the same activities again.',
    psfsActivity: n => `Activity ${n}`,
    psfsScore: n => `Activity ${n} — how well can you do it today?`,
    psfsPlaceholder: 'e.g., walking 20 minutes, sleeping through the night, lifting groceries',
    unable: 'Unable to perform',
    preInjury: 'Able to perform at prior level',
  },
  ko: {
    hsTitle: '환자 건강 상태 확인서 (Health Statement)',
    prTitle: '환자 경과 보고서 (Progress Report)',
    psfsTitle: '환자별 기능 척도 (PSFS)',
    sigHs: '위 정보가 정확함을 확인합니다.',
    sigPr: '위 정보가 정확함을 확인합니다.',
    sec: {
      vitals: '키 · 몸무게',
      problem: '현재 문제',
      pain: '통증 및 증상',
      history: '건강 이력',
      family: '가족력',
      feel: '1. 지금 상태는 어떠신가요?',
      better: '2. 좋아지고 있나요?',
      helpful: '3. 어떤 치료가 도움이 되었나요?',
      new: '4. 새로운 변화가 있나요?',
    },
    height: '키 (예: 5\'4" 또는 163cm)',
    weight: '몸무게 (lbs 또는 kg)',
    underPhysician: '현재 의사의 진료를 받고 계신가요?',
    physicianConditions: '"예"라면 어떤 질환으로 진료를 받으시나요?',
    currentProblem: '현재 건강 문제를 설명해 주세요',
    howBegan: '언제, 어떻게 시작되었나요?',
    priorTreatment: '위 질환으로 받은 치료를 모두 선택해 주세요',
    priorTreatmentOther: '기타 치료 (설명)',
    progress: '현재 경과를 선택해 주세요',
    painAreas: '현재 통증 부위를 모두 선택해 주세요',
    painAreasOther: '기타 통증 부위',
    currentPain: '현재 통증 정도',
    interferenceWeek: '지난 일주일 동안 통증이 일상생활에 얼마나 지장을 주었나요?',
    howOften: '증상이 얼마나 자주 있나요?',
    healthCondition: '현재 전반적인 건강 상태',
    conditionsLabel: '해당하는 항목을 모두 선택해 주세요',
    medications: '복용 중인 약',
    familyLabel: '가족 중 다음 질환이 있었던 분이 있나요?',
    familyExplain: '관계를 적어 주세요 (예: 아버지 - 고혈압)',
    comments: '기타 의견',
    painToday: '오늘의 통증 정도',
    freqWeek: '지난 일주일 동안 증상이 있었던 시간은?',
    avgPain: '지난 일주일 평균 통증 정도',
    worstPain: '지난 일주일 가장 심했던 통증 정도',
    interferenceNow: '현재 통증이 일상생활에 얼마나 지장을 주나요?',
    condition: n => `현재 증상 / 불편한 부위 ${n}`,
    conditionProgress: n => `침 치료 시작 이후 전반적인 경과 — 증상 ${n}`,
    helpfulLabel: '해당하는 항목을 모두 선택해 주세요',
    helpfulOther: '기타 도움이 된 치료',
    newComplaints: '새로운 증상이나 질환이 생겼나요?',
    newComplaintsExplain: '"예"라면 설명해 주세요',
    reinjury: '다시 다치거나 회복을 늦춘 일이 있었나요?',
    reinjuryExplain: '"예"라면 설명해 주세요',
    noPain: '통증 없음',
    unbearable: '견딜 수 없음',
    noInterference: '지장 없음',
    unableAll: '아무 활동도 못함',
    psfsIntro: '현재 문제 때문에 못하거나 하기 힘든 중요한 활동을 최대 5개까지 적어 주세요. 각 활동을 오늘 얼마나 잘할 수 있는지 점수를 매겨 주세요.\n\n전에 작성하신 적이 있다면 같은 활동을 다시 적어 주세요.',
    psfsActivity: n => `활동 ${n}`,
    psfsScore: n => `활동 ${n} — 오늘 얼마나 잘할 수 있나요?`,
    psfsPlaceholder: '예: 20분 걷기, 밤에 깨지 않고 자기, 장바구니 들기',
    unable: '전혀 못함',
    preInjury: '아프기 전처럼 가능',
  },
}

// Stored values are always English (EHR contract); `options` are what the patient sees.
const OPT = {
  yesNo: { en: ['Yes', 'No'], ko: ['예', '아니오'] },
  priorTreatment: {
    en: ['Surgery', 'Medications', 'Physical Therapy', 'Chiropractic', 'Massage', 'Injections', 'Other'],
    ko: ['수술', '약물', '물리치료', '카이로프랙틱', '마사지', '주사', '기타'],
  },
  progress: {
    en: ['Worse', 'No Change', '0-25% Better', '26-50% Better', '51-75% Better', '76-100% Better'],
    ko: ['나빠짐', '변화 없음', '0-25% 좋아짐', '26-50% 좋아짐', '51-75% 좋아짐', '76-100% 좋아짐'],
  },
  painAreas: {
    en: ['Head', 'Neck', 'Jaw', 'Shoulder', 'Arm', 'Elbow', 'Hand', 'Wrist', 'Upper Back', 'Low Back', 'Tailbone', 'Hip', 'Thigh', 'Knee', 'Ankle', 'Foot', 'Chest', 'Abdomen', 'Other'],
    ko: ['머리', '목', '턱', '어깨', '팔', '팔꿈치', '손', '손목', '등 (윗부분)', '허리', '꼬리뼈', '고관절', '허벅지', '무릎', '발목', '발', '가슴', '복부', '기타'],
  },
  howOften: {
    en: ['Constantly', 'Frequently', 'Intermittently', 'Occasionally'],
    ko: ['항상', '자주', '간헐적으로', '가끔'],
  },
  healthCondition: {
    en: ['Excellent', 'Very Good', 'Good', 'Fair', 'Poor'],
    ko: ['최상', '아주 좋음', '좋음', '보통', '나쁨'],
  },
  conditions: {
    en: ['Alcohol/Drug Dependence', 'Abnormal Menstruation', 'Allergies', 'Angina', 'Arthritis/Rheumatoid Arthritis', 'Artificial Joints', 'Asthma', 'Blood Disorder', 'Breast Lumps', 'Cancer/Tumor', 'Convulsions/Seizures', 'Diabetes', 'Diarrhea/Constipation', 'Excessive Thirst', 'Fainting or Dizziness', 'Fatigue', 'Fever', 'Frequent Urination', 'Headache', 'Heart Attack', 'Heartburn or Indigestion', 'High Blood Pressure', 'Hospitalizations/Surgical Procedures', 'Kidney Disease', 'Liver Problems', 'Osteoporosis', 'Pacemaker', 'Palpitation/Arrhythmia', 'Peptic Ulcer', 'Pregnant', 'Prostate Problems', 'Weight Gain/Loss', 'Sinusitis', 'Stroke', 'Tobacco Use', 'Thyroid Disease'],
    ko: ['알코올/약물 의존', '생리 이상', '알레르기', '협심증', '관절염/류마티스 관절염', '인공관절', '천식', '혈액 질환', '유방 멍울', '암/종양', '경련/발작', '당뇨', '설사/변비', '심한 갈증', '실신 또는 어지럼증', '피로', '발열', '빈뇨', '두통', '심근경색', '속쓰림 또는 소화불량', '고혈압', '입원/수술 이력', '신장 질환', '간 질환', '골다공증', '심박조율기', '두근거림/부정맥', '위궤양', '임신 중', '전립선 문제', '체중 증가/감소', '부비동염', '뇌졸중', '흡연', '갑상선 질환'],
  },
  family: {
    en: ['Cancer', 'Hypertension', 'Heart Disease', 'Lupus', 'Other'],
    ko: ['암', '고혈압', '심장 질환', '루푸스', '기타'],
  },
  freqPct: { en: ['0-25%', '26-50%', '51-75%', '76-100%'], ko: ['0-25%', '26-50%', '51-75%', '76-100%'] },
  conditionProgress: {
    en: ['Excellent', 'Good', 'Fair', 'Poor', 'Worse'],
    ko: ['매우 좋아짐', '좋아짐', '보통', '별로', '나빠짐'],
  },
  helpful: {
    en: ['Acupuncture treatment', 'Chinese herbs', 'Massage Therapy', 'Nutritional supplements', 'Prescription Medication(s)', 'Physical therapy', 'Rehab Exercise/Home Care', 'Spinal Adjustment/Manipulation', 'Other'],
    ko: ['침 치료', '한약', '마사지', '영양 보충제', '처방약', '물리치료', '재활 운동/홈케어', '척추 교정', '기타'],
  },
}

function pick(lang) {
  const l = L[lang] ? lang : 'en'
  const opt = key => ({ options: OPT[key][l], englishOptions: OPT[key].en })
  return { t: L[l], opt }
}

// 0-10 scale buttons (FormRenderer 'pain-slider' with custom end labels)
const scale = (id, label, lowLabel, highLabel, required = false) =>
  ({ id, label, type: 'pain-slider', lowLabel, highLabel, required })

export function buildHealthStatement(lang = 'en') {
  const { t, opt } = pick(lang)
  return {
    id: 'ash_health_statement',
    title: t.hsTitle,
    requiresSignature: true,
    signatureLabel: t.sigHs,
    sections: [
      {
        title: t.sec.problem,
        fields: [
          { id: 'underPhysicianCare', label: t.underPhysician, type: 'radio', required: true, ...opt('yesNo') },
          { id: 'physicianConditions', label: t.physicianConditions, type: 'text' },
          { id: 'currentProblem', label: t.currentProblem, type: 'textarea', required: true },
          { id: 'howBegan', label: t.howBegan, type: 'textarea' },
          { id: 'priorTreatment', label: t.priorTreatment, type: 'multicheck', ...opt('priorTreatment') },
          { id: 'priorTreatmentOther', label: t.priorTreatmentOther, type: 'text' },
          { id: 'progress', label: t.progress, type: 'radio', ...opt('progress') },
        ],
      },
      {
        title: t.sec.pain,
        fields: [
          { id: 'painAreas', label: t.painAreas, type: 'multicheck', ...opt('painAreas') },
          { id: 'painAreasOther', label: t.painAreasOther, type: 'text' },
          scale('currentPain', t.currentPain, t.noPain, t.unbearable, true),
          scale('interference', t.interferenceWeek, t.noInterference, t.unableAll, true),
          { id: 'symptomFrequency', label: t.howOften, type: 'radio', required: true, ...opt('howOften') },
          { id: 'healthCondition', label: t.healthCondition, type: 'radio', ...opt('healthCondition') },
        ],
      },
      {
        title: t.sec.vitals,
        fields: [
          { id: 'height', label: t.height, type: 'text' },
          { id: 'weight', label: t.weight, type: 'text' },
        ],
      },
      {
        title: t.sec.history,
        fields: [
          { id: 'conditions', label: t.conditionsLabel, type: 'multicheck', ...opt('conditions') },
          { id: 'medications', label: t.medications, type: 'textarea' },
        ],
      },
      {
        title: t.sec.family,
        fields: [
          { id: 'familyHistory', label: t.familyLabel, type: 'multicheck', ...opt('family') },
          { id: 'familyHistoryExplain', label: t.familyExplain, type: 'text' },
          { id: 'comments', label: t.comments, type: 'textarea' },
        ],
      },
    ],
  }
}

export function buildProgressReport(lang = 'en') {
  const { t, opt } = pick(lang)
  const conditionFields = [1, 2, 3, 4].flatMap(n => [
    { id: `condition${n}`, label: t.condition(n), type: 'text', required: n === 1 },
    { id: `condition${n}Progress`, label: t.conditionProgress(n), type: 'radio', required: n === 1, ...opt('conditionProgress') },
  ])
  return {
    id: 'ash_progress_report',
    title: t.prTitle,
    requiresSignature: true,
    signatureLabel: t.sigPr,
    sections: [
      {
        title: t.sec.feel,
        fields: [
          scale('painToday', t.painToday, t.noPain, t.unbearable, true),
          { id: 'symptomFrequency', label: t.freqWeek, type: 'radio', required: true, ...opt('freqPct') },
          scale('averagePain', t.avgPain, t.noPain, t.unbearable, true),
          scale('worstPain', t.worstPain, t.noPain, t.unbearable, true),
          scale('interference', t.interferenceNow, t.noInterference, t.unableAll, true),
        ],
      },
      { title: t.sec.better, fields: conditionFields },
      {
        title: t.sec.helpful,
        fields: [
          { id: 'helpfulTreatments', label: t.helpfulLabel, type: 'multicheck', ...opt('helpful') },
          { id: 'helpfulOther', label: t.helpfulOther, type: 'text' },
        ],
      },
      {
        title: t.sec.new,
        fields: [
          { id: 'newComplaints', label: t.newComplaints, type: 'radio', required: true, ...opt('yesNo') },
          { id: 'newComplaintsExplain', label: t.newComplaintsExplain, type: 'text' },
          { id: 'reinjury', label: t.reinjury, type: 'radio', required: true, ...opt('yesNo') },
          { id: 'reinjuryExplain', label: t.reinjuryExplain, type: 'text' },
          { id: 'weight', label: t.weight, type: 'text' },
        ],
      },
    ],
  }
}

export function buildPsfs(lang = 'en') {
  const { t } = pick(lang)
  const fields = [1, 2, 3, 4, 5].flatMap(n => [
    { id: `activity${n}`, label: t.psfsActivity(n), type: 'text', required: n === 1, placeholder: n === 1 ? t.psfsPlaceholder : '' },
    scale(`activity${n}Score`, t.psfsScore(n), `0 — ${t.unable}`, `10 — ${t.preInjury}`, n === 1),
  ])
  return {
    id: 'psfs',
    title: t.psfsTitle,
    requiresSignature: false,
    sections: [{ title: '', content: t.psfsIntro }, { title: '', fields }],
  }
}

export function getAshForms(lang = 'en') {
  return [buildHealthStatement(lang), buildProgressReport(lang), buildPsfs(lang)]
}
