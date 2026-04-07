import axios from 'axios'

export const BASE = '/api' // <-- paste your Web App URL

function withToken(url, token) {
  const t = encodeURIComponent(token || '')
  return `${url}${url.includes('?') ? '&' : '?'}token=${t}`
}

export async function apiLogin(email, password) {
  const { data } = await axios.post(`${BASE}?action=login`, { email, password })
  console.log('apiLogin response:', data)
  return data
}

/* ---------------- Procurements ---------------- */
export async function listProcurements(token) {
  const { data } = await axios.get(withToken(`${BASE}?action=list_procurements`, token))
  return data
}

export async function createProcurement(token, payload) {
  const { data } = await axios.post(withToken(`${BASE}?action=create_procurement`, token), payload)
  return data
}

export async function updateProcurement(token, id, patch) {
  const { data } = await axios.post(withToken(`${BASE}?action=update_procurement`, token), {
    id,
    data: patch,
  })
  return data
}

export async function deleteProcurement(token, id) {
  const { data } = await axios.post(withToken(`${BASE}?action=delete_procurement`, token), { id })
  return data
}

/* ---------------- Amounts ---------------- */
export async function listAmounts(token, procurement_id) {
  const { data } = await axios.get(
    withToken(
      `${BASE}?action=list_amounts&procurement_id=${encodeURIComponent(procurement_id)}`,
      token,
    ),
  )
  return data
}

export async function createAmount(token, procurement_id, payload) {
  const { data } = await axios.post(withToken(`${BASE}?action=create_amount`, token), {
    procurement_id,
    data: payload,
  })
  return data
}

export async function updateAmount(token, id, patch) {
  const { data } = await axios.post(withToken(`${BASE}?action=update_amount`, token), {
    id,
    data: patch,
  })
  return data
}

export async function deleteAmount(token, id) {
  const { data } = await axios.post(withToken(`${BASE}?action=delete_amount`, token), { id })
  return data
}

/* ---------------- Events ---------------- */
export async function listEvents(token, procurement_id) {
  const { data } = await axios.get(
    withToken(
      `${BASE}?action=list_events&procurement_id=${encodeURIComponent(procurement_id)}`,
      token,
    ),
  )
  return data
}

export async function createEvent(token, procurement_id, payload) {
  const { data } = await axios.post(withToken(`${BASE}?action=create_event`, token), {
    procurement_id,
    data: payload,
  })
  return data
}

export async function updateEvent(token, id, patch) {
  const { data } = await axios.post(withToken(`${BASE}?action=update_event`, token), {
    id,
    data: patch,
  })
  return data
}

export async function deleteEvent(token, id) {
  const { data } = await axios.post(withToken(`${BASE}?action=delete_event`, token), { id })
  return data
}

/* ---------------- Documents ---------------- */
export async function listDocuments(token, procurement_id) {
  const { data } = await axios.get(
    withToken(
      `${BASE}?action=list_documents&procurement_id=${encodeURIComponent(procurement_id)}`,
      token,
    ),
  )
  return data
}

export async function createDocument(token, procurement_id, payload) {
  const { data } = await axios.post(withToken(`${BASE}?action=create_document`, token), {
    procurement_id,
    data: payload,
  })
  return data
}

export async function updateDocument(token, id, patch) {
  const { data } = await axios.post(withToken(`${BASE}?action=update_document`, token), {
    id,
    data: patch,
  })
  return data
}

export async function deleteDocument(token, id) {
  const { data } = await axios.post(withToken(`${BASE}?action=delete_document`, token), { id })
  return data
}
