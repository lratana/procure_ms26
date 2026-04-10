<template>
  <div class="content-wrapper">
    <section class="content-header">
      <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-start flex-wrap">
          <div>
            <h1 class="m-0 text-dark">Procurement Detail</h1>
            <p class="text-muted mb-0">
              Reference:
              <strong>{{ p.reference_no || id }}</strong>
            </p>
          </div>

          <div class="mt-2 mt-md-0 d-flex align-items-center">
            <span :class="statusBadge(p.status)" class="mr-2">
              {{ p.status || 'Unknown' }}
            </span>

            <router-link class="btn btn-outline-secondary btn-sm" to="/procurements">
              <i class="fas fa-arrow-left mr-1"></i>
              Back
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="container-fluid">
        <div v-if="loading" class="card shadow-sm">
          <div class="card-body text-center text-muted py-5">
            <i class="fas fa-spinner fa-spin mr-2"></i>
            Loading procurement detail...
          </div>
        </div>

        <template v-else>
          <!-- Summary Info Boxes -->
          <div class="row">
            <div class="col-lg-3 col-md-6 col-sm-6">
              <div class="info-box shadow-sm">
                <span class="info-box-icon bg-info">
                  <i class="fas fa-tags"></i>
                </span>
                <div class="info-box-content">
                  <span class="info-box-text">Type</span>
                  <span class="info-box-number">{{ p.procurement_type || '-' }}</span>
                </div>
              </div>
            </div>

            <div class="col-lg-3 col-md-6 col-sm-6">
              <div class="info-box shadow-sm">
                <span class="info-box-icon bg-success">
                  <i class="fas fa-random"></i>
                </span>
                <div class="info-box-content">
                  <span class="info-box-text">Method</span>
                  <span class="info-box-number">{{ p.procurement_method || '-' }}</span>
                </div>
              </div>
            </div>

            <div class="col-lg-3 col-md-6 col-sm-6">
              <div class="info-box shadow-sm">
                <span class="info-box-icon bg-warning">
                  <i class="fas fa-building"></i>
                </span>
                <div class="info-box-content">
                  <span class="info-box-text">Authority</span>
                  <span class="info-box-number">{{ p.authority || '-' }}</span>
                </div>
              </div>
            </div>

            <div class="col-lg-3 col-md-6 col-sm-6">
              <div class="info-box shadow-sm">
                <span class="info-box-icon bg-secondary">
                  <i class="fas fa-layer-group"></i>
                </span>
                <div class="info-box-content">
                  <span class="info-box-text">Budget Stage</span>
                  <span class="info-box-number">{{ p.budget_stage || '-' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Main Detail Card -->
          <div class="card card-outline card-primary shadow-sm">
            <div class="card-header">
              <h3 class="card-title">Procurement Overview</h3>
            </div>

            <div class="card-body pb-2">
              <div class="row">
                <div class="col-md-8">
                  <div class="detail-block">
                    <label>Description</label>
                    <div class="detail-value">
                      {{ p.description || '-' }}
                    </div>
                  </div>
                </div>

                <div class="col-md-4">
                  <div class="detail-list">
                    <div class="detail-item">
                      <span>Reference No</span>
                      <strong>{{ p.reference_no || '-' }}</strong>
                    </div>
                    <div class="detail-item">
                      <span>Contract No</span>
                      <strong>{{ p.contract_no || '-' }}</strong>
                    </div>
                    <div class="detail-item">
                      <span>Status</span>
                      <strong>{{ p.status || '-' }}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card-header p-0 border-bottom-0">
              <ul class="nav nav-tabs" role="tablist">
                <li class="nav-item">
                  <a href="#" class="nav-link" :class="{ active: tab === 'amounts' }" @click.prevent="tab = 'amounts'">
                    Amounts
                  </a>
                </li>
                <li class="nav-item">
                  <a href="#" class="nav-link" :class="{ active: tab === 'events' }" @click.prevent="tab = 'events'">
                    Events / Negotiation
                  </a>
                </li>
                <li class="nav-item">
                  <a href="#" class="nav-link" :class="{ active: tab === 'documents' }"
                    @click.prevent="tab = 'documents'">
                    Documents
                  </a>
                </li>
              </ul>
            </div>

            <div class="card-body">
              <!-- Amounts -->
              <div v-if="tab === 'amounts'">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h5 class="mb-0">Amounts</h5>
                    <small class="text-muted">Manage procurement amount records</small>
                  </div>

                  <button class="btn btn-primary btn-sm" @click="openAmountCreate">
                    <i class="fas fa-plus mr-1"></i>
                    Add Amount
                  </button>
                </div>

                <div class="table-responsive">
                  <table class="table table-bordered table-hover table-striped mb-0">
                    <thead class="thead-light">
                      <tr>
                        <th>Type</th>
                        <th style="width: 110px">Currency</th>
                        <th class="text-right" style="width: 180px">Amount</th>
                        <th>Note</th>
                        <th style="width: 120px" class="text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-if="amounts.length === 0">
                        <td colspan="5" class="text-center text-muted py-4">
                          <i class="fas fa-coins d-block mb-2 empty-icon"></i>
                          No amounts found
                        </td>
                      </tr>

                      <tr v-for="a in amounts" :key="a.id">
                        <td>
                          <span class="badge badge-info">{{ a.amount_type }}</span>
                        </td>
                        <td>{{ a.currency || 'KHR' }}</td>
                        <td class="text-right font-weight-semibold">
                          {{ money(a.amount_value) }}
                        </td>
                        <td>{{ a.note || '-' }}</td>
                        <td class="text-center">
                          <button class="btn btn-outline-primary btn-xs mr-1" @click="openAmountEdit(a)">
                            <i class="fas fa-edit"></i>
                          </button>
                          <button class="btn btn-outline-danger btn-xs" @click="removeAmount(a)">
                            <i class="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <!-- Events -->
              <div v-else-if="tab === 'events'">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h5 class="mb-0">Events Timeline</h5>
                    <small class="text-muted">Track negotiation and procurement events</small>
                  </div>

                  <button class="btn btn-primary btn-sm" @click="openEventCreate">
                    <i class="fas fa-plus mr-1"></i>
                    Add Event
                  </button>
                </div>

                <div v-if="events.length === 0" class="empty-state">
                  <i class="fas fa-stream fa-2x mb-2 text-muted"></i>
                  <div>No events available</div>
                </div>

                <div v-else class="timeline timeline-inverse">
                  <div v-for="e in events" :key="e.id">
                    <i class="fas fa-flag bg-primary"></i>

                    <div class="timeline-item shadow-sm">
                      <span class="time">
                        <i class="far fa-clock"></i>
                        {{ e.event_date || '-' }}
                      </span>

                      <h3 class="timeline-header">
                        <span class="badge badge-secondary mr-2">{{ e.event_type }}</span>
                        <span v-if="p.procurement_method === 'Negotiation'" class="text-muted">
                          Negotiation Flow
                        </span>
                        <span v-else class="text-muted">
                          Procurement Event
                        </span>
                      </h3>

                      <div class="timeline-body">
                        <div class="mb-1">
                          <strong>Value:</strong>
                          {{ e.event_value ?? '-' }}
                        </div>
                        <div>
                          <strong>Remarks:</strong>
                          {{ e.remarks || '-' }}
                        </div>
                      </div>

                      <div class="timeline-footer">
                        <button class="btn btn-outline-primary btn-xs mr-1" @click="openEventEdit(e)">
                          <i class="fas fa-edit mr-1"></i>
                          Edit
                        </button>
                        <button class="btn btn-outline-danger btn-xs" @click="removeEvent(e)">
                          <i class="fas fa-trash mr-1"></i>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <i class="far fa-clock bg-gray"></i>
                  </div>
                </div>

                <div v-if="p.procurement_method === 'Negotiation'" class="alert alert-info mt-3 mb-0">
                  Suggested negotiation events:
                  <code>NEGOTIATION_INITIATED</code>,
                  <code>NEGOTIATION_INVITATION_SENT</code>,
                  <code>NEGOTIATION_MEETING_1</code>,
                  <code>NEGOTIATION_MINUTES_SIGNED</code>,
                  <code>NEGOTIATION_PRICE_APPROVED</code>,
                  <code>NEGOTIATION_COMPLETED</code>
                </div>
              </div>

              <!-- Documents -->
              <div v-else>
                <div class="row">
                  <div class="col-lg-4">
                    <div class="card card-outline card-secondary h-100">
                      <div class="card-header">
                        <h3 class="card-title">Upload Document</h3>
                      </div>

                      <div class="card-body">
                        <div class="form-group">
                          <label>Document Type</label>
                          <input v-model="docForm.doc_type" class="form-control form-control-sm"
                            placeholder="e.g. CONTRACT" />
                        </div>

                        <div class="form-group">
                          <label>Document Reference</label>
                          <input v-model="docForm.doc_reference" class="form-control form-control-sm" />
                        </div>

                        <div class="form-group">
                          <label>Document Date</label>
                          <input v-model="docForm.doc_date" type="date" class="form-control form-control-sm" />
                        </div>

                        <div class="form-group">
                          <label>Status</label>
                          <input v-model="docForm.doc_status" class="form-control form-control-sm"
                            placeholder="Approved" />
                        </div>

                        <div class="form-group">
                          <label>File</label>
                          <input type="file" class="form-control form-control-sm" @change="onFile" />
                        </div>

                        <div class="form-group mb-3">
                          <label>Notes</label>
                          <textarea v-model="docForm.notes" rows="3" class="form-control form-control-sm"></textarea>
                        </div>

                        <button class="btn btn-primary btn-sm btn-block" :disabled="uploading || !selectedFile"
                          @click="uploadDoc">
                          <span v-if="uploading">
                            <i class="fas fa-spinner fa-spin mr-1"></i>
                            Uploading...
                          </span>
                          <span v-else>
                            <i class="fas fa-upload mr-1"></i>
                            Upload Document
                          </span>
                        </button>

                        <div v-if="docError" class="alert alert-danger mt-3 mb-0">
                          {{ docError }}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="col-lg-8">
                    <div class="table-responsive">
                      <table class="table table-bordered table-hover mb-0">
                        <thead class="thead-light">
                          <tr>
                            <th>Type</th>
                            <th>Reference</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Notes</th>
                            <th>File</th>
                            <th class="text-center" style="width: 100px">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-if="documents.length === 0">
                            <td colspan="7" class="text-center text-muted py-4">
                              <i class="fas fa-folder-open d-block mb-2 empty-icon"></i>
                              No documents uploaded
                            </td>
                          </tr>

                          <tr v-for="d in documents" :key="d.id">
                            <td>{{ d.doc_type || '-' }}</td>
                            <td>{{ d.doc_reference || '-' }}</td>
                            <td>{{ d.doc_date || '-' }}</td>
                            <td>{{ d.doc_status || '-' }}</td>
                            <td>{{ d.notes || '-' }}</td>
                            <td>
                              <a v-if="d.file_url" :href="d.file_url" target="_blank">
                                {{ d.file_name || 'Open file' }}
                              </a>
                              <span v-else>-</span>
                            </td>
                            <td class="text-center">
                              <button class="btn btn-outline-danger btn-xs" @click="removeDocument(d)">
                                <i class="fas fa-trash"></i>
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              <div v-if="error" class="alert alert-danger mt-3 mb-0">
                {{ error }}
              </div>
            </div>
          </div>
        </template>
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
                    <input v-model.number="amountForm.amount_value" type="number" step="0.01" class="form-control"
                      required />
                  </div>
                </div>

                <div class="form-group mb-0">
                  <label>Note</label>
                  <input v-model="amountForm.note" class="form-control" />
                </div>
              </div>

              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="hideAmountModal">
                  Cancel
                </button>
                <button class="btn btn-primary" :disabled="savingAmount">
                  <span v-if="savingAmount">
                    <i class="fas fa-spinner fa-spin mr-1"></i>
                    Saving...
                  </span>
                  <span v-else>
                    <i class="fas fa-save mr-1"></i>
                    Save
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Event Modal -->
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
                  <input v-model.number="eventForm.event_value" type="number" step="0.01" class="form-control" />
                </div>

                <div class="form-group mb-0">
                  <label>Remarks</label>
                  <input v-model="eventForm.remarks" class="form-control" />
                </div>
              </div>

              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="hideEventModal">
                  Cancel
                </button>
                <button class="btn btn-primary" :disabled="savingEvent">
                  <span v-if="savingEvent">
                    <i class="fas fa-spinner fa-spin mr-1"></i>
                    Saving...
                  </span>
                  <span v-else>
                    <i class="fas fa-save mr-1"></i>
                    Save
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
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

function statusBadge(status) {
  const base = 'badge'
  if (status === 'Completed') return `${base} badge-success`
  if (status === 'In Progress') return `${base} badge-warning`
  if (status === 'Draft') return `${base} badge-secondary`
  if (status === 'Approved') return `${base} badge-primary`
  if (status === 'Rejected') return `${base} badge-danger`
  return `${base} badge-light`
}

function money(v) {
  const n = Number(v || 0)
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

/* Amount Modal CRUD */
const amountModal = ref(null)
const amountMode = ref('create')
const savingAmount = ref(false)
const editingAmountId = ref(null)
const amountForm = reactive({
  amount_type: '',
  currency: '',
  amount_value: null,
  note: '',
})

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
  Object.assign(amountForm, {
    amount_type: '',
    currency: '',
    amount_value: null,
    note: '',
  })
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

/* Events Modal CRUD */
const eventModal = ref(null)
const eventMode = ref('create')
const savingEvent = ref(false)
const editingEventId = ref(null)
const eventForm = reactive({
  event_type: '',
  event_date: '',
  event_value: null,
  remarks: '',
})

function openEventCreate() {
  eventMode.value = 'create'
  editingEventId.value = null
  Object.assign(eventForm, {
    event_type: '',
    event_date: '',
    event_value: null,
    remarks: '',
  })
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

/* Documents Upload */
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
.content-wrapper {
  background: #f4f6f9;
}

.card {
  border: 0;
  box-shadow:
    0 0 1px rgba(0, 0, 0, 0.06),
    0 2px 6px rgba(0, 0, 0, 0.06);
}

.card-outline.card-primary {
  border-top: 3px solid #007bff;
}

.info-box {
  min-height: 90px;
  border-radius: 0.35rem;
}

.info-box .info-box-number {
  font-size: 1rem;
  line-height: 1.35;
  white-space: normal;
}

.detail-block label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #6c757d;
  margin-bottom: 0.35rem;
  text-transform: uppercase;
}

.detail-value {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.35rem;
  padding: 0.85rem 1rem;
  min-height: 88px;
}

.detail-list {
  border: 1px solid #e9ecef;
  border-radius: 0.35rem;
  overflow: hidden;
  background: #fff;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 0.9rem;
  border-bottom: 1px solid #edf0f2;
}

.detail-item:last-child {
  border-bottom: 0;
}

.detail-item span {
  color: #6c757d;
}

.nav-tabs .nav-link {
  color: #495057;
  font-weight: 500;
}

.nav-tabs .nav-link.active {
  font-weight: 600;
  color: #007bff;
}

.table thead th {
  background: #f8f9fa;
  color: #495057;
  font-size: 0.82rem;
  font-weight: 600;
  border-bottom-width: 1px;
}

.table td,
.table th {
  vertical-align: middle;
}

.font-weight-semibold {
  font-weight: 600;
}

.empty-state {
  border: 1px dashed #ced4da;
  border-radius: 0.35rem;
  padding: 2rem 1rem;
  text-align: center;
  color: #6c757d;
  background: #fafbfc;
}

.empty-icon {
  font-size: 1.5rem;
  opacity: 0.5;
}

.timeline {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline>div>.timeline-item {
  border-radius: 0.35rem;
}

.badge {
  font-size: 0.75rem;
  font-weight: 600;
}

.btn-xs {
  padding: 0.15rem 0.45rem;
  font-size: 0.75rem;
  line-height: 1.3;
}

@media (max-width: 768px) {
  .detail-item {
    flex-direction: column;
    gap: 0.25rem;
  }
}
</style>