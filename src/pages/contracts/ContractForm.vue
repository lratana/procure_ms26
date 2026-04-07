<template>
  <div class="modal fade" tabindex="-1" role="dialog" ref="modalRef">
    <div class="modal-dialog modal-xl" role="document">
      <div class="modal-content">
        <form @submit.prevent="saveContract">
          <div class="modal-header">
            <h5 class="modal-title">
              {{ isEdit ? 'Update Contract' : 'Create Contract' }}
            </h5>
            <button type="button" class="close" @click="hide">
              <span>&times;</span>
            </button>
          </div>

          <div class="modal-body">
            <div v-if="loading" class="alert alert-info">
              <i class="fas fa-spinner fa-spin mr-1"></i> Loading contract...
            </div>

            <div v-if="error" class="alert alert-danger">
              {{ error }}
            </div>

            <div class="row">
              <!-- LEFT COLUMN -->
              <div class="col-md-6">
                <div class="form-group">
                  <label>Project ID</label>
                  <input
                    v-model.number="form.project_id"
                    type="number"
                    class="form-control"
                    placeholder="Project ID"
                  />
                </div>

                <div class="form-group">
                  <label>Project Name <span class="text-danger">*</span></label>
                  <input
                    v-model="form.project_name"
                    type="text"
                    class="form-control"
                    placeholder="Enter project name"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>Description <span class="text-danger">*</span></label>
                  <textarea
                    v-model="form.description"
                    rows="4"
                    class="form-control"
                    placeholder="Enter description"
                    required
                  ></textarea>
                </div>

                <div class="form-group">
                  <label>Contract Date <span class="text-danger">*</span></label>
                  <input v-model="form.contract_date" type="date" class="form-control" required />
                </div>

                <div class="form-group">
                  <label>Contract Period Days <span class="text-danger">*</span></label>
                  <input
                    v-model.number="form.contract_period_days"
                    type="number"
                    min="0"
                    step="1"
                    class="form-control"
                    placeholder="Number of days"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>Contract Amount (Million) <span class="text-danger">*</span></label>
                  <input
                    v-model.number="form.contract_amount"
                    type="number"
                    min="0"
                    step="0.01"
                    class="form-control"
                    placeholder="Enter contract amount"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>Fiscal Year (Auto)</label>
                  <input :value="form.fiscal_year" type="text" class="form-control" readonly />
                </div>

                <div class="form-group">
                  <label>Fiscal Year Number (Auto)</label>
                  <input
                    :value="form.fiscal_year_number"
                    type="number"
                    class="form-control"
                    readonly
                  />
                </div>
              </div>

              <!-- RIGHT COLUMN -->
              <div class="col-md-6">
                <div class="form-group">
                  <label>Expired Date (Auto)</label>
                  <input :value="form.expired_date" type="date" class="form-control" readonly />
                </div>

                <div class="form-group">
                  <label>Contract Remaining Days (Auto)</label>
                  <input
                    :value="form.contract_remaining_days"
                    type="number"
                    class="form-control"
                    readonly
                  />
                </div>

                <div class="form-group">
                  <label>Contract Expired Days (Auto)</label>
                  <input
                    :value="form.contract_expired_days"
                    type="number"
                    class="form-control"
                    readonly
                  />
                </div>

                <div class="form-group">
                  <label>Stage 1 (%)</label>
                  <input
                    v-model.number="form.stage_1_percent"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    class="form-control"
                    placeholder="Enter Stage 1 %"
                  />
                </div>

                <div class="form-group">
                  <label>Stage 2 (%)</label>
                  <input
                    v-model.number="form.stage_2_percent"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    class="form-control"
                    placeholder="Enter Stage 2 %"
                  />
                </div>

                <div class="form-group">
                  <label>Stage 3 (%)</label>
                  <input
                    v-model.number="form.stage_3_percent"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    class="form-control"
                    placeholder="Enter Stage 3 %"
                  />
                </div>

                <!-- MANUAL STAGE AMOUNTS -->
                <hr class="my-2" />
                <div class="form-group">
                  <label
                    >Stage 1 Amount (Manual)
                    <span class="text-muted small">(Overrides % calc)</span></label
                  >
                  <input
                    v-model.number="form.stage_1_amount"
                    type="number"
                    min="0"
                    step="0.01"
                    class="form-control"
                    placeholder="Manual amount"
                  />
                </div>

                <div class="form-group">
                  <label
                    >Stage 2 Amount (Manual)
                    <span class="text-muted small">(Overrides % calc)</span></label
                  >
                  <input
                    v-model.number="form.stage_2_amount"
                    type="number"
                    min="0"
                    step="0.01"
                    class="form-control"
                    placeholder="Manual amount"
                  />
                </div>

                <div class="form-group">
                  <label
                    >Stage 3 Amount (Manual)
                    <span class="text-muted small">(Overrides % calc)</span></label
                  >
                  <input
                    v-model.number="form.stage_3_amount"
                    type="number"
                    min="0"
                    step="0.01"
                    class="form-control"
                    placeholder="Manual amount"
                  />
                </div>
                <hr class="my-2" />

                <div class="form-group">
                  <label>Total Stage (%)</label>
                  <input :value="totalStagePercent" type="number" class="form-control" readonly />
                  <small :class="totalStagePercent > 100 ? 'text-danger' : 'text-muted'">
                    Total should not exceed 100%
                  </small>
                </div>

                <div class="form-group">
                  <label>Contract Status</label>
                  <select v-model="form.contract_status" class="form-control">
                    <option value="">Select Status</option>
                    <option value="Draft">Draft</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="mt-4">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <h5 class="mb-0">Handover Dates</h5>
                  <small class="text-muted">User can add or remove handover date fields</small>
                </div>

                <button
                  type="button"
                  class="btn btn-outline-primary btn-sm"
                  @click="addHandoverDate"
                >
                  <i class="fas fa-plus mr-1"></i> Add Field
                </button>
              </div>

              <div
                v-for="(item, index) in form.handover_dates"
                :key="index"
                class="border rounded p-3 mb-2 bg-light"
              >
                <div class="row">
                  <div class="col-md-5">
                    <label class="small text-muted">Label</label>
                    <input
                      v-model="item.label"
                      type="text"
                      class="form-control"
                      placeholder="e.g. Stage 1"
                    />
                  </div>

                  <div class="col-md-5">
                    <label class="small text-muted">Date</label>
                    <input v-model="item.date" type="date" class="form-control" />
                  </div>

                  <div class="col-md-2 d-flex align-items-end">
                    <button
                      type="button"
                      class="btn btn-outline-danger btn-block"
                      @click="removeHandoverDate(index)"
                    >
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div
                v-if="form.handover_dates.length === 0"
                class="text-muted small border rounded p-3"
              >
                No handover date added yet.
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-light" @click="hide">Cancel</button>

            <button
              type="button"
              class="btn btn-secondary"
              :disabled="saving"
              @click="fillSampleRow"
            >
              <i class="fas fa-database"></i> Sample
            </button>

            <button type="button" class="btn btn-secondary" :disabled="saving" @click="saveDraft">
              <i class="far fa-file-alt"></i> Draft
            </button>

            <button type="submit" class="btn btn-primary" :disabled="saving">
              <span v-if="saving"> <i class="fas fa-spinner fa-spin"></i> Saving... </span>
              <span v-else> <i class="far fa-save"></i> Save </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, watch } from 'vue'
import {
  createProcurement,
  updateProcurement,
  getProcurement,
} from '@/services/procurements.service'

const emit = defineEmits(['saved'])

const modalRef = ref(null)
const saving = ref(false)
const loading = ref(false)
const error = ref('')
const editingId = ref(null)

const isEdit = computed(() => !!editingId.value)

const form = reactive({
  project_id: null,
  project_name: '',
  description: '',
  contract_date: '',
  contract_period_days: null,
  contract_amount: null,

  fiscal_year: '',
  fiscal_year_number: null,

  expired_date: '',
  contract_remaining_days: 0,
  contract_expired_days: 0,

  stage_1_percent: 0,
  stage_2_percent: 0,
  stage_3_percent: 0,

  // Manual stage amount fields
  stage_1_amount: null,
  stage_2_amount: null,
  stage_3_amount: null,

  contract_status: '',
  handover_dates: [],
})

const totalStagePercent = computed(() => {
  return (
    Number(form.stage_1_percent || 0) +
    Number(form.stage_2_percent || 0) +
    Number(form.stage_3_percent || 0)
  )
})

function show() {
  $(modalRef.value).modal('show')
}

function hide() {
  $(modalRef.value).modal('hide')
}

function resetForm() {
  Object.assign(form, {
    project_id: null,
    project_name: '',
    description: '',
    contract_date: '',
    contract_period_days: null,
    contract_amount: null,
    fiscal_year: '',
    fiscal_year_number: null,
    expired_date: '',
    contract_remaining_days: 0,
    contract_expired_days: 0,
    stage_1_percent: 0,
    stage_2_percent: 0,
    stage_3_percent: 0,
    stage_1_amount: null,
    stage_2_amount: null,
    stage_3_amount: null,
    contract_status: '',
    handover_dates: [],
  })
}

function parseSourceDate(value) {
  if (!value) return ''
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value

  const months = {
    Jan: '01',
    Feb: '02',
    Mar: '03',
    Apr: '04',
    May: '05',
    Jun: '06',
    Jul: '07',
    Aug: '08',
    Sep: '09',
    Oct: '10',
    Nov: '11',
    Dec: '12',
  }

  const parts = String(value).trim().split('-')
  if (parts.length === 3) {
    const [dd, mon, yyyy] = parts
    if (months[mon]) return `${yyyy}-${months[mon]}-${String(dd).padStart(2, '0')}`
  }

  const d = new Date(value)
  if (!isNaN(d.getTime())) return formatDateYmd(d)
  return ''
}

function formatDateYmd(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function calculateFiscalYear(dateStr) {
  if (!dateStr) return { label: '', year: null }
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return { label: '', year: null }
  const year = d.getFullYear()
  return { label: `FY ${year}`, year }
}

function calculateContractFields() {
  const fy = calculateFiscalYear(form.contract_date)
  form.fiscal_year = fy.label
  form.fiscal_year_number = fy.year

  if (!form.contract_date || !form.contract_period_days) {
    form.expired_date = ''
    form.contract_remaining_days = 0
    form.contract_expired_days = 0
    return
  }

  const start = new Date(form.contract_date)
  if (!isNaN(start.getTime())) {
    const expiry = new Date(start)
    expiry.setDate(expiry.getDate() + Number(form.contract_period_days))
    form.expired_date = formatDateYmd(expiry)

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    expiry.setHours(0, 0, 0, 0)

    const diffMs = expiry.getTime() - today.getTime()
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

    form.contract_remaining_days = diffDays > 0 ? diffDays : 0
    form.contract_expired_days = diffDays < 0 ? Math.abs(diffDays) : 0

    if (form.contract_expired_days > 0) {
      form.contract_status = 'Expired'
    } else if (!form.contract_status || form.contract_status === 'Expired') {
      form.contract_status = 'Active'
    }
  }
}

watch(
  () => [form.contract_date, form.contract_period_days],
  () => calculateContractFields(),
  { immediate: true },
)

function addHandoverDate() {
  form.handover_dates.push({
    label: `Stage ${form.handover_dates.length + 1}`,
    date: '',
  })
}

function removeHandoverDate(index) {
  form.handover_dates.splice(index, 1)
}

function normalizedHandoverDates(items = []) {
  return items
    .filter((item) => (item.label || '').trim() || (item.date || '').trim())
    .map((item) => ({
      label: (item.label || '').trim(),
      date: item.date || '',
    }))
}

function buildPayload(statusOverride = null) {
  const handoverDates = normalizedHandoverDates(form.handover_dates)

  return {
    project_id: form.project_id,
    project_name: form.project_name,
    description: form.description,
    contract_date: form.contract_date,
    contract_period_days: Number(form.contract_period_days || 0),
    contract_amount: Number(form.contract_amount || 0),

    fiscal_year: form.fiscal_year,
    fiscal_year_number: form.fiscal_year_number,

    expired_date: form.expired_date,
    contract_remaining_days: Number(form.contract_remaining_days || 0),
    contract_expired_days: Number(form.contract_expired_days || 0),

    stage_1_percent: Number(form.stage_1_percent || 0),
    stage_2_percent: Number(form.stage_2_percent || 0),
    stage_3_percent: Number(form.stage_3_percent || 0),

    // Use manual amount if provided, otherwise fallback to % calculation
    stage_1_amount:
      form.stage_1_amount != null
        ? Number(form.stage_1_amount)
        : (Number(form.contract_amount || 0) * Number(form.stage_1_percent || 0)) / 100,
    stage_2_amount:
      form.stage_2_amount != null
        ? Number(form.stage_2_amount)
        : (Number(form.contract_amount || 0) * Number(form.stage_2_percent || 0)) / 100,
    stage_3_amount:
      form.stage_3_amount != null
        ? Number(form.stage_3_amount)
        : (Number(form.contract_amount || 0) * Number(form.stage_3_percent || 0)) / 100,

    contract_status: statusOverride || form.contract_status || 'Active',

    handover_dates: handoverDates,
    handover_date_stage_1: handoverDates[0]?.date || '',
    handover_date_stage_2: handoverDates[1]?.date || '',

    contract_number: form.project_name,
    contract_title: form.project_name,
    contract_description: form.description,
    contract_approve_date: form.contract_date,
    contract_expired_date: form.expired_date,

    reference_no: form.project_name,
    status: statusOverride || form.contract_status || 'Active',
    procurement_type: 'Contract',
    procurement_method: 'Contract',
  }
}

function applyContractData(data = {}) {
  form.project_id = data.project_id ?? null
  form.project_name = data.project_name || data.contract_title || ''
  form.description = data.description || data.contract_description || ''
  form.contract_date = parseSourceDate(data.contract_date || data.contract_approve_date)
  form.contract_period_days = data.contract_period_days ?? null
  form.contract_amount = data.contract_amount ?? null

  form.fiscal_year = data.fiscal_year || ''
  form.fiscal_year_number = data.fiscal_year_number ?? null

  form.expired_date = parseSourceDate(data.expired_date || data.contract_expired_date)
  form.contract_remaining_days = data.contract_remaining_days ?? 0
  form.contract_expired_days = data.contract_expired_days ?? 0

  form.stage_1_percent = data.stage_1_percent ?? 0
  form.stage_2_percent = data.stage_2_percent ?? 0
  form.stage_3_percent = data.stage_3_percent ?? 0

  form.stage_1_amount = data.stage_1_amount ?? null
  form.stage_2_amount = data.stage_2_amount ?? null
  form.stage_3_amount = data.stage_3_amount ?? null

  form.contract_status = data.contract_status || data.status || ''

  if (Array.isArray(data.handover_dates)) {
    form.handover_dates = data.handover_dates.map((item) => ({
      label: item.label || '',
      date: parseSourceDate(item.date),
    }))
  } else {
    form.handover_dates = []

    if (data.handover_date_stage_1 || data.prepare_mef_date) {
      form.handover_dates.push({
        label: 'Stage 1',
        date: parseSourceDate(data.handover_date_stage_1 || data.prepare_mef_date),
      })
    }

    if (data.handover_date_stage_2 || data.check_building_date) {
      form.handover_dates.push({
        label: 'Stage 2',
        date: parseSourceDate(data.handover_date_stage_2 || data.check_building_date),
      })
    }
  }

  calculateContractFields()
}

async function openCreate() {
  editingId.value = null
  error.value = ''
  resetForm()
  show()
}

async function openEdit(id) {
  editingId.value = id
  error.value = ''
  resetForm()
  loading.value = true
  show()

  try {
    const data = await getProcurement(id)
    if (!data) {
      error.value = 'Contract not found'
      return
    }
    applyContractData(data)
  } catch (e) {
    error.value = e?.message || 'Failed to load contract'
  } finally {
    loading.value = false
  }
}

function fillSampleRow() {
  applyContractData({
    project_id: 1,
    project_name: 'Project 1',
    description:
      'សាងសង់អគារពិនិត្យសម្រាកព្យាបាលជំងឺក្នុងមន្ទីរពេទ្យ ព្រះអង្គឌួង នៅរាជធានីភ្នំពេញ (ដំណាក់កាលទី១)',
    contract_date: '04-Feb-2025',
    contract_period_days: 417,
    contract_amount: 1600,
    contract_status: 'Expired',
    stage_1_percent: 30,
    stage_2_percent: 30,
    stage_3_percent: 40,
    stage_1_amount: 480,
    stage_2_amount: 480,
    stage_3_amount: 640,
    handover_dates: [
      { label: 'Stage 1', date: '2025-07-21' },
      { label: 'Stage 2', date: '2026-01-04' },
    ],
  })
}

async function saveDraft() {
  await save('Draft')
}

async function saveContract() {
  await save()
}

async function save(statusOverride = null) {
  saving.value = true
  error.value = ''

  try {
    calculateContractFields()

    if (totalStagePercent.value > 100) {
      error.value = 'Total stage percentage cannot exceed 100%'
      saving.value = false
      return
    }

    const payload = buildPayload(statusOverride)

    if (isEdit.value) {
      await updateProcurement(editingId.value, payload)
    } else {
      await createProcurement(payload)
    }

    hide()
    emit('saved')
  } catch (e) {
    error.value = e?.message || 'Failed to save contract'
  } finally {
    saving.value = false
  }
}

defineExpose({
  show,
  hide,
  openCreate,
  openEdit,
})
</script>
