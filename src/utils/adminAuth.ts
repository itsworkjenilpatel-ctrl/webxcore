// ── Admin Auth Utility ──────────────────────────────────────────────
// All data stored in localStorage. Passwords are SHA-256 hashed.
// Default admin: admin@synora.dev / Admin@123

export interface AdminUser {
  id: string
  firstName: string
  lastName: string
  email: string
  passwordHash: string
  isDefault?: boolean
  mustChangePassword?: boolean
  createdAt: string
}

export interface Project {
  id: string
  title: string
  description: string
  imageUrl: string
  buttonLabel: string
  buttonUrl: string
  category: string
  createdAt: string
}

const ADMIN_KEY = 'synora_admins'
const SESSION_KEY = 'synora_admin_session'
const PROJECTS_KEY = 'synora_projects'
const DEFAULT_EMAIL = 'admin@synora.dev'
const DEFAULT_PASS = 'Admin@123'

// ── SHA-256 hash (Web Crypto API) ────────────────────────────────────
export async function sha256(text: string): Promise<string> {
  const enc = new TextEncoder()
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(text))
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

// ── Seed default admin if not exists ─────────────────────────────────
export async function seedDefaultAdmin() {
  const existing = getAdmins()
  if (existing.length === 0) {
    const hash = await sha256(DEFAULT_PASS)
    const defaultAdmin: AdminUser = {
      id: crypto.randomUUID(),
      firstName: 'Super',
      lastName: 'Admin',
      email: DEFAULT_EMAIL,
      passwordHash: hash,
      isDefault: true,
      mustChangePassword: true,
      createdAt: new Date().toISOString(),
    }
    saveAdmins([defaultAdmin])
  }
}

// ── CRUD: Admins ──────────────────────────────────────────────────────
export function getAdmins(): AdminUser[] {
  try {
    return JSON.parse(localStorage.getItem(ADMIN_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveAdmins(admins: AdminUser[]) {
  localStorage.setItem(ADMIN_KEY, JSON.stringify(admins))
}

export async function createAdmin(
  firstName: string,
  lastName: string,
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const admins = getAdmins()
  if (admins.find((a) => a.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: 'Email already exists' }
  }
  const hash = await sha256(password)
  admins.push({
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    passwordHash: hash,
    createdAt: new Date().toISOString(),
  })
  saveAdmins(admins)
  return { ok: true }
}

export async function updateAdmin(
  id: string,
  updates: Partial<Pick<AdminUser, 'firstName' | 'lastName' | 'email'>> & {
    newPassword?: string
  }
): Promise<{ ok: boolean; error?: string }> {
  const admins = getAdmins()
  const idx = admins.findIndex((a) => a.id === id)
  if (idx === -1) return { ok: false, error: 'Admin not found' }

  if (updates.email) {
    const dup = admins.find(
      (a) => a.email.toLowerCase() === updates.email!.toLowerCase() && a.id !== id
    )
    if (dup) return { ok: false, error: 'Email already in use' }
    admins[idx].email = updates.email
  }
  if (updates.firstName) admins[idx].firstName = updates.firstName
  if (updates.lastName) admins[idx].lastName = updates.lastName
  if (updates.newPassword) {
    admins[idx].passwordHash = await sha256(updates.newPassword)
    admins[idx].mustChangePassword = false
  }

  saveAdmins(admins)
  return { ok: true }
}

export function deleteAdmin(id: string): { ok: boolean; error?: string } {
  const admins = getAdmins()
  if (admins.length === 1) return { ok: false, error: 'Cannot delete last admin' }
  saveAdmins(admins.filter((a) => a.id !== id))
  return { ok: true }
}

// ── Login / Session ───────────────────────────────────────────────────
export async function loginAdmin(
  email: string,
  password: string
): Promise<{ ok: boolean; admin?: AdminUser; error?: string }> {
  const admins = getAdmins()
  const admin = admins.find((a) => a.email.toLowerCase() === email.toLowerCase())
  if (!admin) return { ok: false, error: 'Invalid email or password' }
  const hash = await sha256(password)
  if (hash !== admin.passwordHash) return { ok: false, error: 'Invalid email or password' }
  // Store session (just the id — no sensitive data)
  localStorage.setItem(SESSION_KEY, JSON.stringify({ id: admin.id, ts: Date.now() }))
  return { ok: true, admin }
}

export function getSession(): AdminUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const { id } = JSON.parse(raw)
    return getAdmins().find((a) => a.id === id) ?? null
  } catch {
    return null
  }
}

export function logoutAdmin() {
  localStorage.removeItem(SESSION_KEY)
}

// ── CRUD: Projects ────────────────────────────────────────────────────
export function getProjects(): Project[] {
  try {
    return JSON.parse(localStorage.getItem(PROJECTS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveProjects(projects: Project[]) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
}

export function createProject(data: Omit<Project, 'id' | 'createdAt'>): Project {
  const projects = getProjects()
  const p: Project = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
  projects.unshift(p)
  saveProjects(projects)
  return p
}

export function updateProject(id: string, data: Omit<Project, 'id' | 'createdAt'>) {
  const projects = getProjects()
  const idx = projects.findIndex((p) => p.id === id)
  if (idx !== -1) {
    projects[idx] = { ...projects[idx], ...data }
    saveProjects(projects)
  }
}

export function deleteProject(id: string) {
  saveProjects(getProjects().filter((p) => p.id !== id))
}

// ── Partnership ───────────────────────────────────────────────────────
export interface Partnership {
  id: string
  orgName: string
  partnerName: string
  logoUrl: string
  description: string
  redirectUrl: string
  createdAt: string
}

const PARTNERSHIPS_KEY = 'synora_partnerships'

export function getPartnerships(): Partnership[] {
  try {
    return JSON.parse(localStorage.getItem(PARTNERSHIPS_KEY) || '[]')
  } catch {
    return []
  }
}

export function savePartnerships(list: Partnership[]) {
  localStorage.setItem(PARTNERSHIPS_KEY, JSON.stringify(list))
}

export function createPartnership(data: Omit<Partnership, 'id' | 'createdAt'>): Partnership {
  const list = getPartnerships()
  const p: Partnership = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
  list.unshift(p)
  savePartnerships(list)
  return p
}

export function updatePartnership(id: string, data: Omit<Partnership, 'id' | 'createdAt'>) {
  const list = getPartnerships()
  const idx = list.findIndex((p) => p.id === id)
  if (idx !== -1) {
    list[idx] = { ...list[idx], ...data }
    savePartnerships(list)
  }
}

export function deletePartnership(id: string) {
  savePartnerships(getPartnerships().filter((p) => p.id !== id))
}
