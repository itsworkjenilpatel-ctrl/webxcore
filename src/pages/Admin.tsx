import { useState, useEffect, useCallback } from 'react'
import {
  seedDefaultAdmin,
  loginAdmin,
  getSession,
  logoutAdmin,
  getAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getPartnerships,
  createPartnership,
  updatePartnership,
  deletePartnership,
  type AdminUser,
  type Project,
  type Partnership,
} from '../utils/adminAuth'

// ── Icons ─────────────────────────────────────────────────────────────
function IcoShield() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}
function IcoGrid() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
    </svg>
  )
}
function IcoUsers() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
function IcoLayers() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
    </svg>
  )
}
function IcoEdit() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  )
}
function IcoTrash() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  )
}
function IcoPlus() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}
function IcoLogout() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}
function IcoX() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
function IcoHandshake() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4"/>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
    </svg>
  )
}
function IcoEye({ off }: { off?: boolean }) {
  if (off) return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
  )
}

// ── Styles ────────────────────────────────────────────────────────────
const S: Record<string, React.CSSProperties> = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' },
  modal: { background: '#181818', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '28px', width: '100%', maxWidth: '440px', position: 'relative' },
  modalTitle: { fontSize: '16px', fontWeight: 600, color: '#F2F2F2', marginBottom: '20px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '14px' },
  label: { fontSize: '12px', color: '#A0A0A0', fontWeight: 500 },
  input: { background: '#0D0D0D', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', padding: '10px 14px', color: '#F2F2F2', fontSize: '14px', outline: 'none', width: '100%', boxSizing: 'border-box' as const, WebkitAppearance: 'none' as const },
  inputWrap: { position: 'relative' as const },
  eyeBtn: { position: 'absolute' as const, right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#5A5A5A', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  btnPrimary: { background: '#E8E8E8', color: '#0A0A0A', border: 'none', borderRadius: '8px', padding: '10px 18px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' },
  btnGhost: { background: 'transparent', color: '#A0A0A0', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '10px 18px', fontSize: '14px', fontWeight: 500, cursor: 'pointer' },
  btnDanger: { background: 'transparent', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '6px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' },
  btnEdit: { background: 'rgba(255,255,255,0.05)', color: '#A0A0A0', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '6px 10px', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' },
  error: { background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '8px', padding: '10px 14px', color: '#f87171', fontSize: '13px', marginBottom: '14px' },
  closeBtn: { position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: '#5A5A5A', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  row: { display: 'flex', gap: '10px', marginBottom: '14px' },
  actions: { display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '20px' },
}

// ── Input component ───────────────────────────────────────────────────
function Field({ label, type = 'text', value, onChange, placeholder }: {
  label: string; type?: string; value: string; onChange: (v: string) => void; placeholder?: string
}) {
  const [show, setShow] = useState(false)
  const isPass = type === 'password'
  const isEmail = type === 'email'
  // Use type="text" for email to prevent browser icon injection, validate manually
  const inputType = isPass ? (show ? 'text' : 'password') : 'text'
  return (
    <div style={S.field}>
      <label style={S.label}>{label}</label>
      <div style={S.inputWrap}>
        <input
          type={inputType}
          inputMode={isEmail ? 'email' : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={S.input}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          data-1p-ignore
          data-lpignore="true"
          data-form-type="other"
        />
        {isPass && (
          <button type="button" style={S.eyeBtn} onClick={() => setShow((v) => !v)}>
            <IcoEye off={show} />
          </button>
        )}
      </div>
    </div>
  )
}

// ── Loading Screen ────────────────────────────────────────────────────
function LoadingScreen() {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0A0A0A', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
        <span style={{ fontSize: '22px', color: '#E8E8E8' }}>乂</span>
        <span style={{ fontSize: '18px', fontWeight: 600, color: '#F2F2F2' }}>Synora 乂 <span style={{ color: '#A0A0A0' }}>Admin</span></span>
      </div>
      <div style={{ width: '180px', height: '2px', background: '#1F1F1F', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ height: '100%', background: '#E8E8E8', borderRadius: '2px', animation: 'synora-load 0.9s ease forwards' }} />
      </div>
      <style>{`@keyframes synora-load { from { width: 0% } to { width: 100% } }`}</style>
    </div>
  )
}

// ── Login Page ────────────────────────────────────────────────────────
function LoginPage({ onLogin }: { onLogin: (admin: AdminUser) => void }) {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    setErr('')
    if (!email || !pass) { setErr('Please fill all fields'); return }
    setLoading(true)
    const res = await loginAdmin(email, pass)
    setLoading(false)
    if (!res.ok) { setErr(res.error || 'Login failed'); return }
    onLogin(res.admin!)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', background: '#181818', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', marginBottom: '16px', color: '#E8E8E8' }}>
            <IcoShield />
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#F2F2F2', margin: '0 0 6px' }}>Admin Login</h1>
          <p style={{ fontSize: '14px', color: '#5A5A5A', margin: 0 }}>Synora 乂 Development</p>
        </div>

        <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', padding: '28px' }}>
          {err && <div style={S.error}>{err}</div>}
          <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="Enter your email" />
          <Field label="Password" type="password" value={pass} onChange={setPass} placeholder="••••••••" />
          <button
            style={{ ...S.btnPrimary, width: '100%', justifyContent: 'center', marginTop: '6px', opacity: loading ? 0.7 : 1 }}
            onClick={submit}
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </div>


      </div>
    </div>
  )
}

// ── Force Change Password ─────────────────────────────────────────────
function ForceChangePassword({ admin, onDone }: { admin: AdminUser; onDone: () => void }) {
  const [pass, setPass] = useState('')
  const [confirm, setConfirm] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    setErr('')
    if (pass.length < 8) { setErr('Password must be at least 8 characters'); return }
    if (pass !== confirm) { setErr('Passwords do not match'); return }
    setLoading(true)
    const res = await updateAdmin(admin.id, { newPassword: pass })
    setLoading(false)
    if (!res.ok) { setErr(res.error || 'Update failed'); return }
    onDone()
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ background: 'rgba(200,150,58,0.08)', border: '1px solid rgba(200,150,58,0.25)', borderRadius: '10px', padding: '14px 16px', marginBottom: '20px' }}>
          <p style={{ color: '#C8963A', fontSize: '13px', margin: 0 }}>⚠️ You're using the default password. Please set a new one to continue.</p>
        </div>
        <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', padding: '28px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#F2F2F2', margin: '0 0 20px' }}>Set New Password</h2>
          {err && <div style={S.error}>{err}</div>}
          <Field label="New Password" type="password" value={pass} onChange={setPass} placeholder="Min. 8 characters" />
          <Field label="Confirm Password" type="password" value={confirm} onChange={setConfirm} placeholder="Repeat password" />
          <button style={{ ...S.btnPrimary, width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }} onClick={submit} disabled={loading}>
            {loading ? 'Saving…' : 'Set Password & Continue'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Modal: Create/Edit Admin ──────────────────────────────────────────
function AdminModal({ existing, onClose, onSave }: {
  existing?: AdminUser; onClose: () => void; onSave: () => void
}) {
  const [firstName, setFirstName] = useState(existing?.firstName || '')
  const [lastName, setLastName] = useState(existing?.lastName || '')
  const [email, setEmail] = useState(existing?.email || '')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async () => {
    setErr('')
    if (!firstName || !lastName || !email) { setErr('First name, last name and email are required'); return }
    if (!existing && !pass) { setErr('Password is required'); return }
    if (pass && pass.length < 8) { setErr('Password must be at least 8 characters'); return }
    setLoading(true)
    let res
    if (existing) {
      res = await updateAdmin(existing.id, { firstName, lastName, email, newPassword: pass || undefined })
    } else {
      res = await createAdmin(firstName, lastName, email, pass)
    }
    setLoading(false)
    if (!res.ok) { setErr(res.error || 'Failed'); return }
    onSave()
    onClose()
  }

  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.modal}>
        <button style={S.closeBtn} onClick={onClose}><IcoX /></button>
        <p style={S.modalTitle}>{existing ? 'Edit Admin' : 'Create Admin'}</p>
        {err && <div style={S.error}>{err}</div>}
        <div style={S.row}>
          <Field label="First Name" value={firstName} onChange={setFirstName} placeholder="John" />
          <Field label="Last Name" value={lastName} onChange={setLastName} placeholder="Doe" />
        </div>
        <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="john@example.com" />
        <Field label={existing ? 'New Password (leave blank to keep)' : 'Password'} type="password" value={pass} onChange={setPass} placeholder="Min. 8 characters" />
        <div style={S.actions}>
          <button style={S.btnGhost} onClick={onClose}>Cancel</button>
          <button style={{ ...S.btnPrimary, opacity: loading ? 0.7 : 1 }} onClick={submit} disabled={loading}>
            {loading ? 'Saving…' : existing ? 'Save Changes' : 'Create Admin'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Modal: Create/Edit Project ────────────────────────────────────────
function ProjectModal({ existing, onClose, onSave }: {
  existing?: Project; onClose: () => void; onSave: () => void
}) {
  const [title, setTitle] = useState(existing?.title || '')
  const [desc, setDesc] = useState(existing?.description || '')
  const [imageUrl, setImageUrl] = useState(existing?.imageUrl || '')
  const [btnLabel, setBtnLabel] = useState(existing?.buttonLabel || 'View Project')
  const [btnUrl, setBtnUrl] = useState(existing?.buttonUrl || '')
  const [category, setCategory] = useState(existing?.category || 'Bot')
  const [err, setErr] = useState('')

  const submit = () => {
    setErr('')
    if (!title || !desc) { setErr('Title and description are required'); return }
    const data = { title, description: desc, imageUrl, buttonLabel: btnLabel, buttonUrl: btnUrl, category }
    if (existing) { updateProject(existing.id, data) } else { createProject(data) }
    onSave()
    onClose()
  }

  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ ...S.modal, maxWidth: '520px', maxHeight: '90vh', overflowY: 'auto' }}>
        <button style={S.closeBtn} onClick={onClose}><IcoX /></button>
        <p style={S.modalTitle}>{existing ? 'Edit Project' : 'Create Project'}</p>
        {err && <div style={S.error}>{err}</div>}
        <Field label="Project Title" value={title} onChange={setTitle} placeholder="e.g. ByteX Bot" />
        <div style={S.field}>
          <label style={S.label}>Description</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Describe the project…"
            rows={3}
            style={{ ...S.input, resize: 'vertical' as const, fontFamily: 'inherit' }}
          />
        </div>
        <Field label="Image URL (optional)" value={imageUrl} onChange={setImageUrl} placeholder="https://…/image.png" />
        <div style={S.row}>
          <Field label="Button Label" value={btnLabel} onChange={setBtnLabel} placeholder="View Project" />
          <Field label="Button URL" value={btnUrl} onChange={setBtnUrl} placeholder="https://…" />
        </div>
        <div style={S.field}>
          <label style={S.label}>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ ...S.input, cursor: 'pointer' }}>
            {['Bot', 'Tool', 'Theme', 'Template', 'Website', 'Other'].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div style={S.actions}>
          <button style={S.btnGhost} onClick={onClose}>Cancel</button>
          <button style={S.btnPrimary} onClick={submit}>
            {existing ? 'Save Changes' : 'Create Project'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Partnership Modal ────────────────────────────────────────────────
function PartnerModal({ existing, onClose, onSave }: {
  existing?: Partnership; onClose: () => void; onSave: () => void
}) {
  const [orgName, setOrgName] = useState(existing?.orgName || '')
  const [partnerName, setPartnerName] = useState(existing?.partnerName || '')
  const [logoUrl, setLogoUrl] = useState(existing?.logoUrl || '')
  const [desc, setDesc] = useState(existing?.description || '')
  const [redirectUrl, setRedirectUrl] = useState(existing?.redirectUrl || '')
  const [err, setErr] = useState('')
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (!file || !file.type.startsWith('image/')) { setErr('Please drop an image file'); return }
    const reader = new FileReader()
    reader.onload = (ev) => setLogoUrl(ev.target?.result as string)
    reader.readAsDataURL(file)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setLogoUrl(ev.target?.result as string)
    reader.readAsDataURL(file)
  }

  const submit = () => {
    setErr('')
    if (!orgName.trim()) { setErr('Organisation name is required'); return }
    if (!partnerName.trim()) { setErr('Partnership name is required'); return }
    const data = { orgName: orgName.trim(), partnerName: partnerName.trim(), logoUrl, description: desc, redirectUrl }
    if (existing) { updatePartnership(existing.id, data) } else { createPartnership(data) }
    onSave()
    onClose()
  }

  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ ...S.modal, maxWidth: '520px', maxHeight: '90vh', overflowY: 'auto' }}>
        <button style={S.closeBtn} onClick={onClose}><IcoX /></button>
        <p style={S.modalTitle}>{existing ? 'Edit Partnership' : 'New Partnership'}</p>
        {err && <div style={S.error}>{err}</div>}

        <div style={S.row}>
          <Field label="Organisation Name *" value={orgName} onChange={setOrgName} placeholder="e.g. Acme Corp" />
          <Field label="Partnership Name *" value={partnerName} onChange={setPartnerName} placeholder="e.g. Official Partner" />
        </div>

        {/* Logo upload — drag & drop or URL */}
        <div style={S.field}>
          <label style={S.label}>Logo (optional)</label>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            style={{
              border: `1.5px dashed ${dragging ? '#C8963A' : 'rgba(255,255,255,0.14)'}`,
              borderRadius: '8px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column' as const,
              alignItems: 'center',
              gap: '8px',
              background: dragging ? 'rgba(200,150,58,0.05)' : 'rgba(255,255,255,0.02)',
              transition: 'all 0.15s',
              cursor: 'pointer',
            }}
            onClick={() => document.getElementById('partner-logo-input')?.click()}
          >
            {logoUrl ? (
              <img src={logoUrl} alt="logo preview" style={{ width: '56px', height: '56px', borderRadius: '8px', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.1)' }} />
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5A5A5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
              </svg>
            )}
            <span style={{ fontSize: '12px', color: '#5A5A5A' }}>{logoUrl ? 'Click or drop to replace' : 'Drag & drop image or click to upload'}</span>
            <input id="partner-logo-input" type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileInput} />
          </div>
          <div style={{ marginTop: '8px' }}>
            <Field label="Or paste image URL" value={logoUrl.startsWith('data:') ? '' : logoUrl} onChange={setLogoUrl} placeholder="https://…/logo.png" />
          </div>
        </div>

        <div style={S.field}>
          <label style={S.label}>Description (optional)</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Brief description of the partnership…"
            rows={3}
            style={{ ...S.input, resize: 'vertical' as const, fontFamily: 'inherit' }}
          />
        </div>

        <Field label="Redirect URL (optional)" value={redirectUrl} onChange={setRedirectUrl} placeholder="https://partner-site.com" />

        <div style={S.actions}>
          <button style={S.btnGhost} onClick={onClose}>Cancel</button>
          <button style={S.btnPrimary} onClick={submit}>
            {existing ? 'Save Changes' : 'Create Partnership'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Confirm Delete Modal ──────────────────────────────────────────────
function ConfirmModal({ message, onConfirm, onClose }: { message: string; onConfirm: () => void; onClose: () => void }) {
  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ ...S.modal, maxWidth: '360px' }}>
        <p style={{ ...S.modalTitle, color: '#f87171' }}>Confirm Delete</p>
        <p style={{ color: '#A0A0A0', fontSize: '14px', marginBottom: '20px' }}>{message}</p>
        <div style={S.actions}>
          <button style={S.btnGhost} onClick={onClose}>Cancel</button>
          <button style={{ ...S.btnPrimary, background: '#ef4444', color: '#fff' }} onClick={() => { onConfirm(); onClose() }}>Delete</button>
        </div>
      </div>
    </div>
  )
}


// ── Overview Tab ─────────────────────────────────────────────────────
function OverviewTab({ admins, projects, partnerships, admin }: { admins: AdminUser[]; projects: Project[]; partnerships: Partnership[]; admin: AdminUser }) {
  const cardStyle: React.CSSProperties = {
    background: '#111',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '12px',
    padding: '20px 24px',
  }

  const categories = projects.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1
    return acc
  }, {})

  const recentProjects = [...projects].slice(0, 5)
  const recentAdmins = [...admins].slice(0, 5)

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ color: '#F2F2F2', fontSize: '18px', fontWeight: 600, margin: '0 0 4px' }}>Overview</h2>
        <p style={{ color: '#5A5A5A', fontSize: '13px', margin: 0 }}>
          Welcome back, {admin.firstName} {admin.lastName}
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        {[
          { label: 'Total Projects', value: projects.length, icon: (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7a2 2 0 0 1 2-2h3.5l2 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/>
              </svg>
            ) },
          { label: 'Admin Users', value: admins.length, icon: (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            ) },
          { label: 'Partnerships', value: partnerships.length, icon: (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
              </svg>
            ) },
        ].map(s => (
          <div key={s.label} style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ color: '#C8A84B', display: 'flex', alignItems: 'center' }}>{s.icon}</span>
            <div>
              <p style={{ color: '#F2F2F2', fontSize: '26px', fontWeight: 700, margin: 0, lineHeight: 1 }}>{s.value}</p>
              <p style={{ color: '#5A5A5A', fontSize: '12px', margin: '4px 0 0' }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {/* Recent Projects */}
        <div style={cardStyle}>
          <p style={{ color: '#A0A0A0', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 14px' }}>Recent Projects</p>
          {recentProjects.length === 0
            ? <p style={{ color: '#3A3A3A', fontSize: '13px', margin: 0 }}>No projects yet</p>
            : recentProjects.map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <div>
                  <p style={{ color: '#F2F2F2', fontSize: '13px', fontWeight: 500, margin: 0 }}>{p.title}</p>
                  <p style={{ color: '#5A5A5A', fontSize: '11px', margin: '2px 0 0' }}>{new Date(p.createdAt).toLocaleDateString()}</p>
                </div>
                <span style={{ background: 'rgba(255,255,255,0.06)', color: '#888', borderRadius: '4px', padding: '2px 8px', fontSize: '11px' }}>{p.category}</span>
              </div>
            ))
          }
        </div>

        {/* Admin Users */}
        <div style={cardStyle}>
          <p style={{ color: '#A0A0A0', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 14px' }}>Admin Users</p>
          {recentAdmins.map(a => (
            <div key={a.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div>
                <p style={{ color: '#F2F2F2', fontSize: '13px', fontWeight: 500, margin: 0 }}>{a.firstName} {a.lastName}</p>
                <p style={{ color: '#5A5A5A', fontSize: '11px', margin: '2px 0 0' }}>{a.email}</p>
              </div>
              {a.isDefault && <span style={{ background: 'rgba(200,150,58,0.12)', color: '#C8963A', borderRadius: '4px', padding: '2px 7px', fontSize: '11px' }}>Default</span>}
            </div>
          ))}
        </div>

        {/* Category Breakdown */}
        {Object.keys(categories).length > 0 && (
          <div style={{ ...cardStyle, gridColumn: '1 / -1' }}>
            <p style={{ color: '#A0A0A0', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 14px' }}>Projects by Category</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {Object.entries(categories).map(([cat, count]) => (
                <div key={cat} style={{ background: '#1A1A1A', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: '#F2F2F2', fontWeight: 700, fontSize: '20px' }}>{count}</span>
                  <span style={{ color: '#888', fontSize: '13px' }}>{cat}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Admin Panel ───────────────────────────────────────────────────────
type Tab = 'overview' | 'projects' | 'partnerships' | 'users'

function AdminPanel({ admin, onLogout }: { admin: AdminUser; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>('overview')
  const [admins, setAdmins] = useState<AdminUser[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [adminModal, setAdminModal] = useState<{ open: boolean; existing?: AdminUser }>({ open: false })
  const [projectModal, setProjectModal] = useState<{ open: boolean; existing?: Project }>({ open: false })
  const [partnerModal, setPartnerModal] = useState<{ open: boolean; existing?: Partnership }>({ open: false })
  const [confirm, setConfirm] = useState<{ open: boolean; message: string; onConfirm: () => void }>({ open: false, message: '', onConfirm: () => {} })
  const [partnerships, setPartnerships] = useState<Partnership[]>([])

  const refresh = useCallback(() => {
    setAdmins(getAdmins())
    setProjects(getProjects())
    setPartnerships(getPartnerships())
  }, [])

  useEffect(() => { refresh() }, [refresh])

  const handleDeleteAdmin = (id: string, name: string) => {
    setConfirm({ open: true, message: `Delete admin "${name}"? This cannot be undone.`, onConfirm: () => { deleteAdmin(id); refresh() } })
  }

  const handleDeleteProject = (id: string, title: string) => {
    setConfirm({ open: true, message: `Delete project "${title}"? This cannot be undone.`, onConfirm: () => { deleteProject(id); refresh() } })
  }

  const handleDeletePartner = (id: string, name: string) => {
    setConfirm({ open: true, message: `Delete partnership "${name}"? This cannot be undone.`, onConfirm: () => { deletePartnership(id); refresh() } })
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0A0A0A', fontFamily: 'inherit' }}>
      {/* Top bar */}
      <div style={{ background: '#111', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '56px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: '#E8E8E8', fontSize: '16px' }}>乂</span>
          <span style={{ color: '#F2F2F2', fontWeight: 600, fontSize: '15px' }}>Synora Admin</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span style={{ color: '#5A5A5A', fontSize: '13px' }}>{admin.firstName} {admin.lastName}</span>
          <button style={{ ...S.btnGhost, padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }} onClick={onLogout}>
            <IcoLogout /> Logout
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '32px 24px' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', padding: '4px', width: 'fit-content', marginBottom: '28px' }}>
          {([['overview', 'Overview', IcoGrid], ['projects', 'Projects', IcoLayers], ['partnerships', 'Partnerships', IcoHandshake], ['users', 'Admin Users', IcoUsers]] as const).map(([key, label, Icon]) => (
            <button
              key={key}
              onClick={() => setTab(key as Tab)}
              style={{ background: tab === key ? '#1F1F1F' : 'transparent', border: tab === key ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent', color: tab === key ? '#F2F2F2' : '#5A5A5A', borderRadius: '7px', padding: '8px 16px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.15s' }}
            >
              <Icon /> {label}
            </button>
          ))}
        </div>

        {/* ── Overview Tab ── */}
        {tab === 'overview' && <OverviewTab admins={admins} projects={projects} partnerships={partnerships} admin={admin} />}

        {/* ── Projects Tab ── */}
        {tab === 'projects' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h2 style={{ color: '#F2F2F2', fontSize: '18px', fontWeight: 600, margin: '0 0 4px' }}>Projects</h2>
                <p style={{ color: '#5A5A5A', fontSize: '13px', margin: 0 }}>{projects.length} project{projects.length !== 1 ? 's' : ''}</p>
              </div>
              <button style={S.btnPrimary} onClick={() => setProjectModal({ open: true })}>
                <IcoPlus /> New Project
              </button>
            </div>

            {projects.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: '12px', color: '#3A3A3A' }}>
                <p style={{ fontSize: '15px', margin: '0 0 8px', color: '#5A5A5A' }}>No projects yet</p>
                <p style={{ fontSize: '13px', margin: 0 }}>Click "New Project" to add your first one.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {projects.map((p) => (
                  <div key={p.id} style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                    {p.imageUrl && (
                      <img src={p.imageUrl} alt="" style={{ width: '44px', height: '44px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0, border: '1px solid rgba(255,255,255,0.08)' }} />
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ color: '#F2F2F2', fontWeight: 600, fontSize: '14px' }}>{p.title}</span>
                        <span style={{ background: 'rgba(255,255,255,0.06)', color: '#A0A0A0', borderRadius: '4px', padding: '2px 7px', fontSize: '11px' }}>{p.category}</span>
                      </div>
                      <p style={{ color: '#5A5A5A', fontSize: '13px', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.description}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                      <button style={S.btnEdit} onClick={() => setProjectModal({ open: true, existing: p })}><IcoEdit /> Edit</button>
                      <button style={S.btnDanger} onClick={() => handleDeleteProject(p.id, p.title)}><IcoTrash /> Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Partnerships Tab ── */}
        {tab === 'partnerships' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h2 style={{ color: '#F2F2F2', fontSize: '18px', fontWeight: 600, margin: '0 0 4px' }}>Partnerships</h2>
                <p style={{ color: '#5A5A5A', fontSize: '13px', margin: 0 }}>{partnerships.length} partner{partnerships.length !== 1 ? 's' : ''}</p>
              </div>
              <button style={S.btnPrimary} onClick={() => setPartnerModal({ open: true })}>
                <IcoPlus /> New Partner
              </button>
            </div>

            {partnerships.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: '12px' }}>
                <p style={{ fontSize: '15px', margin: '0 0 8px', color: '#5A5A5A' }}>No partnerships yet</p>
                <p style={{ fontSize: '13px', margin: 0, color: '#3A3A3A' }}>Click "New Partner" to add your first one.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {partnerships.map((p) => (
                  <div key={p.id} style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                    {p.logoUrl ? (
                      <img src={p.logoUrl} alt="" style={{ width: '44px', height: '44px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0, border: '1px solid rgba(255,255,255,0.08)' }} />
                    ) : (
                      <div style={{ width: '44px', height: '44px', borderRadius: '8px', background: '#1F1F1F', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#A0A0A0', fontSize: '16px', fontWeight: 700, flexShrink: 0 }}>
                        {p.orgName.charAt(0)}
                      </div>
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ color: '#F2F2F2', fontWeight: 600, fontSize: '14px' }}>{p.orgName}</span>
                        <span style={{ background: 'rgba(200,150,58,0.1)', color: '#C8963A', borderRadius: '4px', padding: '2px 7px', fontSize: '11px' }}>{p.partnerName}</span>
                      </div>
                      <p style={{ color: '#5A5A5A', fontSize: '13px', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.description || p.redirectUrl || '—'}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                      <button style={S.btnEdit} onClick={() => setPartnerModal({ open: true, existing: p })}><IcoEdit /> Edit</button>
                      <button style={S.btnDanger} onClick={() => handleDeletePartner(p.id, p.orgName)}><IcoTrash /> Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Admin Users Tab ── */}
        {tab === 'users' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h2 style={{ color: '#F2F2F2', fontSize: '18px', fontWeight: 600, margin: '0 0 4px' }}>Admin Users</h2>
                <p style={{ color: '#5A5A5A', fontSize: '13px', margin: 0 }}>{admins.length} admin{admins.length !== 1 ? 's' : ''}</p>
              </div>
              <button style={S.btnPrimary} onClick={() => setAdminModal({ open: true })}>
                <IcoPlus /> New Admin
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {admins.map((a) => (
                <div key={a.id} style={{ background: '#111', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#1F1F1F', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#A0A0A0', fontSize: '13px', fontWeight: 600, flexShrink: 0 }}>
                    {a.firstName[0]}{a.lastName[0]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#F2F2F2', fontWeight: 600, fontSize: '14px' }}>{a.firstName} {a.lastName}</span>
                      {a.isDefault && <span style={{ background: 'rgba(200,150,58,0.12)', color: '#C8963A', borderRadius: '4px', padding: '2px 7px', fontSize: '11px' }}>Default</span>}
                    </div>
                    <p style={{ color: '#5A5A5A', fontSize: '13px', margin: 0 }}>{a.email}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button style={S.btnEdit} onClick={() => setAdminModal({ open: true, existing: a })}><IcoEdit /> Edit</button>
                    {a.id !== admin.id && (
                      <button style={S.btnDanger} onClick={() => handleDeleteAdmin(a.id, `${a.firstName} ${a.lastName}`)}><IcoTrash /> Delete</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {adminModal.open && <AdminModal existing={adminModal.existing} onClose={() => setAdminModal({ open: false })} onSave={refresh} />}
      {projectModal.open && <ProjectModal existing={projectModal.existing} onClose={() => setProjectModal({ open: false })} onSave={refresh} />}
      {partnerModal.open && <PartnerModal existing={partnerModal.existing} onClose={() => setPartnerModal({ open: false })} onSave={refresh} />}
      {confirm.open && <ConfirmModal message={confirm.message} onConfirm={confirm.onConfirm} onClose={() => setConfirm({ ...confirm, open: false })} />}
    </div>
  )
}

// ── Main Admin Page Export ────────────────────────────────────────────
type View = 'loading' | 'login' | 'change-pass' | 'panel'

export default function AdminPage() {
  const [view, setView] = useState<View>('loading')
  const [admin, setAdmin] = useState<AdminUser | null>(null)

  useEffect(() => {
    seedDefaultAdmin().then(() => {
      const session = getSession()
      if (session) {
        setAdmin(session)
        setView(session.mustChangePassword ? 'change-pass' : 'panel')
      } else {
        setView('login')
      }
    })
  }, [])

  const handleLogin = (a: AdminUser) => {
    setAdmin(a)
    setView(a.mustChangePassword ? 'change-pass' : 'panel')
  }

  const handleLogout = () => {
    logoutAdmin()
    setAdmin(null)
    setView('login')
  }

  if (view === 'loading') return <LoadingScreen />
  if (view === 'login') return <LoginPage onLogin={handleLogin} />
  if (view === 'change-pass' && admin) return <ForceChangePassword admin={admin} onDone={() => setView('panel')} />
  if (view === 'panel' && admin) return <AdminPanel admin={admin} onLogout={handleLogout} />
  return null
}
