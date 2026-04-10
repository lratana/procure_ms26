<template>
  <div class="content-wrapper">
    <section class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1 class="m-0 text-dark">Contracts Management</h1>
            <p class="text-muted mb-0">Track, filter, and manage all contract records</p>
          </div>

          <div class="col-sm-6">
            <ol class="breadcrumb float-sm-right">
              <li class="breadcrumb-item">
                <router-link to="/">Home</router-link>
              </li>
              <li class="breadcrumb-item active">Contracts</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="container-fluid">
        <!-- Filters -->
        <div class="card card-outline card-primary shadow-sm">
          <div class="card-header">
            <h3 class="card-title mb-0">
              <i class="fas fa-filter mr-2"></i>
              Filter Contracts
            </h3>
          </div>

          <div class="card-body">
            <div class="row">
              <div class="col-md-3 mb-2">
                <label class="small text-muted mb-1">Fiscal Year</label>
                <select v-model="filterFY" class="form-control">
                  <option value="">All Years</option>
                  <option v-for="fy in fiscalYears" :key="fy" :value="fy">
                    {{ fy }}
                  </option>
                </select>
              </div>

              <div class="col-md-3 mb-2">
                <label class="small text-muted mb-1">Status</label>
                <select v-model="filterStatus" class="form-control">
                  <option value="">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Expired">Expired</option>
                  <option value="Draft">Draft</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div class="col-md-3 mb-2">
                <label class="small text-muted mb-1">Sort By</label>
                <select v-model="sortBy" class="form-control">
                  <option value="expiry_asc">Expiry: Soonest</option>
                  <option value="expiry_desc">Expiry: Latest</option>
                  <option value="date_desc">Contract Date: Newest</option>
                  <option value="date_asc">Contract Date: Oldest</option>
                  <option value="title_asc">Name: A-Z</option>
                  <option value="title_desc">Name: Z-A</option>
                </select>
              </div>

              <div class="col-md-3 mb-2 d-flex align-items-end">
                <button class="btn btn-outline-secondary btn-block" @click="resetFilters">
                  <i class="fas fa-undo mr-1"></i>
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Error -->
        <div v-if="error" class="alert alert-danger mt-3">
          <i class="fas fa-exclamation-circle mr-2"></i>
          {{ error }}
        </div>

        <!-- Loading -->
        <div v-if="loading" class="card card-outline card-primary shadow-sm">
          <div class="card-body p-4 text-center text-muted">
            <i class="fas fa-spinner fa-spin mr-2"></i>
            Loading contracts...
          </div>
        </div>

        <!-- Table -->
        <CustomTable v-else title="Contract Records" :data="rowsFiltered" :columns="columns" :page-size="10">
          <template #actions>
            <button class="btn btn-primary btn-sm ml-2" @click="openCreate">
              <i class="fas fa-plus mr-1"></i>
              Add Contract
            </button>
            <button class="btn btn-success btn-sm ml-2" @click="goReport">
              <i class="fas fa-print mr-1"></i>
              Report
            </button>
          </template>
        </CustomTable>
      </div>
    </section>

    <ContractForm ref="formModal" @saved="load" />
  </div>
</template>

<script setup>
import { computed, h, onMounted, onBeforeUnmount, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import CustomTable from '@/components/includes/CustomTable.vue'
import ContractForm from '@/pages/contracts/ContractForm.vue'
import { deleteProcurement, listProcurements } from '@/services/procurements.service'

const rows = ref([])
const loading = ref(true)
const error = ref('')

const filterFY = ref('')
const filterStatus = ref('')
const sortBy = ref('expiry_asc')

const formModal = ref(null)
const router = useRouter()

/**
 * Used to refresh "Days Left" automatically.
 * Refresh every 60 seconds so computed columns can re-render.
 */
const now = ref(Date.now())
let timer = null

onMounted(async () => {
  await load()

  timer = setInterval(() => {
    now.value = Date.now()
  }, 60000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

function goReport() {
  router.push({
    name: 'contract-report',
    state: {
      rows: rowsFiltered.value
    }
  })
}

async function load() {
  loading.value = true
  error.value = ''

  try {
    const all = await listProcurements()
    rows.value = all.filter((r) => r.procurement_type === 'Contract')
  } catch (e) {
    error.value = e?.message || 'Failed to load contracts'
  } finally {
    loading.value = false
  }
}

function openCreate() {
  formModal.value?.openCreate()
}

function openEdit(row) {
  formModal.value?.openEdit(row.id)
}

function resetFilters() {
  filterFY.value = ''
  filterStatus.value = ''
  sortBy.value = 'expiry_asc'
}

function parseDate(value) {
  if (!value) return null
  if (value?.toDate && typeof value.toDate === 'function') return value.toDate()

  const d = new Date(value)
  return isNaN(d.getTime()) ? null : d
}

function formatDate(value) {
  const d = parseDate(value)
  if (!d) return '—'

  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  })
}

function formatAmount(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return '—'

  return n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

function statusText(status) {
  return status || '—'
}

function statusClass(status) {
  const map = {
    Active: 'badge-success',
    Expired: 'badge-danger',
    Draft: 'badge-secondary',
    Pending: 'badge-warning',
    Approved: 'badge-info',
    Completed: 'badge-primary'
  }

  return map[status] || 'badge-secondary'
}

function daysTextClass(days) {
  if (days === null || days === undefined) return 'text-muted'
  if (days <= 0) return 'text-danger'
  if (days <= 30) return 'text-warning'
  return 'text-success'
}

function getDaysLeft(expiredDateValue) {
  now.value

  const expiredDate = parseDate(expiredDateValue)
  if (!expiredDate) return null

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const expiry = new Date(expiredDate)
  expiry.setHours(0, 0, 0, 0)

  const diffMs = expiry.getTime() - today.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

function getContractDateTime(row) {
  const d = new Date(row.contract_date || row.contract_approve_date)
  return isNaN(d.getTime()) ? 0 : d.getTime()
}

const fiscalYears = computed(() => {
  return [...new Set(rows.value.map((r) => r.fiscal_year).filter(Boolean))].sort()
})

const rowsFiltered = computed(() => {
  let filtered = rows.value.filter((r) => {
    const fy = r.fiscal_year || ''
    const status = r.contract_status || r.status || ''

    const matchesFY = !filterFY.value || fy === filterFY.value
    const matchesStatus = !filterStatus.value || status === filterStatus.value

    return matchesFY && matchesStatus
  })

  filtered = [...filtered].sort((a, b) => {
    if (sortBy.value === 'date_desc') {
      return getContractDateTime(b) - getContractDateTime(a) // 🔥 NEWEST FIRST
    }

    if (sortBy.value === 'date_asc') {
      return getContractDateTime(a) - getContractDateTime(b)
    }

    if (sortBy.value === 'title_asc') {
      return (a.project_name || a.contract_title || '').localeCompare(
        b.project_name || b.contract_title || ''
      )
    }

    if (sortBy.value === 'title_desc') {
      return (b.project_name || b.contract_title || '').localeCompare(
        a.project_name || a.contract_title || ''
      )
    }

    const aDays = getDaysLeft(a.expired_date || a.contract_expired_date)
    const bDays = getDaysLeft(b.expired_date || b.contract_expired_date)

    const safeADays = aDays ?? Number.MAX_SAFE_INTEGER
    const safeBDays = bDays ?? Number.MAX_SAFE_INTEGER

    return sortBy.value === 'expiry_desc'
      ? safeBDays - safeADays
      : safeADays - safeBDays
  })

  return filtered
})

async function remove(row) {
  const name = row.project_name || row.contract_title || 'this contract'

  if (!confirm(`Are you sure you want to delete "${name}"?`)) return

  try {
    await deleteProcurement(row.id)
    await load()
  } catch (e) {
    error.value = e?.message || 'Failed to delete contract'
  }
}

const columns = computed(() => [
  {
    accessorKey: 'project_id',
    header: 'CONTRACT ID',
    cell: ({ row }) => row.original.project_id || '—',
    meta: { align: 'center' }
  },
  {
    accessorKey: 'project_name',
    header: 'PROJECT NAME',
    cell: ({ row }) =>
      h('div', {}, [
        h(
          'div',
          { class: 'font-weight-semibold text-dark' },
          row.original.project_name || row.original.contract_title || '—'
        ),
        h(
          'small',
          {
            class: 'text-muted d-block text-truncate',
            style: 'max-width: 260px'
          },
          row.original.description || row.original.contract_description || '—'
        )
      ]),
    meta: { align: 'left' }
  },
  {
    accessorKey: 'fiscal_year',
    header: 'FY',
    cell: ({ row }) =>
      h('span', { class: 'badge badge-secondary' }, row.original.fiscal_year || '—'),
    meta: { align: 'center' }
  },
  {
    accessorKey: 'contract_date',
    header: 'CONTRACT DATE',
    cell: ({ row }) =>
      formatDate(row.original.contract_date || row.original.contract_approve_date),
    meta: { align: 'center' }
  },
  {
    accessorKey: 'expired_date',
    header: 'EXPIRY DATE',
    cell: ({ row }) =>
      formatDate(row.original.expired_date || row.original.contract_expired_date),
    meta: { align: 'center' }
  },
  {
    accessorKey: 'contract_amount',
    header: 'AMOUNT',
    cell: ({ row }) => formatAmount(row.original.contract_amount),
    meta: { align: 'right' }
  },
  {
    id: 'days_left',
    header: 'DAYS LEFT',
    cell: ({ row }) => {
      const days = getDaysLeft(row.original.expired_date || row.original.contract_expired_date)

      return h(
        'span',
        {
          class: `font-weight-bold ${daysTextClass(days)}`
        },
        days ?? '—'
      )
    },
    meta: { align: 'center' }
  },
  {
    accessorKey: 'contract_status',
    header: 'STATUS',
    cell: ({ row }) =>
      h(
        'span',
        {
          class: `badge ${statusClass(row.original.contract_status || row.original.status)}`
        },
        statusText(row.original.contract_status || row.original.status)
      ),
    meta: { align: 'center' }
  },
  {
    id: 'stages',
    header: 'STAGES',
    cell: ({ row }) =>
      h('div', { class: 'd-flex flex-column' }, [
        h(
          'span',
          { class: 'badge badge-light text-dark mb-1' },
          `S1: ${row.original.stage_1_percent ?? 0}%`
        ),
        h(
          'span',
          { class: 'badge badge-light text-dark mb-1' },
          `S2: ${row.original.stage_2_percent ?? 0}%`
        ),
        h(
          'span',
          { class: 'badge badge-light text-dark' },
          `S3: ${row.original.stage_3_percent ?? 0}%`
        )
      ]),
    enableSorting: false,
    meta: { align: 'center' }
  },
  {
    id: 'actions',
    header: 'ACTIONS',
    cell: ({ row }) =>
      h('div', { class: 'btn-group btn-group-sm' }, [
        h(
          RouterLink,
          {
            to: `/contracts/${row.original.id}`,
            class: 'btn btn-info',
            title: 'View Details'
          },
          { default: () => h('i', { class: 'fas fa-eye' }) }
        ),
        h(
          'button',
          {
            class: 'btn btn-warning',
            title: 'Edit',
            onClick: () => openEdit(row.original)
          },
          [h('i', { class: 'fas fa-edit' })]
        ),
        h(
          'button',
          {
            class: 'btn btn-danger',
            title: 'Delete',
            onClick: () => remove(row.original)
          },
          [h('i', { class: 'fas fa-trash' })]
        )
      ]),
    enableSorting: false,
    meta: { align: 'center' }
  }
])
</script>

<style scoped>
.card-primary.card-outline {
  border-top: 3px solid #007bff;
}

.small.text-muted {
  font-weight: 500;
}

.btn-group .btn {
  border-radius: 0.25rem !important;
  margin: 0 1px;
}

.badge {
  font-weight: 500;
}

@media (max-width: 991px) {
  .content-header .row {
    row-gap: 0.75rem;
  }
}
</style>