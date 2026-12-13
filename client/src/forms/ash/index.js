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

// Height & weight — last section of both forms, required
const vitalsSection = (t) => ({
  title: t.sec.vitals,
  fields: [
    { id: 'height', label: t.height, type: 'text', required: true },
    { id: 'weight', label: t.weight, type: 'text', required: true },
  ],
})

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
      vitalsSection(t),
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
        ],
      },
      vitalsSection(t),
    ],
  }
}

// PSFS body areas → suggested activities. unit = optional "how long at a time" question.
// `value`s are stored (English); `ko` is what Korean-speaking patients see.
const PSFS_AREAS = [
  { value: 'Low back', ko: '허리', activities: [
    ['Sitting', '앉아 있기', 'min'], ['Standing', '서 있기', 'min'], ['Walking', '걷기', 'min'],
    ['Bending / lifting', '숙이기 · 물건 들기'], ['Sleeping', '잠자기', 'hours'],
    ['Getting in / out of a car', '차에 타고 내리기'], ['Housework', '집안일'],
  ]},
  { value: 'Neck / upper back', ko: '목 · 등', activities: [
    ['Turning head (e.g., driving)', '고개 돌리기 (운전 등)'], ['Computer / reading', '컴퓨터 · 독서', 'min'],
    ['Sleeping', '잠자기', 'hours'], ['Lifting / carrying', '물건 들기 · 옮기기'], ['Working overhead', '머리 위로 하는 작업'],
  ]},
  { value: 'Shoulder / arm / hand', ko: '어깨 · 팔 · 손', activities: [
    ['Reaching overhead', '팔 들어 올리기'], ['Lifting / carrying', '물건 들기 · 옮기기'], ['Dressing', '옷 입기'],
    ['Lying on the affected side', '아픈 쪽으로 눕기'], ['Gripping (e.g., opening jars)', '손으로 쥐기 (병뚜껑 열기 등)'],
    ['Typing / computer', '타이핑 · 컴퓨터', 'min'],
  ]},
  { value: 'Hip / knee / leg / foot', ko: '고관절 · 무릎 · 다리 · 발', activities: [
    ['Walking', '걷기', 'min'], ['Climbing stairs', '계단 오르내리기'], ['Standing', '서 있기', 'min'],
    ['Getting up from a chair', '의자에서 일어나기'], ['Squatting / kneeling', '쪼그려 앉기 · 무릎 꿇기'],
    ['Exercise / sports', '운동'],
  ]},
  { value: 'Headache / jaw', ko: '두통 · 턱', activities: [
    ['Concentrating / work', '집중 · 업무', 'min'], ['Screen time', '화면 보기 (휴대폰 · TV)', 'min'],
    ['Sleeping', '잠자기', 'hours'], ['Chewing', '음식 씹기'], ['Social activities', '사회 활동 · 외출'],
  ]},
]

const PSFS_TEXT = {
  en: {
    intro: 'Choose where you have pain, then pick up to 5 activities that are hard for you because of your problem. Rate how well you can do each one today.\n\nIf you have filled this out before, please pick the same activities again so we can compare.',
    legendTitle: 'What the scores mean',
    direction: 'Higher is better — the opposite of the pain scale.',
    example: 'Example: if you can walk only about half as far as before, choose 5.',
    legend: [
      ['0', "I can't do it at all"],
      ['1–2', 'I can do only a little, and it is very hard'],
      ['3–4', 'I can do some, but it is a lot of effort'],
      ['5', 'I can do about half as much as before'],
      ['6–7', 'I can do most of it, with some difficulty'],
      ['8–9', 'Almost like before — just a little trouble'],
      ['10', 'I can do it like before my pain started'],
    ],
    pickArea: 'Where is your pain? (choose all that apply)',
    pickActivities: 'Pick up to {max} activities that are hard for you',
    other: 'Add another activity',
    otherPlaceholder: 'Type the activity (e.g., gardening)',
    scoreLabel: 'Compared to before your pain started, how well can you do this today?',
    low: "0 = I can't do it at all",
    high: '10 = I can do it like before',
    timeLabel: 'How long can you do it at a time?',
    unitMin: 'minutes',
    unitHours: 'hours',
    optional: '(optional)',
  },
  ko: {
    intro: '아픈 부위를 고른 뒤, 그 문제 때문에 하기 힘든 활동을 최대 5개 골라 주세요. 각 활동을 오늘 얼마나 잘할 수 있는지 점수를 매겨 주세요.\n\n전에 작성하신 적이 있다면 비교할 수 있도록 같은 활동을 다시 골라 주세요.',
    legendTitle: '점수의 의미',
    direction: '높을수록 좋아요 — 통증 점수와 반대예요.',
    example: '예: 아프기 전보다 절반 정도만 걸을 수 있다면 5를 고르세요.',
    legend: [
      ['0', '전혀 못해요'],
      ['1–2', '아주 조금만 할 수 있고, 매우 힘들어요'],
      ['3–4', '조금 할 수 있지만 많이 힘들어요'],
      ['5', '아프기 전의 절반 정도 할 수 있어요'],
      ['6–7', '대부분 할 수 있지만 조금 힘들어요'],
      ['8–9', '거의 예전처럼 해요, 약간 불편해요'],
      ['10', '아프기 전처럼 할 수 있어요'],
    ],
    pickArea: '어디가 아프신가요? (해당하는 곳 모두)',
    pickActivities: '하기 힘든 활동을 최대 {max}개 골라 주세요',
    other: '다른 활동 직접 추가',
    otherPlaceholder: '활동을 적어 주세요 (예: 정원 가꾸기)',
    scoreLabel: '아프기 전과 비교해서, 오늘 이 활동을 얼마나 할 수 있나요?',
    low: '0 = 전혀 못해요',
    high: '10 = 아프기 전처럼 해요',
    timeLabel: '한 번에 얼마나 할 수 있나요?',
    unitMin: '분',
    unitHours: '시간',
    optional: '(선택)',
  },
}

function psfsMeaning(legend) {
  return (n) => {
    const row = legend.find(([range]) => {
      const [lo, hi = lo] = range.split('–').map(Number)
      return n >= lo && n <= hi
    })
    return row ? row[1] : ''
  }
}

export function buildPsfs(lang = 'en') {
  const l = PSFS_TEXT[lang] ? lang : 'en'
  const tx = PSFS_TEXT[l]
  return {
    id: 'psfs',
    title: L[l].psfsTitle,
    requiresSignature: false,
    sections: [
      { title: '', content: tx.intro },
      {
        title: '',
        fields: [{
          id: 'activities',
          label: l === 'ko' ? '활동 (PSFS)' : 'Activities (PSFS)',
          type: 'psfs-activities',
          required: true,
          max: 5,
          areas: PSFS_AREAS.map((a) => ({
            value: a.value,
            label: l === 'ko' ? a.ko : a.value,
            activities: a.activities.map(([value, ko, unit]) => ({ value, label: l === 'ko' ? ko : value, unit })),
          })),
          text: { ...tx, meaning: psfsMeaning(tx.legend) },
        }],
      },
    ],
  }
}

export function getAshForms(lang = 'en') {
  return [buildHealthStatement(lang), buildProgressReport(lang), buildPsfs(lang)]
}
