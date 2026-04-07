<template>
  <div class="content-wrapper">
    <section class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1 class="m-0 text-dark">Contracts Dashboard</h1>
            <p class="text-muted mb-0">
              Overview of contract performance & fiscal year distribution
            </p>
          </div>
          <div class="col-sm-6 text-right">
            <button class="btn btn-outline-primary btn-sm" @click="loadData" :disabled="loading">
              <i :class="loading ? 'fas fa-circle-notch fa-spin' : 'fas fa-sync-alt'"></i>
              {{ loading ? 'Loading...' : 'Refresh' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="container-fluid">
        <!-- Loading Skeletons -->
        <div v-if="loading" class="row mb-4">
          <div v-for="i in 4" :key="i" class="col-lg-3 col-md-6">
            <div
              class="small-box bg-gray-dark d-flex align-items-center justify-content-center"
              style="min-height: 120px"
            >
              <div class="w-75">
                <div class="skeleton-box mb-2" style="height: 14px; width: 45%"></div>
                <div class="skeleton-box" style="height: 22px; width: 60%"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary Cards -->
        <div v-else class="row mb-4">
          <div class="col-lg-3 col-6">
            <div class="small-box bg-info">
              <div class="inner">
                <h3>{{ totalContracts }}</h3>
                <p>Total Contracts</p>
              </div>
              <div class="icon"><i class="fas fa-file-signature"></i></div>
            </div>
          </div>

          <div class="col-lg-3 col-6">
            <div class="small-box bg-success">
              <div class="inner">
                <h3>{{ activeContracts }}</h3>
                <p>Active Contracts</p>
              </div>
              <div class="icon"><i class="fas fa-check-circle"></i></div>
            </div>
          </div>

          <div class="col-lg-3 col-6">
            <div class="small-box bg-danger">
              <div class="inner">
                <h3>{{ expiredContracts }}</h3>
                <p>Expired Contracts</p>
              </div>
              <div class="icon"><i class="fas fa-times-circle"></i></div>
            </div>
          </div>

          <div class="col-lg-3 col-6">
            <div class="small-box bg-warning">
              <div class="inner">
                <h3>{{ currentFYContracts }}</h3>
                <p>{{ currentFYLabel }} Contracts</p>
              </div>
              <div class="icon"><i class="fas fa-calendar-alt"></i></div>
            </div>
          </div>
        </div>

        <!-- Fiscal Year Stats Table -->
        <div class="card card-primary card-outline">
          <div class="card-header">
            <h3 class="card-title">
              <i class="fas fa-chart-bar mr-1"></i> Contracts by Fiscal Year
            </h3>
          </div>
          <div class="card-body">
            <div v-if="fyStats.length === 0" class="text-center py-5 text-muted">
              <i class="fas fa-inbox fa-3x mb-3" style="opacity: 0.3"></i>
              <p class="mb-0">No contract statistics available yet.</p>
              <small class="text-muted">Data will appear once contracts are added.</small>
            </div>

            <div v-else class="table-responsive">
              <table class="table table-bordered table-hover dataTable align-middle">
                <thead class="bg-light">
                  <tr>
                    <th>Fiscal Year</th>
                    <th class="text-center">Total</th>
                    <th class="text-center">Active</th>
                    <th class="text-center">Expired</th>
                    <th class="text-center">Distribution</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in fyStats" :key="item.fiscal_year" class="fade-in-row">
                    <td class="font-weight-medium">{{ item.fiscal_year }}</td>
                    <td class="text-center">{{ item.total }}</td>
                    <td class="text-center">
                      <span class="badge badge-success px-2 py-1">{{ item.active }}</span>
                    </td>
                    <td class="text-center">
                      <span class="badge badge-danger px-2 py-1">{{ item.expired }}</span>
                    </td>
                    <td class="text-center">
                      <div class="progress" style="height: 8px">
                        <div
                          class="progress-bar bg-success"
                          :style="{ width: percent(item.active, item.total) }"
                          role="progressbar"
                        ></div>
                        <div
                          class="progress-bar bg-danger"
                          :style="{ width: percent(item.expired, item.total) }"
                          role="progressbar"
                        ></div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Error State -->
        <div v-if="error" class="alert alert-danger alert-dismissible fade show mt-3" role="alert">
          <i class="fas fa-exclamation-circle mr-2"></i>
          {{ error }}
          <button type="button" class="close" @click="error = ''" aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { listProcurements } from '@/services/procurements.service'

const rows = ref([])
const error = ref('')
const loading = ref(true)

onMounted(async () => {
  await loadData()
})

async function loadData() {
  loading.value = true
  error.value = ''
  try {
    const all = await listProcurements()
    rows.value = all.filter((r) => r.procurement_type === 'Contract')
  } catch (e) {
    error.value = e?.message || 'Failed to load dashboard statistics'
  } finally {
    loading.value = false
  }
}

const currentFYLabel = computed(() => `FY ${new Date().getFullYear()}`)

const totalContracts = computed(() => rows.value.length)

const activeContracts = computed(
  () => rows.value.filter((r) => (r.contract_status || r.status) === 'Active').length,
)

const expiredContracts = computed(
  () => rows.value.filter((r) => (r.contract_status || r.status) === 'Expired').length,
)

const currentFYContracts = computed(
  () => rows.value.filter((r) => r.fiscal_year === currentFYLabel.value).length,
)

const fyStats = computed(() => {
  const grouped = {}
  rows.value.forEach((row) => {
    const fy = row.fiscal_year || 'Unknown'
    const status = row.contract_status || row.status || 'Unknown'
    if (!grouped[fy]) {
      grouped[fy] = { fiscal_year: fy, total: 0, active: 0, expired: 0 }
    }
    grouped[fy].total += 1
    if (status === 'Active') grouped[fy].active += 1
    if (status === 'Expired') grouped[fy].expired += 1
  })
  return Object.values(grouped).sort((a, b) => a.fiscal_year.localeCompare(b.fiscal_year))
})

function percent(part, total) {
  if (!total) return '0%'
  return `${Math.round((part / total) * 100)}%`
}
</script>

<style scoped>
/* AdminLTE-friendly scoped overrides */
.small-box {
  border-radius: 0.25rem;
  position: relative;
  display: block;
  margin-bottom: 1.25rem;
  box-shadow:
    0 0 1px rgba(0, 0, 0, 0.125),
    0 1px 3px rgba(0, 0, 0, 0.2);
}

.small-box > .inner {
  padding: 10px;
}

.small-box > .icon {
  transition: all 0.3s linear;
  position: absolute;
  top: 15px;
  right: 15px;
  z-index: 0;
  font-size: 70px;
  color: rgba(0, 0, 0, 0.15);
}

.card-primary.card-outline {
  border-top: 3px solid #007bff;
}

.dataTable thead th {
  font-size: 0.8rem;
  font-weight: 600;
  color: #495057;
  background-color: #f8f9fa;
}

.dataTable tbody td {
  vertical-align: middle;
  padding: 0.75rem;
}

.dataTable tbody tr:hover {
  background-color: rgba(0, 0, 0, 0.02);
}

.progress {
  background-color: #e9ecef;
  border-radius: 0.25rem;
  overflow: hidden;
}

.fade-in-row {
  animation: adminlte-fadeInRow 0.3s ease-out both;
}

.fade-in-row:nth-child(1) {
  animation-delay: 0.05s;
}

.fade-in-row:nth-child(2) {
  animation-delay: 0.1s;
}

.fade-in-row:nth-child(3) {
  animation-delay: 0.15s;
}

.fade-in-row:nth-child(4) {
  animation-delay: 0.2s;
}

@keyframes adminlte-fadeInRow {
  from {
    opacity: 0;
    transform: translateY(6px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.skeleton-box {
  background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
  background-size: 200% 100%;
  animation: adminlte-shimmer 1.5s infinite;
  border-radius: 4px;
}

@keyframes adminlte-shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

/* Responsive tweaks for AdminLTE */
@media (max-width: 768px) {
  .small-box {
    margin-bottom: 0.75rem;
  }

  .dataTable .progress {
    width: 60px !important;
    margin: 0 auto;
  }
}
</style>
