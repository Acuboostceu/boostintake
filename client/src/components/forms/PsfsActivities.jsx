// PSFS with body-area suggestions: the patient picks pain area(s), checks up to `field.max` suggested activities
// (or types one), rates each 0-10 and, for activities measured in time, may add how long they can do it.
// Value shape (stored values always English):
//   { areas: ['Low back'], items: [{ activity: 'Sitting', score: '6', time: '20', unit: 'min' }] }

export function PsfsActivities({ field, value, onChange }) {
  const t = field.text
  const areas = value?.areas || []
  const items = value?.items || []
  const max = field.max || 5
  const emit = (next) => onChange(next.items.length || next.areas.length ? next : undefined)

  function toggleArea(area) {
    const nextAreas = areas.includes(area.value) ? areas.filter((a) => a !== area.value) : [...areas, area.value]
    // Drop checked activities that no longer belong to any selected area (typed "other" ones stay)
    const allowed = new Set(field.areas.filter((a) => nextAreas.includes(a.value)).flatMap((a) => a.activities.map((x) => x.value)))
    emit({ areas: nextAreas, items: items.filter((i) => i.custom || allowed.has(i.activity)) })
  }

  function toggleActivity(act) {
    const exists = items.find((i) => i.activity === act.value)
    if (exists) return emit({ areas, items: items.filter((i) => i !== exists) })
    if (items.length >= max) return
    emit({ areas, items: [...items, { activity: act.value, score: '', time: '', unit: act.unit || '' }] })
  }

  function updateItem(idx, patch) {
    emit({ areas, items: items.map((it, i) => (i === idx ? { ...it, ...patch } : it)) })
  }

  function addCustom() {
    if (items.length >= max) return
    emit({ areas, items: [...items, { activity: '', score: '', time: '', unit: '', custom: true }] })
  }

  // Activities of the selected areas, de-duplicated (e.g. Sleeping appears under several areas)
  const seen = new Set()
  const suggestions = field.areas
    .filter((a) => areas.includes(a.value))
    .map((a) => ({ ...a, activities: a.activities.filter((x) => !seen.has(x.value) && seen.add(x.value)) }))
    .filter((a) => a.activities.length)
  const labelOf = (v) => field.areas.flatMap((a) => a.activities).find((x) => x.value === v)?.label || v
  const full = items.length >= max

  return (
    <div className="flex flex-col gap-5">
      {/* Score meanings */}
      <div className="rounded-xl bg-blue-50 border border-blue-100 p-4 text-sm text-blue-900">
        <p className="font-semibold mb-1">{t.legendTitle}</p>
        <p className="font-semibold text-green-700 mb-2">↑ {t.direction}</p>
        <ul className="grid gap-1">
          {t.legend.map(([score, meaning]) => (
            <li key={score} className="flex gap-3"><span className="font-bold w-12 shrink-0">{score}</span><span>{meaning}</span></li>
          ))}
        </ul>
        <p className="text-xs text-blue-800 mt-3">{t.example}</p>
      </div>

      {/* 1. Areas */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">{t.pickArea}{field.required && <span className="text-red-400 ml-1">*</span>}</p>
        <div className="flex flex-wrap gap-2">
          {field.areas.map((a) => (
            <button key={a.value} type="button" onClick={() => toggleArea(a)}
              className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${areas.includes(a.value)
                ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'}`}>
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Activities */}
      {(suggestions.length > 0 || items.some((i) => i.custom)) && (
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">{t.pickActivities.replace('{max}', max)}</p>
          <p className="text-xs text-gray-400 mb-2">{items.length} / {max}</p>
          {suggestions.map((a) => (
            <div key={a.value} className="mb-3">
              {suggestions.length > 1 && <p className="text-xs font-semibold text-gray-500 mb-1">{a.label}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {a.activities.map((act) => {
                  const checked = items.some((i) => i.activity === act.value)
                  const disabled = !checked && full
                  return (
                    <label key={act.value} className={`flex items-center gap-3 p-3 rounded-xl border transition-all
                      ${checked ? 'bg-blue-50 border-blue-300 text-blue-800' : 'bg-white border-gray-200 text-gray-700'}
                      ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:border-blue-200'}`}>
                      <input type="checkbox" className="w-4 h-4 rounded text-blue-600 border-gray-300" checked={checked}
                        disabled={disabled} onChange={() => toggleActivity(act)} />
                      <span className="text-sm">{act.label}</span>
                    </label>
                  )
                })}
              </div>
            </div>
          ))}
          <button type="button" onClick={addCustom} disabled={full}
            className="text-sm text-blue-600 font-medium disabled:text-gray-300">+ {t.other}</button>
        </div>
      )}

      {/* 3. Ratings */}
      {items.map((it, idx) => (
        <div key={idx} className="rounded-xl border border-gray-200 p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            {it.custom ? (
              <input value={it.activity} onChange={(e) => updateItem(idx, { activity: e.target.value })}
                placeholder={t.otherPlaceholder}
                className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            ) : (
              <p className="flex-1 font-semibold text-gray-900">{labelOf(it.activity)}</p>
            )}
            {it.custom && (
              <button type="button" onClick={() => emit({ areas, items: items.filter((_, i) => i !== idx) })}
                className="text-gray-400 hover:text-red-500 text-lg px-2">✕</button>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">{t.scoreLabel}<span className="text-red-400 ml-1">*</span></p>
            <div className="flex gap-1.5 max-w-2xl">
              {Array.from({ length: 11 }, (_, n) => (
                <button key={n} type="button" onClick={() => updateItem(idx, { score: String(n) })}
                  className={`flex-1 aspect-square rounded-xl border-2 text-sm font-bold transition-all ${scoreColor(n, it.score === String(n))}`}>
                  {n}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1.5 px-0.5 max-w-2xl">
              <span>{t.low}</span><span className="text-right">{t.high}</span>
            </div>
            {it.score !== '' && (
              <p className="text-sm text-blue-700 mt-2">{it.score} — {t.meaning(Number(it.score))}</p>
            )}
          </div>
          {(it.unit || it.custom) && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-600">{t.timeLabel}</span>
              <input type="text" inputMode="decimal" value={it.time} onChange={(e) => updateItem(idx, { time: e.target.value.replace(/[^\d.]/g, '') })}
                className="w-20 px-3 py-2 rounded-xl border border-gray-200 text-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-500" />
              {it.custom ? (
                <select value={it.unit || 'min'} onChange={(e) => updateItem(idx, { unit: e.target.value })}
                  className="px-2 py-2 rounded-xl border border-gray-200 text-sm">
                  <option value="min">{t.unitMin}</option>
                  <option value="hours">{t.unitHours}</option>
                </select>
              ) : (
                <span className="text-sm text-gray-600">{it.unit === 'hours' ? t.unitHours : t.unitMin}</span>
              )}
              <span className="text-xs text-gray-400">{t.optional}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// Function scale: 0 red → 5 yellow → 10 green (opposite of the pain scale, where high = red)
function scoreColor(n, selected) {
  if (selected) {
    if (n <= 3) return 'bg-red-500 border-red-500 text-white'
    if (n <= 6) return 'bg-yellow-500 border-yellow-500 text-white'
    return 'bg-green-500 border-green-500 text-white'
  }
  if (n <= 3) return 'bg-red-50 border-red-100 text-red-700'
  if (n <= 6) return 'bg-yellow-50 border-yellow-100 text-yellow-700'
  return 'bg-green-50 border-green-100 text-green-700'
}

// Validation used by PatientForms: returns true when the answer is complete enough
export function psfsComplete(field, value) {
  const items = value?.items || []
  if (field.required && !items.length) return false
  return items.every((i) => String(i.activity || '').trim() && i.score !== '' && i.score != null)
}
