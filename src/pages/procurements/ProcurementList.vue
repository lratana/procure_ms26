<template>
  <div class="content-wrapper">
    <section class="content-header">
      <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-start flex-wrap">
          <div>
            <h1 class="m-0 text-dark">Procurements</h1>
            <p class="text-muted mb-0">Manage and monitor procurement records</p>
          </div>

          <ol class="breadcrumb float-sm-right mb-0 mt-2 mt-md-0">
            <li class="breadcrumb-item">
              <router-link to="/">Home</router-link>
            </li>
            <li class="breadcrumb-item active">Procurements</li>
          </ol>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="container-fluid">
        <!-- Summary Cards -->
        <div v-if="!loading" class="row">
          <div class="col-lg-3 col-md-6 col-sm-6">
            <div class="info-box shadow-sm">
              <span class="info-box-icon bg-primary">
                <i class="fas fa-clipboard-list"></i>
              </span>
              <div class="info-box-content">
                <span class="info-box-text">Total Records</span>
                <span class="info-box-number">{{ rows.length }}</span>
              </div>
            </div>
          </div>

          <div class="col-lg-3 col-md-6 col-sm-6">
            <div class="info-box shadow-sm">
              <span class="info-box-icon bg-warning">
                <i class="fas fa-hourglass-half"></i>
              </span>
              <div class="info-box-content">
                <span class="info-box-text">In Progress</span>
                <span class="info-box-number">{{ inProgressCount }}</span>
              </div>
            </div>
          </div>

          <div class="col-lg-3 col-md-6 col-sm-6">
            <div class="info-box shadow-sm">
              <span class="info-box-icon bg-success">
                <i class="fas fa-check-circle"></i>
              </span>
              <div class="info-box-content">
                <span class="info-box-text">Completed</span>
                <span class="info-box-number">{{ completedCount }}</span>
              </div>
            </div>
          </div>

          <div class="col-lg-3 col-md-6 col-sm-6">
            <div class="info-box shadow-sm">
              <span class="info-box-icon bg-secondary">
                <i class="fas fa-filter"></i>
              </span>
              <div class="info-box-content">
                <span class="info-box-text">Filtered</span>
                <span class="info-box-number">{{ rowsFiltered.length }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="card card-outline card-primary shadow-sm">
          <div class="card-header">
            <div class="d-flex justify-content-between align-items-center flex-wrap w-100">
              <div>
                <h3 class="card-title mb-0">
                  <i class="fas fa-list mr-2 text-primary"></i>
                  Procurement Records
                </h3>
                <small class="text-muted">Search, filter, and manage procurement records</small>
              </div>

              <router-link class="btn btn-primary btn-sm mt-2 mt-sm-0" to="/procurements/create">
                <i class="fas fa-plus mr-1"></i>
                Add New
              </router-link>
            </div>
          </div>

          <div class="card-body">
            <!-- Filters -->
            <div class="filter-panel mb-4">
              <div class="row">
                <div class="col-lg-4 col-md-6 mb-3 mb-lg-0">
                  <label class="filter-label">Search</label>
                  <div class="input-group">
                    <div class="input-group-prepend">
                      <span class="input-group-text bg-white">
                        <i class="fas fa-search text-muted"></i>
                      </span>
                    </div>
                    <input v-model="search" class="form-control" placeholder="Reference / Contract / Description..." />
                  </div>
                </div>

                <div class="col-lg-3 col-md-6 mb-3 mb-lg-0">
                  <label class="filter-label">Status</label>
                  <select v-model="filterStatus" class="form-control">
                    <option value="">All Status</option>
                    <option value="Planned">Planned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div class="col-lg-3 col-md-6 mb-3 mb-lg-0">
                  <label class="filter-label">Method</label>
                  <select v-model="filterMethod" class="form-control">
                    <option value="">All Methods</option>
                    <option value="Local">Local</option>
                    <option value="International">International</option>
                    <option value="Negotiation">Negotiation</option>
                  </select>
                </div>

                <div class="col-lg-2 col-md-6 d-flex align-items-end">
                  <button class="btn btn-outline-secondary btn-block" @click="resetFilters">
                    <i class="fas fa-undo mr-1"></i>
                    Reset
                  </button>
                </div>
              </div>
            </div>

            <!-- Loading -->
            <div v-if="loading" class="table-responsive">
              <table class="table table-bordered mb-0">
                <thead>
                  <tr>
                    <th v-for="i in 7" :key="i" class="bg-light">
                      <div class="skeleton-box" style="height: 14px; width: 80%"></div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="i in 6" :key="i">
                    <td v-for="j in 7" :key="j">
                      <div class="skeleton-box" style="height: 16px; width: 90%"></div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Empty -->
            <div v-else-if="rowsFiltered.length === 0" class="empty-state">
              <i class="fas fa-clipboard-list empty-icon"></i>
              <h5 class="mb-1">No procurements found</h5>
              <p class="text-muted mb-3">
                Try adjusting your filters or create a new procurement record.
              </p>
              <router-link class="btn btn-primary btn-sm" to="/procurements/create">
                <i class="fas fa-plus mr-1"></i>
                Add New Procurement
              </router-link>
            </div>

            <!-- Table -->
            <div v-else class="table-responsive">
              <table class="table table-bordered table-hover procurement-table mb-0">
                <thead>
                  <tr>
                    <th style="width: 150px">Reference</th>
                    <th style="width: 160px">Contract</th>
                    <th style="width: 120px">Type</th>
                    <th style="width: 140px">Method</th>
                    <th>Description</th>
                    <th style="width: 140px">Status</th>
                    <th style="width: 170px" class="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  <tr v-for="r in rowsFiltered" :key="r.id" class="fade-in-row">
                    <td class="font-weight-semibold">{{ r.reference_no || '-' }}</td>
                    <td>{{ r.contract_no || '-' }}</td>

                    <td>
                      <span class="badge badge-info badge-soft">
                        {{ r.procurement_type || '-' }}
                      </span>
                    </td>

                    <td>
                      <span class="badge badge-secondary badge-soft">
                        {{ r.procurement_method || '-' }}
                      </span>
                    </td>

                    <td>
                      <div class="description-cell">
                        <span :title="r.description || '-'">
                          {{ r.description || '-' }}
                        </span>
                      </div>
                    </td>

                    <td>
                      <span :class="statusBadge(r.status)">
                        <i :class="statusIcon(r.status)" class="mr-1"></i>
                        {{ r.status || '-' }}
                      </span>
                    </td>

                    <td class="text-center">
                      <div class="btn-group btn-group-sm action-group">
                        <router-link :to="`/procurements/${r.id}`" class="btn btn-outline-info" title="View">
                          <i class="fas fa-eye"></i>
                        </router-link>

                        <button class="btn btn-outline-warning" @click="openEdit(r)" title="Edit">
                          <i class="fas fa-edit"></i>
                        </button>

                        <button class="btn btn-outline-danger" @click="remove(r)" title="Delete">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Error -->
            <div v-if="error" class="alert alert-danger alert-dismissible fade show mt-3 mb-0" role="alert">
              <i class="fas fa-exclamation-circle mr-2"></i>
              {{ error }}
              <button type="button" class="close" @click="error = ''" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
          </div>

          <div v-if="!loading && rowsFiltered.length > 0" class="card-footer clearfix">
            <small class="text-muted float-left">
              Showing {{ rowsFiltered.length }} of {{ rows.length }} records
            </small>
          </div>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <ProcurementEditModal ref="editModal" :modelValue="selected" @updated="handleUpdated" @closed="selected = null" />
    </Teleport>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, nextTick } from 'vue'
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

async function openEdit(row) {
  selected.value = { ...row }
  await nextTick()
  editModal.value?.show?.()
}

function handleUpdated() {
  selected.value = null
  load()
}

function resetFilters() {
  search.value = ''
  filterStatus.value = ''
  filterMethod.value = ''
}

function statusBadge(status) {
  const map = {
    Completed: 'badge badge-success',
    'In Progress': 'badge badge-warning',
    Planned: 'badge badge-secondary',
    Cancelled: 'badge badge-danger',
  }
  return map[status] || 'badge badge-light'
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

const inProgressCount = computed(() =>
  rows.value.filter((r) => r.status === 'In Progress').length,
)

const completedCount = computed(() =>
  rows.value.filter((r) => r.status === 'Completed').length,
)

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
}

.filter-panel {
  background: #f8f9fa;
  border: 1px solid #edf0f2;
  border-radius: 0.5rem;
  padding: 1rem;
}

.filter-label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #6c757d;
  margin-bottom: 0.35rem;
}

.procurement-table thead th {
  background: #f8f9fa;
  color: #495057;
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
  border-bottom-width: 1px;
}

.procurement-table tbody td {
  vertical-align: middle;
  padding: 0.75rem;
}

.procurement-table tbody tr:hover {
  background-color: rgba(0, 123, 255, 0.03);
}

.description-cell {
  max-width: 320px;
}

.description-cell span {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.font-weight-semibold {
  font-weight: 600;
}

.badge {
  font-weight: 600;
  padding: 0.38em 0.7em;
  font-size: 0.74rem;
}

.badge-soft {
  border-radius: 999px;
}

.action-group .btn {
  border-radius: 0.25rem !important;
  margin: 0 1px;
}

.empty-state {
  border: 1px dashed #ced4da;
  border-radius: 0.5rem;
  padding: 3rem 1rem;
  text-align: center;
  color: #6c757d;
  background: #fafbfc;
}

.empty-icon {
  font-size: 3rem;
  opacity: 0.35;
  margin-bottom: 1rem;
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
  animation: adminlteFadeInRow 0.25s ease-out both;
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

@keyframes adminlteFadeInRow {
  from {
    opacity: 0;
    transform: translateY(4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .action-group {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
  }

  .action-group .btn {
    flex: 1 1 auto;
    min-width: 36px;
  }

  .description-cell {
    max-width: 180px;
  }
}
</style>