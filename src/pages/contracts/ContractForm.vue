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
                  <label>Contract ID <span class="text-danger">*</span></label>
                  <div class="input-group">
                    <input v-model="form.project_id" type="text" class="form-control" placeholder="e.g. CTR-2026-0001"
                      @input="formatProjectId" required />
                    <div class="input-group-append">
                      <button type="button" class="btn btn-outline-primary" @click="generateProjectId"
                        :disabled="loading || saving">
                        Auto
                      </button>
                    </div>
                  </div>
                  <small v-if="projectIdError" class="text-danger">
                    {{ projectIdError }}
                  </small>
                  <small v-else class="text-muted">
                    Format: CTR-YYYY-0001
                  </small>
                </div>

                <div class="form-group">
                  <label>Project Name <span class="text-danger">*</span></label>
                  <input v-model="form.project_name" type="text" class="form-control" placeholder="Enter project name"
                    required />
                </div>

                <div class="form-group">
                  <label>Description <span class="text-danger">*</span></label>
                  <textarea v-model="form.description" rows="4" class="form-control" placeholder="Enter description"
                    required></textarea>
                </div>

                <div class="form-group">
                  <label>Contract Date <span class="text-danger">*</span></label>
                  <input v-model="form.contract_date" type="date" class="form-control" required />
                </div>

                <div class="form-group">
                  <label>Contract Period Days <span class="text-danger">*</span></label>
                  <input v-model.number="form.contract_period_days" type="number" min="0" step="1" class="form-control"
                    placeholder="Number of days" required />
                </div>

                <div class="form-group">
                  <label>Contract Amount (Million) <span class="text-danger">*</span></label>
                  <input v-model.number="form.contract_amount" type="number" min="0" step="0.01" class="form-control"
                    placeholder="Enter contract amount" required />
                </div>

                <div class="form-group">
                  <label>Fiscal Year (Auto)</label>
                  <input :value="form.fiscal_year" type="text" class="form-control" readonly />
                </div>

                <div class="form-group">
                  <label>Fiscal Year Number (Auto)</label>
                  <input :value="form.fiscal_year_number" type="number" class="form-control" readonly />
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
                  <input :value="form.contract_remaining_days" type="number" class="form-control" readonly />
                </div>

                <div class="form-group">
                  <label>Contract Expired Days (Auto)</label>
                  <input :value="form.contract_expired_days" type="number" class="form-control" readonly />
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

            <!-- DYNAMIC STAGES -->
            <div class="mt-4">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <h5 class="mb-0">Stages</h5>
                  <small class="text-muted">User can add or remove stages manually</small>
                </div>

                <button type="button" class="btn btn-outline-primary btn-sm" @click="addStage">
                  <i class="fas fa-plus mr-1"></i> Add Stage
                </button>
              </div>

              <div v-for="(stage, index) in form.stages" :key="index" class="border rounded p-3 mb-2 bg-light">
                <div class="row">
                  <div class="col-md-3">
                    <label class="small text-muted">Stage Label</label>
                    <input v-model="stage.label" type="text" class="form-control"
                      :placeholder="`e.g. Stage ${index + 1}`" />
                  </div>

                  <div class="col-md-3">
                    <label class="small text-muted">Percent (%)</label>
                    <input v-model.number="stage.percent" type="number" min="0" max="100" step="0.01"
                      class="form-control" placeholder="0.00" />
                  </div>

                  <div class="col-md-4">
                    <label class="small text-muted">
                      Amount (Manual)
                      <span class="text-muted small">(optional)</span>
                    </label>
                    <input v-model.number="stage.amount" type="number" min="0" step="0.01" class="form-control"
                      placeholder="Manual amount" />
                  </div>

                  <div class="col-md-2 d-flex align-items-end">
                    <button type="button" class="btn btn-outline-danger btn-block" @click="removeStage(index)">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </div>

                <div class="mt-2">
                  <small class="text-muted">
                    Calculated Amount:
                    <strong>
                      {{
                        formatAmount(
                          stage.amount != null && stage.amount !== ''
                            ? Number(stage.amount)
                            : (Number(form.contract_amount || 0) * Number(stage.percent || 0)) / 100
                        )
                      }}
                    </strong>
                  </small>
                </div>
              </div>

              <div v-if="form.stages.length === 0" class="text-muted small border rounded p-3">
                No stage added yet.
              </div>

              <div class="form-group mt-3">
                <label>Total Stage (%)</label>
                <input :value="totalStagePercent" type="number" class="form-control" readonly />
                <small :class="totalStagePercent > 100 ? 'text-danger' : 'text-muted'">
                  Total should not exceed 100%
                </small>
              </div>
            </div>

            <!-- HANDOVER DATES -->
            <div class="mt-4">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <h5 class="mb-0">Handover Dates</h5>
                  <small class="text-muted">User can add or remove handover date fields</small>
                </div>

                <button type="button" class="btn btn-outline-primary btn-sm" @click="addHandoverDate">
                  <i class="fas fa-plus mr-1"></i> Add Field
                </button>
              </div>

              <div v-for="(item, index) in form.handover_dates" :key="index" class="border rounded p-3 mb-2 bg-light">
                <div class="row">
                  <div class="col-md-5">
                    <label class="small text-muted">Label</label>
                    <input v-model="item.label" type="text" class="form-control" placeholder="e.g. Stage 1" />
                  </div>

                  <div class="col-md-5">
                    <label class="small text-muted">Date</label>
                    <input v-model="item.date" type="date" class="form-control" />
                  </div>

                  <div class="col-md-2 d-flex align-items-end">
                    <button type="button" class="btn btn-outline-danger btn-block" @click="removeHandoverDate(index)">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div v-if="form.handover_dates.length === 0" class="text-muted small border rounded p-3">
                No handover date added yet.
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-light" @click="hide">Cancel</button>

            <button type="button" class="btn btn-secondary" :disabled="saving" @click="fillSampleRow">
              <i class="fas fa-database"></i> Sample
            </button>

            <button type="button" class="btn btn-secondary" :disabled="saving" @click="saveDraft">
              <i class="far fa-file-alt"></i> Draft
            </button>

            <button type="submit" class="btn btn-primary" :disabled="saving">
              <span v-if="saving">
                <i class="fas fa-spinner fa-spin"></i> Saving...
              </span>
              <span v-else>
                <i class="far fa-save"></i> Save
              </span>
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
  listProcurements
} from '@/services/procurements.service'

const emit = defineEmits(['saved'])

const modalRef = ref(null)
const saving = ref(false)
const loading = ref(false)
const error = ref('')
const editingId = ref(null)
const existingProjectIds = ref([])
const projectIdError = ref('')

const isEdit = computed(() => !!editingId.value)

const form = reactive({
  project_id: '',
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

  contract_status: '',
  handover_dates: [],
  stages: []
})

const totalStagePercent = computed(() => {
  return form.stages.reduce((sum, item) => sum + Number(item.percent || 0), 0)
})

function show() {
  $(modalRef.value).modal('show')
}

function hide() {
  $(modalRef.value).modal('hide')
}

function resetForm() {
  Object.assign(form, {
    project_id: '',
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
    contract_status: '',
    handover_dates: [],
    stages: []
  })

  projectIdError.value = ''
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
    Dec: '12'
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

function formatAmount(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return '0.00'
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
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
  { immediate: true }
)

/* =========================
   STAGES
========================= */

function addStage() {
  form.stages.push({
    label: `Stage ${form.stages.length + 1}`,
    percent: 0,
    amount: null
  })
}

function removeStage(index) {
  form.stages.splice(index, 1)
}

function normalizedStages(items = []) {
  return items
    .filter((item) => (item.label || '').trim() || Number(item.percent || 0) > 0 || item.amount != null)
    .map((item, index) => {
      const percent = Number(item.percent || 0)
      const manualAmount =
        item.amount !== null && item.amount !== '' && !Number.isNaN(Number(item.amount))
          ? Number(item.amount)
          : null

      return {
        label: (item.label || `Stage ${index + 1}`).trim(),
        percent,
        amount:
          manualAmount != null
            ? manualAmount
            : (Number(form.contract_amount || 0) * percent) / 100
      }
    })
}

/* =========================
   HANDOVER DATES
========================= */

function addHandoverDate() {
  form.handover_dates.push({
    label: `Stage ${form.handover_dates.length + 1}`,
    date: ''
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
      date: item.date || ''
    }))
}

/* =========================
   PROJECT ID
========================= */

function formatProjectId() {
  form.project_id = String(form.project_id || '')
    .toUpperCase()
    .replace(/\s+/g, '-')
    .replace(/[^A-Z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

  validateProjectId()
}

function extractLastSequence(ids = [], year) {
  const prefix = `CTR-${year}-`
  const matched = ids
    .filter((id) => typeof id === 'string' && id.startsWith(prefix))
    .map((id) => Number(id.replace(prefix, '')))
    .filter((n) => !Number.isNaN(n))

  if (matched.length === 0) return 0
  return Math.max(...matched)
}

async function loadExistingProjectIds() {
  try {
    const all = await listProcurements()
    existingProjectIds.value = all
      .filter((item) => item.procurement_type === 'Contract')
      .map((item) => String(item.project_id || '').trim().toUpperCase())
      .filter(Boolean)
  } catch {
    existingProjectIds.value = []
  }
}

async function generateProjectId() {
  const baseYear = form.contract_date
    ? new Date(form.contract_date).getFullYear()
    : new Date().getFullYear()

  const year = Number.isNaN(baseYear) ? new Date().getFullYear() : baseYear
  const lastSeq = extractLastSequence(existingProjectIds.value, year)

  form.project_id = `CTR-${year}-${String(lastSeq + 1).padStart(4, '0')}`
  validateProjectId()
}

function validateProjectId() {
  const current = String(form.project_id || '').trim().toUpperCase()

  if (!current) {
    projectIdError.value = 'Project ID is required'
    return false
  }

  const duplicate = existingProjectIds.value.includes(current)

  if (!isEdit.value && duplicate) {
    projectIdError.value = 'Project ID already exists'
    return false
  }

  projectIdError.value = ''
  return true
}

watch(
  () => form.project_id,
  () => {
    validateProjectId()
  }
)

/* =========================
   PAYLOAD
========================= */

function buildPayload(statusOverride = null) {
  const handoverDates = normalizedHandoverDates(form.handover_dates)
  const stages = normalizedStages(form.stages)

  return {
    project_id: String(form.project_id || '').trim().toUpperCase(),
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

    contract_status: statusOverride || form.contract_status || 'Active',

    stages,
    stage_1_percent: Number(stages[0]?.percent || 0),
    stage_2_percent: Number(stages[1]?.percent || 0),
    stage_3_percent: Number(stages[2]?.percent || 0),
    stage_1_amount: Number(stages[0]?.amount || 0),
    stage_2_amount: Number(stages[1]?.amount || 0),
    stage_3_amount: Number(stages[2]?.amount || 0),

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
    procurement_method: 'Contract'
  }
}

function applyContractData(data = {}) {
  form.project_id = String(data.project_id || '').trim()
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

  form.contract_status = data.contract_status || data.status || ''

  if (Array.isArray(data.stages) && data.stages.length > 0) {
    form.stages = data.stages.map((item, index) => ({
      label: item.label || `Stage ${index + 1}`,
      percent: Number(item.percent || 0),
      amount: item.amount ?? null
    }))
  } else {
    form.stages = []

    const legacyPercents = [
      { percent: data.stage_1_percent, amount: data.stage_1_amount, label: 'Stage 1' },
      { percent: data.stage_2_percent, amount: data.stage_2_amount, label: 'Stage 2' },
      { percent: data.stage_3_percent, amount: data.stage_3_amount, label: 'Stage 3' }
    ]

    legacyPercents.forEach((item) => {
      if (
        Number(item.percent || 0) > 0 ||
        (item.amount !== null && item.amount !== undefined && item.amount !== '')
      ) {
        form.stages.push({
          label: item.label,
          percent: Number(item.percent || 0),
          amount: item.amount ?? null
        })
      }
    })
  }

  if (Array.isArray(data.handover_dates)) {
    form.handover_dates = data.handover_dates.map((item) => ({
      label: item.label || '',
      date: parseSourceDate(item.date)
    }))
  } else {
    form.handover_dates = []

    if (data.handover_date_stage_1 || data.prepare_mef_date) {
      form.handover_dates.push({
        label: 'Stage 1',
        date: parseSourceDate(data.handover_date_stage_1 || data.prepare_mef_date)
      })
    }

    if (data.handover_date_stage_2 || data.check_building_date) {
      form.handover_dates.push({
        label: 'Stage 2',
        date: parseSourceDate(data.handover_date_stage_2 || data.check_building_date)
      })
    }
  }

  calculateContractFields()
  formatProjectId()
}

async function openCreate() {
  editingId.value = null
  error.value = ''
  resetForm()
  await loadExistingProjectIds()
  await generateProjectId()
  show()
}

async function openEdit(id) {
  editingId.value = id
  error.value = ''
  resetForm()
  loading.value = true
  await loadExistingProjectIds()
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
    project_id: 'CTR-2025-0001',
    project_name: 'Project 1',
    description:
      'សាងសង់អគារពិនិត្យសម្រាកព្យាបាលជំងឺក្នុងមន្ទីរពេទ្យ ព្រះអង្គឌួង នៅរាជធានីភ្នំពេញ (ដំណាក់កាលទី១)',
    contract_date: '04-Feb-2025',
    contract_period_days: 417,
    contract_amount: 1600,
    contract_status: 'Expired',
    stages: [
      { label: 'Stage 1', percent: 30, amount: 480 },
      { label: 'Stage 2', percent: 30, amount: 480 },
      { label: 'Stage 3', percent: 40, amount: 640 }
    ],
    handover_dates: [
      { label: 'Stage 1', date: '2025-07-21' },
      { label: 'Stage 2', date: '2026-01-04' }
    ]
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
    formatProjectId()

    if (!validateProjectId()) {
      saving.value = false
      return
    }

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
  openEdit
})
</script>