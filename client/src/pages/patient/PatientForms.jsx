import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useFormStore } from '../../store/formStore'
import { getAcupunctureForms } from '../../forms/acupuncture'
import { getChiropracticForms } from '../../forms/chiropractic'
import { getPIForms } from '../../forms/pi'
import { getCosmeticForms } from '../../forms/cosmetic'
import { getAshForms } from '../../forms/ash'
import { FormRenderer } from '../../components/forms/FormRenderer'
import { psfsComplete } from '../../components/forms/PsfsActivities'
import { SignaturePad } from '../../components/forms/SignaturePad'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { Button } from '../../components/ui/Button'
import { API } from '../../lib/api'
import { useTranslations } from '../../i18n/translations'

function buildAllForms(clinicInfo, lang) {
  const acu = getAcupunctureForms(clinicInfo || {}, lang)
  const chiro = getChiropracticForms(clinicInfo || {}, lang)
  const pi = getPIForms(lang)
  const cosmetic = getCosmeticForms()
  const ash = getAshForms(lang)
  const byId = new Map()
  for (const f of [...acu, ...chiro, ...pi, ...cosmetic, ...ash]) {
    if (!byId.has(f.id)) byId.set(f.id, f)
  }
  return Array.from(byId.values())
}

// Text size for patients: scales the root font size, so all rem-based text, buttons and spacing grow together.
const TEXT_SIZES = { normal: '16px', large: '19px' }
function useTextSize() {
  const [size, setSize] = useState(() => localStorage.getItem('bi_text_size') === 'large' ? 'large' : 'normal')
  useEffect(() => {
    document.documentElement.style.fontSize = TEXT_SIZES[size]
    localStorage.setItem('bi_text_size', size)
  }, [size])
  // Restore the default when leaving the patient forms (dashboard / EHR screens stay normal)
  useEffect(() => () => { document.documentElement.style.fontSize = '' }, [])
  return [size, setSize]
}

function TextSizeToggle({ size, onChange }) {
  const btn = (key, cls) => (
    <button type="button" onClick={() => onChange(key)} aria-pressed={size === key}
      className={`w-10 h-10 rounded-lg font-bold transition-colors ${cls} ${size === key ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
      A{key === 'large' ? '+' : ''}
    </button>
  )
  return <div className="flex gap-1 shrink-0">{btn('normal', 'text-sm')}{btn('large', 'text-lg')}</div>
}

function filterForms(allForms, selectedFormIds) {
  if (!selectedFormIds) return allForms
  // Preserve order from selectedFormIds
  return selectedFormIds
    .map((id) => allForms.find((f) => f.id === id))
    .filter(Boolean)
}

export function PatientForms({ isTablet = false, onTabletComplete }) {
  const params = useParams()
  const token = isTablet ? 'tablet' : params.token
  const navigate = useNavigate()
  const {
    patient, clinicInfo, lang, selectedFormIds,
    currentFormIndex, formData, signatures, declinedForms,
    setFormData, setSignature, setDeclined, nextForm, prevForm,
  } = useFormStore()
  const tr = useTranslations(lang)

  const allForms = buildAllForms(clinicInfo, lang)
  const allFormsEn = buildAllForms(clinicInfo, 'en')
  const forms = filterForms(allForms, selectedFormIds)       // patient sees (translated, filtered)
  const formsEn = filterForms(allFormsEn, selectedFormIds)  // PDF always English, filtered
  const form = forms[currentFormIndex]
  const [submitting, setSubmitting] = useState(false)
  const [validationError, setValidationError] = useState('')
  const [invalidFieldId, setInvalidFieldId] = useState('')
  const ehrPatientId = localStorage.getItem('bi_ehr_patient_id') || ''
  const [textSize, setTextSize] = useTextSize()

  // Redirect if no patient identity (only for non-tablet flows)
  useEffect(() => {
    if (!patient && !isTablet) navigate(`/p/${token}`, { replace: true })
  }, [patient])

  // Scroll/focus the field that failed validation so it's actually visible
  useEffect(() => {
    if (!invalidFieldId) return
    const el = document.getElementById(`field-${invalidFieldId}`)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.querySelector('input, textarea')?.focus({ preventScroll: true })
  }, [invalidFieldId, validationError])

  if (!patient || !form) return null

  const isLastForm = currentFormIndex === forms.length - 1
  const currentSig = signatures[form.id]
  const isDeclined = declinedForms[form.id]

  function handleFieldChange(fieldId, value) {
    setFormData(form.id, { [fieldId]: value })
  }

  function validateCurrentForm() {
    if (!form.sections && !form.fields) return null

    const allFields = [
      ...(form.sections?.flatMap((s) => s.fields || []) || []),
      ...(form.fields || []),
    ]

    for (const field of allFields) {
      if (field.type === 'psfs-activities') {
        if (!psfsComplete(field, formData[form.id]?.[field.id])) {
          return { message: `${tr.forms.fieldRequired}"${field.label}"`, fieldId: field.id }
        }
        continue
      }
      if (field.required && !formData[form.id]?.[field.id]) {
        return { message: `${tr.forms.fieldRequired}"${field.label}"`, fieldId: field.id }
      }
    }

    if (form.requiresSignature && !currentSig && !isDeclined) {
      return { message: tr.forms.signatureRequired, fieldId: 'signature' }
    }

    return null
  }

  function handleNext() {
    const err = validateCurrentForm()
    if (err) { setValidationError(err.message); setInvalidFieldId(err.fieldId); return }
    setValidationError('')
    setInvalidFieldId('')

    if (isLastForm) {
      handleSubmit()
    } else {
      nextForm()
      window.scrollTo({ top: 0 })
    }
  }

  async function handleSubmit() {
    setSubmitting(true)
    try {
      const savedClinic = isTablet ? JSON.parse(localStorage.getItem('bi_clinic') || '{}') : {}
      const clinicId = isTablet ? (savedClinic.id || savedClinic.clinicId) : undefined

      // For tablet mode, pass the selected location so the PDF header is correct
      const locationName = isTablet ? (clinicInfo?.name || null) : undefined
      const locationAddress = isTablet ? (clinicInfo?.address || null) : undefined

      // Collect form content texts for PDF generation — always English
      const formContents = {}
      const formFields = {}
      formsEn.forEach((form) => {
        if (form.content) {
          formContents[form.id] = form.content
        } else if (form.getText) {
          formContents[form.id] = form.getText(clinicInfo || {})
        } else if (form.sections) {
          const text = form.sections
            .filter((s) => s.content)
            .map((s) => (s.title ? `${s.title}\n\n${s.content}` : s.content))
            .join('\n\n')
          if (text) formContents[form.id] = text
        }
        // Collect field definitions (label + id) for blank-line rendering — English labels
        const fields = [
          ...(form.sections?.flatMap((s) => s.fields || []) || []),
          ...(form.fields || []),
        ]
        if (fields.length > 0) {
          formFields[form.id] = fields.map((f) => ({ id: f.id, label: f.label, type: f.type }))
        }
      })

      const res = await fetch(`${API}/api/patient/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          patient,
          formData,
          signatures,
          declinedForms,
          clinicId,
          locationName,
          locationAddress,
          formContents,
          formFields,
          ehrPatientId: ehrPatientId || undefined,
        }),
      })
      if (!res.ok) throw new Error('Submit failed')
      if (isTablet && onTabletComplete) {
        onTabletComplete()
      } else {
        navigate(`/p/${token}/complete`)
      }
    } catch (e) {
      setValidationError(tr.forms.submitError)
    } finally {
      setSubmitting(false)
    }
  }

  const formText = typeof form.content === 'string'
    ? form.content
    : form.getText
    ? form.getText(clinicInfo || {})
    : null

  return (
    <div className="min-h-dvh bg-blue-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-10">
        <div className="w-full max-w-6xl mx-auto flex items-center gap-4">
          <div className="flex-1 min-w-0">
            <ProgressBar
              current={currentFormIndex + 1}
              total={forms.length}
              label={form.title}
            />
          </div>
          <TextSizeToggle size={textSize} onChange={setTextSize} />
        </div>
      </header>

      {/* Body */}
      <main className="flex-1 px-4 sm:px-6 py-6">
        <div className="w-full max-w-6xl mx-auto flex flex-col gap-6">
          {/* Form card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">{form.title}</h2>
              {form.optional && (
                <span className="inline-block mt-1 text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                  {tr.forms.optional}
                </span>
              )}
            </div>

            <div className="px-6 py-5">
              {/* Static content */}
              {formText && (
                <div className="prose prose-sm text-gray-700 mb-6 whitespace-pre-line leading-relaxed text-sm">
                  <FormattedContent text={formText} />
                </div>
              )}

              {/* Form intro */}
              {form.intro && (
                <p className="text-sm text-gray-600 bg-blue-50 rounded-xl px-4 py-3 mb-6">
                  {form.intro}
                </p>
              )}

              {/* Dynamic form fields */}
              <FormRenderer
                form={form}
                data={formData[form.id]}
                onChange={handleFieldChange}
                invalidFieldId={invalidFieldId}
              />

              {/* Signature section */}
              {form.requiresSignature && !isDeclined && (
                <div
                  id="field-signature"
                  className={`mt-6 pt-6 border-t border-gray-100 ${invalidFieldId === 'signature' ? 'ring-2 ring-red-400 rounded-xl' : ''}`}
                >
                  <SignaturePad
                    key={form.id}
                    label={form.signatureLabel || 'Signature'}
                    onSave={(dataUrl) => setSignature(form.id, dataUrl)}
                    onDecline={() => setDeclined(form.id, true)}
                    canDecline={form.optional || false}
                    existingDataUrl={currentSig}
                  />
                </div>
              )}

              {/* Declined state */}
              {isDeclined && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 flex items-center justify-between">
                    <span className="text-sm text-gray-600 italic">{tr.forms.declined}</span>
                    <button
                      type="button"
                      className="text-sm text-blue-600 font-medium hover:underline"
                      onClick={() => setDeclined(form.id, false)}
                    >
                      {tr.forms.undo}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Validation error */}
          {validationError && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
              {validationError}
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 pb-8">
            {currentFormIndex > 0 && (
              <Button
                variant="outline"
                size="md"
                onClick={() => { setValidationError(''); setInvalidFieldId(''); prevForm(); window.scrollTo({ top: 0 }) }}
                className="flex-1"
              >
                {tr.forms.back}
              </Button>
            )}
            <Button
              variant="primary"
              size="md"
              onClick={handleNext}
              disabled={submitting}
              className="flex-1"
            >
              {submitting
                ? tr.forms.submitting
                : isLastForm
                ? tr.forms.submit
                : currentFormIndex === forms.length - 2
                ? tr.forms.finish
                : tr.forms.next}
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}

function FormattedContent({ text }) {
  const lines = text.trim().split('\n')
  return (
    <div className="flex flex-col gap-2">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />
        // Bold headers
        if (line.startsWith('**') && line.endsWith('**')) {
          return <p key={i} className="font-semibold text-gray-900">{line.slice(2, -2)}</p>
        }
        // Bullet points
        if (line.startsWith('•')) {
          return <p key={i} className="flex gap-2"><span className="text-blue-500 flex-shrink-0">•</span><span>{parseBold(line.slice(1).trim())}</span></p>
        }
        return <p key={i}>{parseBold(line)}</p>
      })}
    </div>
  )
}

function parseBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : <span key={i}>{part}</span>
  )
}
