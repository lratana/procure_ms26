<template>
  <div class="content-wrapper">
    <section class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1 class="m-0 text-dark">Procurements</h1>
            <ol class="breadcrumb float-sm-right">
              <li class="breadcrumb-item"><router-link to="/">Home</router-link></li>
              <li class="breadcrumb-item active">Procurements</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="container-fluid">
        <div class="card card-primary card-outline shadow-sm">
          <!-- Card Header -->
          <div class="card-header d-flex flex-wrap justify-content-between align-items-center">
            <h3 class="card-title mb-0">
              <i class="fas fa-list mr-2 text-primary"></i>Procurement Records
            </h3>
            <router-link class="btn btn-success btn-sm" to="/procurements/create">
              <i class="fas fa-plus mr-1"></i> Add New
            </router-link>
          </div>

          <!-- Card Body -->
          <div class="card-body">
            <!-- Filters -->
            <div class="row mb-3">
              <div class="col-md-4 mb-2 mb-md-0">
                <label class="small text-muted mb-1">Search</label>
                <div class="input-group">
                  <div class="input-group-prepend">
                    <span class="input-group-text"><i class="fas fa-search text-muted"></i></span>
                  </div>
                  <input
                    v-model="search"
                    class="form-control"
                    placeholder="Reference / Contract / Description..."
                  />
                </div>
              </div>

              <div class="col-md-3 mb-2 mb-md-0">
                <label class="small text-muted mb-1">Status</label>
                <select v-model="filterStatus" class="form-control">
                  <option value="">All Status</option>
                  <option value="Planned">📋 Planned</option>
                  <option value="In Progress">⏳ In Progress</option>
                  <option value="Completed">✅ Completed</option>
                </select>
              </div>

              <div class="col-md-3 mb-2 mb-md-0">
                <label class="small text-muted mb-1">Method</label>
                <select v-model="filterMethod" class="form-control">
                  <option value="">All Methods</option>
                  <option value="Local">🏠 Local</option>
                  <option value="International">🌍 International</option>
                  <option value="Negotiation">🤝 Negotiation</option>
                </select>
              </div>

              <div class="col-md-2 d-flex align-items-end">
                <button class="btn btn-outline-secondary btn-block" @click="resetFilters">
                  <i class="fas fa-undo mr-1"></i> Reset
                </button>
              </div>
            </div>

            <!-- Loading Skeleton -->
            <div v-if="loading" class="table-responsive">
              <table class="table table-bordered">
                <thead>
                  <tr>
                    <th v-for="i in 7" :key="i" class="bg-light">
                      <div class="skeleton-box" style="height: 14px; width: 80%"></div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="i in 5" :key="i">
                    <td v-for="j in 7" :key="j">
                      <div class="skeleton-box" style="height: 16px; width: 90%"></div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Empty State -->
            <div v-else-if="rowsFiltered.length === 0" class="text-center py-5">
              <i class="fas fa-clipboard-list fa-4x text-muted mb-3" style="opacity: 0.3"></i>
              <h5 class="text-muted mb-1">No procurements found</h5>
              <p class="text-muted mb-3">
                Try adjusting your filters or add a new procurement record.
              </p>
              <router-link class="btn btn-primary" to="/procurements/create">
                <i class="fas fa-plus mr-1"></i> Add New Procurement
              </router-link>
            </div>

            <!-- Data Table -->
            <div v-else class="table-responsive">
              <table class="table table-bordered table-hover dataTable align-middle">
                <thead class="bg-light">
                  <tr>
                    <th style="width: 140px">Reference</th>
                    <th style="width: 160px">Contract</th>
                    <th style="width: 130px">Type</th>
                    <th style="width: 140px">Method</th>
                    <th>Description</th>
                    <th style="width: 140px">Status</th>
                    <th class="text-center" style="width: 170px">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="r in rowsFiltered" :key="r.id" class="fade-in-row">
                    <td class="font-weight-medium">{{ r.reference_no || '-' }}</td>
                    <td>{{ r.contract_no || '-' }}</td>
                    <td>
                      <span class="badge badge-info">{{ r.procurement_type || '-' }}</span>
                    </td>
                    <td>
                      <span class="badge badge-secondary">{{ r.procurement_method || '-' }}</span>
                    </td>
                    <td>
                      <span
                        class="text-truncate d-block"
                        style="max-width: 300px"
                        :title="r.description"
                      >
                        {{ r.description || '-' }}
                      </span>
                    </td>
                    <td>
                      <span class="badge" :class="statusBadge(r.status)">
                        <i :class="statusIcon(r.status)" class="mr-1"></i>{{ r.status }}
                      </span>
                    </td>
                    <td class="text-center">
                      <div class="btn-group btn-group-sm">
                        <router-link
                          :to="`/procurements/${r.id}`"
                          class="btn btn-info"
                          title="View"
                        >
                          <i class="fas fa-eye"></i>
                        </router-link>
                        <button class="btn btn-warning" @click="openEdit(r)" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger" @click="remove(r)" title="Delete">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Error Alert -->
            <div
              v-if="error"
              class="alert alert-danger alert-dismissible fade show mt-3"
              role="alert"
            >
              <i class="fas fa-exclamation-circle mr-2"></i>
              {{ error }}
              <button type="button" class="close" @click="error = ''" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
          </div>

          <!-- Card Footer (Pagination placeholder) -->
          <div class="card-footer clearfix" v-if="!loading && rowsFiltered.length > 0">
            <small class="text-muted float-left"
              >Showing {{ rowsFiltered.length }} of {{ rows.length }} records</small
            >
            <!-- Add pagination component here if needed -->
          </div>
        </div>
      </div>
    </section>

    <!-- Edit Modal (rendered at root level for proper mounting) -->
    <Teleport to="body">
      <ProcurementEditModal
        ref="editModal"
        :modelValue="!!selected"
        :procurement="selected"
        @updated="handleUpdated"
        @closed="selected = null"
      />
    </Teleport>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { listProcurements, deleteProcurement } from '@/services/procurements.service'
import ProcurementEditModal from './ProcurementEditModal.vue'

const rows = ref([])
const loading = ref(true)
const error = ref('')
const selected = ref(null)

const search = ref('')
const filterStatus = ref('')
const filterMethod = ref('')

const editModal = ref(null)

onMounted(async () => {
  await load()
})

async function load() {
  loading.value = true
  error.value = ''
  try {
    rows.value = await listProcurements()
  } catch (e) {
    error.value = e?.message || 'Failed to load procurements'
  } finally {
    loading.value = false
  }
}

function openEdit(row) {
  selected.value = { ...row }
  // Modal handles its own show/hide via v-model
}

function handleUpdated() {
  selected.value = null
  load() // Refresh list
}

function resetFilters() {
  search.value = ''
  filterStatus.value = ''
  filterMethod.value = ''
}

function statusBadge(status) {
  const map = {
    Completed: 'badge-success',
    'In Progress': 'badge-warning',
    Planned: 'badge-secondary',
    Cancelled: 'badge-danger',
  }
  return `badge ${map[status] || 'badge-secondary'}`
}

function statusIcon(status) {
  const map = {
    Completed: 'fas fa-check-circle',
    'In Progress': 'fas fa-hourglass-half',
    Planned: 'fas fa-clipboard',
    Cancelled: 'fas fa-times-circle',
  }
  return map[status] || 'fas fa-circle'
}

const rowsFiltered = computed(() => {
  const q = search.value.toLowerCase().trim()
  return rows.value.filter((r) => {
    const matchesSearch =
      !q ||
      (r.reference_no || '').toLowerCase().includes(q) ||
      (r.contract_no || '').toLowerCase().includes(q) ||
      (r.description || '').toLowerCase().includes(q)
    const matchesStatus = !filterStatus.value || r.status === filterStatus.value
    const matchesMethod = !filterMethod.value || r.procurement_method === filterMethod.value
    return matchesSearch && matchesStatus && matchesMethod
  })
})

async function remove(row) {
  const refNo = row.reference_no || row.contract_no || 'this procurement'
  if (!confirm(`Are you sure you want to delete "${refNo}"?`)) return
  try {
    await deleteProcurement(row.id)
    await load()
  } catch (e) {
    error.value = e?.message || 'Failed to delete procurement'
  }
}
</script>

<style scoped>
/* AdminLTE-friendly scoped styles */
.card-primary.card-outline {
  border-top: 3px solid #007bff;
}

.dataTable thead th {
  font-size: 0.8rem;
  font-weight: 600;
  color: #495057;
  background-color: #f8f9fa;
  white-space: nowrap;
}

.dataTable tbody td {
  vertical-align: middle;
  padding: 0.75rem;
}

.dataTable tbody tr:hover {
  background-color: rgba(0, 123, 255, 0.03);
}

.dataTable .btn-group .btn {
  border-radius: 0.25rem !important;
  margin: 0 1px;
}

.badge {
  font-weight: 500;
  padding: 0.35em 0.65em;
}

.skeleton-box {
  background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

.fade-in-row {
  animation: adminlte-fadeInRow 0.25s ease-out both;
}

.fade-in-row:nth-child(1) {
  animation-delay: 0.03s;
}

.fade-in-row:nth-child(2) {
  animation-delay: 0.06s;
}

.fade-in-row:nth-child(3) {
  animation-delay: 0.09s;
}

.fade-in-row:nth-child(4) {
  animation-delay: 0.12s;
}

.fade-in-row:nth-child(5) {
  animation-delay: 0.15s;
}

@keyframes adminlte-fadeInRow {
  from {
    opacity: 0;
    transform: translateY(4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .card-header {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 0.75rem;
  }

  .card-header .btn {
    width: 100%;
  }

  .dataTable .btn-group {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
  }

  .dataTable .btn-group .btn {
    flex: 1 1 auto;
    min-width: 36px;
  }
}
</style>
