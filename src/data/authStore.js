import { useSyncExternalStore } from 'react'

// 연습용 회원가입·로그인. 아직 서버(DB)가 없어서 회원 정보를 이 브라우저의 local storage 에만 둔다.
// 진짜 보안이 되는 방식이 아니다. DB 단계에서 이 파일의 signup / login / logout 안쪽만 바꾸면 된다.
// 비밀번호는 원문을 저장하지 않고, 되돌릴 수 없게 바꾼 값(hash)만 저장한다.
const MEMBERS_KEY = 'members'
const LOGIN_KEY = 'loginEmail'

function readMembers() {
  try {
    const saved = JSON.parse(localStorage.getItem(MEMBERS_KEY))
    return Array.isArray(saved) ? saved.filter((member) => member?.email) : []
  } catch {
    return []
  }
}

// 지금 로그인한 회원 { name, email }. 없으면 null
function readCurrentMember() {
  try {
    const email = localStorage.getItem(LOGIN_KEY)
    const member = readMembers().find((item) => item.email === email)
    return member ? { name: member.name, email: member.email } : null
  } catch {
    return null
  }
}

let currentMember = readCurrentMember()
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getCurrentMember() {
  return currentMember
}

function updateCurrentMember(next) {
  currentMember = next
  listeners.forEach((listener) => listener())
}

// 다른 탭에서 로그인·로그아웃하면 이 탭도 맞춘다
window.addEventListener('storage', (event) => {
  if (event.key === LOGIN_KEY || event.key === null) updateCurrentMember(readCurrentMember())
})

const toHex = (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')

// 비밀번호 + salt(회원마다 다른 임의의 값) → hash
// 브라우저 기본 기능이고 https 주소나 localhost 에서만 동작한다.
async function hashPassword(password, salt) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600000 },
    key,
    256,
  )
  return toHex(new Uint8Array(bits))
}

const normalizeEmail = (email) => email.trim().toLowerCase()

// 회원가입. 이미 있는 이메일이면 false, 가입되면 true. 저장하지 못하면 오류를 낸다.
export async function signup({ name, email, password }) {
  const memberEmail = normalizeEmail(email)
  const isTaken = () => readMembers().some((member) => member.email === memberEmail)
  if (isTaken()) return false

  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  const hash = await hashPassword(password, salt)
  if (isTaken()) return false
  localStorage.setItem(
    MEMBERS_KEY,
    JSON.stringify([...readMembers(), { name: name.trim(), email: memberEmail, salt, hash }]),
  )
  return true
}

// 로그인. 이메일이나 비밀번호가 틀리면 false, 맞으면 true
export async function login({ email, password }) {
  const member = readMembers().find((item) => item.email === normalizeEmail(email))
  if (!member || (await hashPassword(password, member.salt)) !== member.hash) return false
  localStorage.setItem(LOGIN_KEY, member.email)
  updateCurrentMember({ name: member.name, email: member.email })
  return true
}

export function logout() {
  try {
    localStorage.removeItem(LOGIN_KEY)
  } catch {
    // 지우지 못해도 지금 화면에서는 로그아웃된다
  }
  updateCurrentMember(null)
}

// 화면에서 로그인한 회원을 읽는다. 로그인·로그아웃하면 화면도 다시 그려진다.
export function useCurrentMember() {
  return useSyncExternalStore(subscribe, getCurrentMember)
}
