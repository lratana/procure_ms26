import { ref, computed } from 'vue'

export const token = ref(localStorage.getItem('token') || '')
export const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

export const isAuthed = computed(() => !!token.value)

export function setAuth(nextToken, nextUser) {
  token.value = nextToken || ''
  user.value = nextUser || null
  localStorage.setItem('token', token.value)
  localStorage.setItem('user', JSON.stringify(user.value))
}

export function logout() {
  setAuth('', null)
}
