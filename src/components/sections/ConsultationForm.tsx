import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Upload, CheckCircle2, AlertTriangle, FileCheck, MessageCircle } from 'lucide-react'
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/site'
import { Button } from '../ui/Button'

interface FormState {
  fullName: string
  mobile: string
  email: string
  country: string
  city: string
  propertyCategory: string
  consultationType: string
  preferredContact: string
  description: string
}

const INITIAL_STATE: FormState = {
  fullName: '',
  mobile: '',
  email: '',
  country: 'India',
  city: '',
  propertyCategory: 'Residential',
  consultationType: 'Online Vastu Consultation',
  preferredContact: 'WhatsApp',
  description: '',
}

const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png']
const MAX_FILE_BYTES = 10 * 1024 * 1024 // 10 MB

export function ConsultationForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE)
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState<string>('')
  const [status, setStatus] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'error' | 'config-pending'
    message: string
  }>({ type: 'idle', message: '' })

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    setFileError('')
    const selected = e.target.files?.[0]
    if (!selected) {
      setFile(null)
      return
    }
    const lower = selected.name.toLowerCase()
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext))
    if (!validExt) {
      setFile(null)
      setFileError('Please upload a PDF, JPG, or PNG floor plan.')
      return
    }
    if (selected.size > MAX_FILE_BYTES) {
      setFile(null)
      setFileError('File size must be under 10 MB.')
      return
    }
    setFile(selected)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()

    if (!form.fullName.trim() || !form.mobile.trim() || !form.email.trim()) {
      setStatus({
        type: 'error',
        message: 'Please complete your full name, mobile number, and email address.',
      })
      return
    }

    if (!SITE_CONFIG.formIntegration.isConfigured || !SITE_CONFIG.formIntegration.endpointUrl) {
      setStatus({
        type: 'config-pending',
        message:
          'Your enquiry details have been validated. Live form delivery is awaiting official backend/email credentials in src/config/site.ts. In the meantime, please send your enquiry directly via WhatsApp using the button below.',
      })
      return
    }

    try {
      setStatus({ type: 'submitting', message: 'Submitting your consultation enquiry...' })
      const body = new FormData()
      Object.entries(form).forEach(([k, v]) => body.append(k, v))
      if (file) {
        body.append('floorPlan', file)
      }

      const res = await fetch(SITE_CONFIG.formIntegration.endpointUrl, {
        method: 'POST',
        body,
      })

      if (!res.ok) {
        throw new Error(`Submission failed with status ${res.status}`)
      }

      setStatus({
        type: 'success',
        message:
          'Thank you. Your consultation enquiry has been received. Our consultancy team will review your details and respond via your preferred contact method.',
      })
      setForm(INITIAL_STATE)
      setFile(null)
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not submit the form due to a network or server error. Please try again or contact us directly on WhatsApp.',
      })
    }
  }

  const prefilledWhatsApp = buildWhatsAppUrl(
    form.consultationType,
    form.city ? `Location: ${form.city}, ${form.country}.` : undefined
  )

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-sandstone rounded-sm p-6 sm:p-8 lg:p-10 shadow-xs space-y-6"
      noValidate
    >
      <div className="border-b border-sandstone/70 pb-4">
        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
          Consultation Enquiry Form
        </h3>
        <p className="mt-1.5 text-sm text-charcoal-muted">
          Share your property details and floor plan. Consultation fees:{' '}
          <strong className="text-navy font-medium">{SITE_CONFIG.consultation.fees}</strong>.
          Languages: {SITE_CONFIG.consultation.languages.join(' & ')}.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="mobile" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
            Mobile / WhatsApp Number *
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            value={form.mobile}
            onChange={handleChange}
            placeholder="+91 ..."
            className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
            Country
          </label>
          <input
            id="country"
            name="country"
            type="text"
            value={form.country}
            onChange={handleChange}
            placeholder="India, UAE, UK, USA..."
            className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
            City
          </label>
          <input
            id="city"
            name="city"
            type="text"
            value={form.city}
            onChange={handleChange}
            placeholder="e.g., Nagpur, Pune, London"
            className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="propertyCategory" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
            Property Category
          </label>
          <select
            id="propertyCategory"
            name="propertyCategory"
            value={form.propertyCategory}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
          >
            <option value="Residential">Residential (House / Flat / Villa)</option>
            <option value="Commercial">Commercial (Office / Shop / Showroom)</option>
            <option value="Industrial">Industrial (Factory / Warehouse / Plot)</option>
            <option value="Plot Assessment">Plot Selection &amp; Evaluation</option>
          </select>
        </div>

        <div>
          <label htmlFor="consultationType" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
            Consultation Type
          </label>
          <select
            id="consultationType"
            name="consultationType"
            value={form.consultationType}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
          >
            <option value="Online Vastu Consultation">Online Vastu Consultation</option>
            <option value="On-Site Visit">On-Site Property Visit</option>
            <option value="Personal Consultation">Personal Consultation</option>
            <option value="Plot Evaluation">Plot Selection &amp; Evaluation</option>
          </select>
        </div>

        <div>
          <label htmlFor="preferredContact" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
            Preferred Contact Method
          </label>
          <select
            id="preferredContact"
            name="preferredContact"
            value={form.preferredContact}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
          >
            <option value="WhatsApp">WhatsApp</option>
            <option value="Phone Call">Phone Call</option>
            <option value="Email">Email</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
          Brief Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={form.description}
          onChange={handleChange}
          placeholder="Tell us about your property (new construction, existing home, plot size, direction if known, or specific questions)..."
          className="w-full px-3.5 py-2.5 rounded-sm border border-sandstone bg-ivory-soft/50 text-sm text-charcoal focus:border-gold focus:bg-white focus:outline-none"
        />
      </div>

      {/* Floor Plan Upload */}
      <div>
        <label htmlFor="floorPlan" className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
          Floor Plan Upload (PDF, JPG, PNG — max 10 MB)
        </label>
        <label
          htmlFor="floorPlan"
          className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-sm border border-dashed border-gold/60 bg-ivory-soft/70 hover:bg-sandstone-light/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 text-sm text-charcoal-muted">
            {file ? (
              <FileCheck className="w-5 h-5 text-sage shrink-0" aria-hidden="true" />
            ) : (
              <Upload className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
            )}
            <span>
              {file ? `${file.name} (${(file.size / 1024).toFixed(0)} KB)` : 'Select a floor plan file (optional)'}
            </span>
          </div>
          <span className="px-3 py-1.5 rounded-sm bg-white border border-sandstone text-xs font-medium text-charcoal">
            Browse File
          </span>
          <input
            id="floorPlan"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {fileError && (
          <p className="mt-1.5 text-xs text-red-700 font-medium">{fileError}</p>
        )}
      </div>

      {/* Status Messages */}
      {status.type !== 'idle' && (
        <div
          role={status.type === 'error' ? 'alert' : 'status'}
          className={`p-4 rounded-sm border text-sm flex flex-col gap-3 ${
            status.type === 'success'
              ? 'bg-sage/10 border-sage/40 text-sage-dark'
              : status.type === 'config-pending'
                ? 'bg-sandstone-light/70 border-gold text-charcoal'
                : 'bg-red-50 border-red-300 text-red-900'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {status.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="leading-relaxed">{status.message}</p>
          </div>
          {status.type === 'config-pending' && (
            <div>
              <a
                href={prefilledWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-sage text-white text-xs font-medium hover:bg-sage-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Enquiry via WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <Button type="submit" variant="primary" disabled={status.type === 'submitting'}>
          {status.type === 'submitting' ? 'Submitting...' : 'Submit Consultation Enquiry'}
        </Button>
        <span className="text-xs text-charcoal-muted">
          We never sell products or make exaggerated claims.
        </span>
      </div>
    </form>
  )
}
