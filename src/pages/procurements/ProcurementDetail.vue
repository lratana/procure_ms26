<template>
  <div class="content-wrapper p-3">
    <div class="container-fluid">
      <div v-if="loading" class="card">
        <div class="card-body">Loading...</div>
      </div>

      <div v-else class="card">
        <div class="card-header d-flex justify-content-between align-items-center">
          <div>
            <h3 class="card-title mb-0">Procurement Detail</h3>
            <small class="text-muted">ID: {{ id }}</small>
          </div>
          <router-link class="btn btn-secondary btn-sm" to="/procurements">Back</router-link>
        </div>

        <div class="card-body">
          <div class="row mb-3">
            <div class="col-md-8">
              <p class="mb-1"><b>Reference:</b> {{ p.reference_no || '-' }}</p>
              <p class="mb-1"><b>Contract:</b> {{ p.contract_no || '-' }}</p>
              <p class="mb-1">
                <b>Type:</b> {{ p.procurement_type }} | <b>Method:</b> {{ p.procurement_method }}
              </p>
              <p class="mb-0">
                <b>Status:</b> <span :class="statusBadge(p.status)">{{ p.status }}</span>
              </p>
            </div>
            <div class="col-md-4">
              <p class="mb-1"><b>Authority:</b> {{ p.authority || '-' }}</p>
              <p class="mb-0"><b>Budget Stage:</b> {{ p.budget_stage || '-' }}</p>
            </div>
          </div>

          <p><b>Description:</b> {{ p.description }}</p>

          <ul class="nav nav-tabs">
            <li class="nav-item">
              <a
                class="nav-link"
                :class="{ active: tab === 'amounts' }"
                href="#"
                @click.prevent="tab = 'amounts'"
                >Amounts</a
              >
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                :class="{ active: tab === 'events' }"
                href="#"
                @click.prevent="tab = 'events'"
                >Events / Negotiation</a
              >
            </li>
            <li class="nav-item">
              <a
                class="nav-link"
                :class="{ active: tab === 'documents' }"
                href="#"
                @click.prevent="tab = 'documents'"
                >Documents</a
              >
            </li>
          </ul>

          <div class="pt-3">
            <!-- AMOUNTS -->
            <div v-if="tab === 'amounts'">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h5 class="mb-0">Amounts</h5>
                <button class="btn btn-success btn-sm" @click="openAmountCreate">
                  <i class="fas fa-plus"></i> Add Amount
                </button>
              </div>

              <table class="table table-sm table-bordered">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th style="width: 90px">Currency</th>
                    <th class="text-right" style="width: 160px">Amount</th>
                    <th>Note</th>
                    <th style="width: 120px" class="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="amounts.length === 0">
                    <td colspan="5">No amounts</td>
                  </tr>
                  <tr v-for="a in amounts" :key="a.id">
                    <td>
                      <span class="badge badge-info">{{ a.amount_type }}</span>
                    </td>
                    <td>{{ a.currency || 'KHR' }}</td>
                    <td class="text-right">{{ money(a.amount_value) }}</td>
                    <td>{{ a.note || '' }}</td>
                    <td class="text-center">
                      <button class="btn btn-primary btn-sm mr-1" @click="openAmountEdit(a)">
                        <i class="fas fa-edit"></i>
                      </button>
                      <button class="btn btn-danger btn-sm" @click="removeAmount(a)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- EVENTS / NEGOTIATION -->
            <div v-else-if="tab === 'events'">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h5 class="mb-0">Events Timeline</h5>
                <button class="btn btn-success btn-sm" @click="openEventCreate">
                  <i class="fas fa-plus"></i> Add Event
                </button>
              </div>

              <div class="timeline">
                <div v-if="events.length === 0" class="text-muted">No events</div>

                <div v-for="e in events" :key="e.id">
                  <i class="fas fa-flag bg-info"></i>
                  <div class="timeline-item">
                    <span class="time">
                      <i class="fas fa-clock"></i> {{ e.event_date || '-' }}
                    </span>
                    <h3 class="timeline-header">
                      <span class="badge badge-secondary mr-2">{{ e.event_type }}</span>
                      <span v-if="p.procurement_method === 'Negotiation'" class="text-muted">
                        Negotiation Flow
                      </span>
                    </h3>
                    <div class="timeline-body">
                      <div><b>Value:</b> {{ e.event_value ?? '-' }}</div>
                      <div><b>Remarks:</b> {{ e.remarks || '-' }}</div>
                    </div>
                    <div class="timeline-footer">
                      <button class="btn btn-primary btn-sm mr-1" @click="openEventEdit(e)">
                        <i class="fas fa-edit"></i> Edit
                      </button>
                      <button class="btn btn-danger btn-sm" @click="removeEvent(e)">
                        <i class="fas fa-trash"></i> Delete
                      </button>
                    </div>
                  </div>
                </div>
                <div><i class="fas fa-clock bg-gray"></i></div>
              </div>

              <div class="alert alert-info mt-3" v-if="p.procurement_method === 'Negotiation'">
                Suggested negotiation events:
                <code>NEGOTIATION_INITIATED</code>, <code>NEGOTIATION_INVITATION_SENT</code>,
                <code>NEGOTIATION_MEETING_1</code>, <code>NEGOTIATION_MINUTES_SIGNED</code>,
                <code>NEGOTIATION_PRICE_APPROVED</code>,
                <code>NEGOTIATION_COMPLETED</code>
              </div>
            </div>

            <!-- DOCUMENTS + UPLOAD -->
            <div v-else>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <h5 class="mb-0">Documents</h5>
              </div>

              <div class="card card-outline card-secondary">
                <div class="card-body">
                  <h6 class="mb-2">Upload Document</h6>
                  <div class="row">
                    <div class="col-md-3">
                      <label>Doc Type</label>
                      <input
                        v-model="docForm.doc_type"
                        class="form-control form-control-sm"
                        placeholder="e.g. CONTRACT"
                      />
                    </div>
                    <div class="col-md-3">
                      <label>Doc Reference</label>
                      <input v-model="docForm.doc_reference" class="form-control form-control-sm" />
                    </div>
                    <div class="col-md-2">
                      <label>Doc Date</label>
                      <input
                        v-model="docForm.doc_date"
                        type="date"
                        class="form-control form-control-sm"
                      />
                    </div>
                    <div class="col-md-2">
                      <label>Status</label>
                      <input
                        v-model="docForm.doc_status"
                        class="form-control form-control-sm"
                        placeholder="Approved"
                      />
                    </div>
                    <div class="col-md-2">
                      <label>File</label>
                      <input type="file" class="form-control form-control-sm" @change="onFile" />
                    </div>
                  </div>

                  <div class="mt-2">
                    <label>Notes</label>
                    <input v-model="docForm.notes" class="form-control form-control-sm" />
                  </div>

                  <button
                    class="btn btn-success btn-sm mt-2"
                    :disabled="uploading || !selectedFile"
                    @click="uploadDoc"
                  >
                    <span v-if="uploading"
                      ><i class="fas fa-spinner fa-spin"></i> Uploading...</span
                    >
                    <span v-else><i class="fas fa-upload"></i> Upload</span>
                  </button>

                  <div v-if="docError" class="alert alert-danger mt-2">{{ docError }}</div>
                </div>
              </div>

              <table class="table table-sm table-bordered">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Reference</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Notes</th>
                    <th>File</th>
                    <th style="width: 120px" class="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="documents.length === 0">
                    <td colspan="7">No documents</td>
                  </tr>
                  <tr v-for="d in documents" :key="d.id">
                    <td>{{ d.doc_type || '-' }}</td>
                    <td>{{ d.doc_reference || '-' }}</td>
                    <td>{{ d.doc_date || '-' }}</td>
                    <td>{{ d.doc_status || '-' }}</td>
                    <td>{{ d.notes || '' }}</td>
                    <td>
                      <a v-if="d.file_url" :href="d.file_url" target="_blank">{{
                        d.file_name || 'Open'
                      }}</a>
                      <span v-else>-</span>
                    </td>
                    <td class="text-center">
                      <button class="btn btn-danger btn-sm" @click="removeDocument(d)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div v-if="error" class="alert alert-danger mt-3">{{ error }}</div>
        </div>
      </div>

      <!-- Amount Modal -->
      <div class="modal fade" tabindex="-1" role="dialog" ref="amountModal">
        <div class="modal-dialog" role="document">
          <div class="modal-content">
            <form @submit.prevent="saveAmount">
              <div class="modal-header">
                <h5 class="modal-title">
                  {{ amountMode === 'create' ? 'Add Amount' : 'Edit Amount' }}
                </h5>
                <button type="button" class="close" @click="hideAmountModal">
                  <span>&times;</span>
                </button>
              </div>
              <div class="modal-body">
                <div class="form-group">
                  <label>Type</label>
                  <input v-model="amountForm.amount_type" class="form-control" required />
                </div>
                <div class="form-row">
                  <div class="form-group col-md-4">
                    <label>Currency</label>
                    <select v-model="amountForm.currency" class="form-control">
                      <option value="">KHR (default)</option>
                      <option value="KHR">KHR</option>
                      <option value="USD">USD</option>
                    </select>
                  </div>
                  <div class="form-group col-md-8">
                    <label>Amount Value</label>
                    <input
                      v-model.number="amountForm.amount_value"
                      type="number"
                      step="0.01"
                      class="form-control"
                      required
                    />
                  </div>
                </div>
                <div class="form-group">
                  <label>Note</label>
                  <input v-model="amountForm.note" class="form-control" />
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="hideAmountModal">
                  Cancel
                </button>
                <button class="btn btn-success" :disabled="savingAmount">
                  <span v-if="savingAmount"><i class="fas fa-spinner fa-spin"></i> Saving...</span>
                  <span v-else>Save</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Event Modal (simple) -->
      <div class="modal fade" tabindex="-1" role="dialog" ref="eventModal">
        <div class="modal-dialog" role="document">
          <div class="modal-content">
            <form @submit.prevent="saveEvent">
              <div class="modal-header">
                <h5 class="modal-title">
                  {{ eventMode === 'create' ? 'Add Event' : 'Edit Event' }}
                </h5>
                <button type="button" class="close" @click="hideEventModal">
                  <span>&times;</span>
                </button>
              </div>
              <div class="modal-body">
                <div class="form-group">
                  <label>Event Type</label>
                  <input v-model="eventForm.event_type" class="form-control" required />
                </div>
                <div class="form-group">
                  <label>Event Date</label>
                  <input v-model="eventForm.event_date" type="date" class="form-control" />
                </div>
                <div class="form-group">
                  <label>Value (optional)</label>
                  <input
                    v-model.number="eventForm.event_value"
                    type="number"
                    step="0.01"
                    class="form-control"
                  />
                </div>
                <div class="form-group">
                  <label>Remarks</label>
                  <input v-model="eventForm.remarks" class="form-control" />
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="hideEventModal">
                  Cancel
                </button>
                <button class="btn btn-success" :disabled="savingEvent">
                  <span v-if="savingEvent"><i class="fas fa-spinner fa-spin"></i> Saving...</span>
                  <span v-else>Save</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'

import {
  getProcurement,
  listAmounts,
  addAmount,
  updateAmount,
  deleteAmount,
  listEvents,
  addEvent,
  updateEvent,
  deleteEvent,
  listDocuments,
  uploadDocument,
  deleteDocument,
} from '../../services/procurements.service'

const route = useRoute()
const id = route.params.id

const loading = ref(true)
const error = ref('')
const tab = ref('amounts')

const p = ref({})
const amounts = ref([])
const events = ref([])
const documents = ref([])

// ---------- Load ----------
onMounted(async () => {
  await loadAll()
})

async function loadAll() {
  loading.value = true
  error.value = ''
  try {
    p.value = (await getProcurement(id)) || {}
    amounts.value = await listAmounts(id)
    events.value = await listEvents(id)
    documents.value = await listDocuments(id)
  } catch (e) {
    error.value = e?.message || 'Failed to load detail'
  } finally {
    loading.value = false
  }
}

// ---------- Helpers ----------
function statusBadge(status) {
  if (status === 'Completed') return 'badge badge-success'
  if (status === 'In Progress') return 'badge badge-warning'
  return 'badge badge-secondary'
}
function money(v) {
  const n = Number(v || 0)
  return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

// ---------- Amount Modal CRUD ----------
const amountModal = ref(null)
const amountMode = ref('create')
const savingAmount = ref(false)
const editingAmountId = ref(null)
const amountForm = reactive({ amount_type: '', currency: '', amount_value: null, note: '' })

function showModal(el) {
  if (!el) return
  $(el).modal('show')
}
function hideModal(el) {
  if (!el) return
  $(el).modal('hide')
}

function openAmountCreate() {
  amountMode.value = 'create'
  editingAmountId.value = null
  Object.assign(amountForm, { amount_type: '', currency: '', amount_value: null, note: '' })
  showModal(amountModal.value)
}

function openAmountEdit(a) {
  amountMode.value = 'edit'
  editingAmountId.value = a.id
  Object.assign(amountForm, {
    amount_type: a.amount_type || '',
    currency: a.currency || '',
    amount_value: Number(a.amount_value || 0),
    note: a.note || '',
  })
  showModal(amountModal.value)
}

function hideAmountModal() {
  hideModal(amountModal.value)
}

async function saveAmount() {
  savingAmount.value = true
  try {
    const payload = {
      amount_type: amountForm.amount_type,
      currency: amountForm.currency || 'KHR',
      amount_value: amountForm.amount_value,
      note: amountForm.note || '',
    }

    if (amountMode.value === 'create') {
      await addAmount(id, payload)
    } else {
      await updateAmount(id, editingAmountId.value, payload)
    }

    amounts.value = await listAmounts(id)
    hideAmountModal()
  } finally {
    savingAmount.value = false
  }
}

async function removeAmount(a) {
  if (!confirm('Delete amount?')) return
  await deleteAmount(id, a.id)
  amounts.value = await listAmounts(id)
}

// ---------- Events Modal + Timeline ----------
const eventModal = ref(null)
const eventMode = ref('create')
const savingEvent = ref(false)
const editingEventId = ref(null)
const eventForm = reactive({ event_type: '', event_date: '', event_value: null, remarks: '' })

function openEventCreate() {
  eventMode.value = 'create'
  editingEventId.value = null
  Object.assign(eventForm, { event_type: '', event_date: '', event_value: null, remarks: '' })
  showModal(eventModal.value)
}
function openEventEdit(e) {
  eventMode.value = 'edit'
  editingEventId.value = e.id
  Object.assign(eventForm, {
    event_type: e.event_type || '',
    event_date: e.event_date || '',
    event_value: e.event_value ?? null,
    remarks: e.remarks || '',
  })
  showModal(eventModal.value)
}
function hideEventModal() {
  hideModal(eventModal.value)
}

async function saveEvent() {
  savingEvent.value = true
  try {
    const payload = {
      event_type: eventForm.event_type,
      event_date: eventForm.event_date || null,
      event_value: eventForm.event_value ?? null,
      remarks: eventForm.remarks || '',
    }

    if (eventMode.value === 'create') {
      await addEvent(id, payload)
    } else {
      await updateEvent(id, editingEventId.value, payload)
    }

    events.value = await listEvents(id)
    hideEventModal()
  } finally {
    savingEvent.value = false
  }
}

async function removeEvent(e) {
  if (!confirm('Delete event?')) return
  await deleteEvent(id, e.id)
  events.value = await listEvents(id)
}

// ---------- Documents Upload ----------
const selectedFile = ref(null)
const uploading = ref(false)
const docError = ref('')

const docForm = reactive({
  doc_type: '',
  doc_reference: '',
  doc_date: '',
  doc_status: '',
  notes: '',
})

function onFile(ev) {
  selectedFile.value = ev.target.files?.[0] || null
}

async function uploadDoc() {
  if (!selectedFile.value) return
  uploading.value = true
  docError.value = ''
  try {
    await uploadDocument(id, selectedFile.value, {
      doc_type: docForm.doc_type || '',
      doc_reference: docForm.doc_reference || '',
      doc_date: docForm.doc_date || null,
      doc_status: docForm.doc_status || '',
      notes: docForm.notes || '',
    })

    // reset
    selectedFile.value = null
    Object.assign(docForm, {
      doc_type: '',
      doc_reference: '',
      doc_date: '',
      doc_status: '',
      notes: '',
    })

    documents.value = await listDocuments(id)
  } catch (e) {
    docError.value = e?.message || 'Upload failed'
  } finally {
    uploading.value = false
  }
}

async function removeDocument(d) {
  if (!confirm('Delete document?')) return
  await deleteDocument(id, d.id, d.file_path)
  documents.value = await listDocuments(id)
}
</script>

<style scoped>
/* AdminLTE timeline needs some spacing help */
.timeline {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
