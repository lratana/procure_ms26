<template>
    <div class="content-wrapper contract-detail-page">
        <!-- Header -->
        <section class="content-header page-header">
            <div class="container-fluid">
                <div class="row align-items-center mb-2">
                    <div class="col-sm-6">
                        <h1 class="page-title mb-1">Contract Detail</h1>
                        <p class="page-subtitle mb-0">
                            {{ contract?.project_name || contract?.contract_title || 'Untitled Contract' }}
                        </p>
                    </div>

                    <div class="col-sm-6">
                        <ol class="breadcrumb float-sm-right mb-0">
                            <li class="breadcrumb-item">
                                <router-link to="/contracts">Contracts</router-link>
                            </li>
                            <li class="breadcrumb-item active">Detail</li>
                        </ol>
                    </div>
                </div>
            </div>
        </section>

        <!-- Main -->
        <section class="content pt-3">
            <div class="container-fluid">
                <!-- Loading -->
                <div v-if="loading" class="row">
                    <div class="col-12">
                        <div class="card shadow-sm border-0">
                            <div class="card-body p-4">
                                <div class="row mb-4">
                                    <div v-for="i in 4" :key="i" class="col-lg-3 col-md-6 col-6 mb-3">
                                        <div class="summary-card skeleton-card">
                                            <div class="skeleton-icon mb-3"></div>
                                            <div class="skeleton-line w-75 mb-2"></div>
                                            <div class="skeleton-line w-50"></div>
                                        </div>
                                    </div>
                                </div>

                                <div class="card border-0 shadow-sm">
                                    <div class="card-header bg-light">
                                        <div class="skeleton-line" style="width: 200px; height: 18px"></div>
                                    </div>
                                    <div class="card-body">
                                        <div class="row">
                                            <div v-for="i in 6" :key="i" class="col-md-6 mb-3">
                                                <div class="skeleton-line w-25 mb-2"></div>
                                                <div class="skeleton-line w-100" style="height: 16px"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Success -->
                <div v-else-if="contract" class="row">
                    <div class="col-12">
                        <!-- Action bar -->
                        <div class="top-toolbar mb-3">
                            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
                                <div>
                                    <span class="status-pill" :class="statusBadgeClass">
                                        <i class="fas fa-circle mr-1 small"></i>
                                        {{ contract.contract_status || contract.status || 'Unknown' }}
                                    </span>
                                </div>

                                <div class="d-flex flex-wrap gap-2">
                                    <router-link to="/contracts" class="btn btn-light border btn-sm px-3">
                                        <i class="fas fa-arrow-left mr-1"></i>
                                        Back
                                    </router-link>

                                    <router-link v-if="contract?.id" :to="`/contracts/${contract.id}/edit`"
                                        class="btn btn-primary btn-sm px-3">
                                        <i class="fas fa-edit mr-1"></i>
                                        Edit
                                    </router-link>
                                </div>
                            </div>
                        </div>

                        <!-- Summary cards -->
                        <div class="row mb-4">
                            <div class="col-lg-3 col-md-6 col-6 mb-3">
                                <div class="summary-card gradient-primary">
                                    <div class="summary-icon">
                                        <i class="fas fa-hashtag"></i>
                                    </div>
                                    <div>
                                        <div class="summary-label">Project ID</div>
                                        <div class="summary-value">{{ contract.project_id || '—' }}</div>
                                    </div>
                                </div>
                            </div>

                            <div class="col-lg-3 col-md-6 col-6 mb-3">
                                <div class="summary-card gradient-info">
                                    <div class="summary-icon">
                                        <i class="fas fa-calendar-alt"></i>
                                    </div>
                                    <div>
                                        <div class="summary-label">Fiscal Year</div>
                                        <div class="summary-value">{{ contract.fiscal_year || '—' }}</div>
                                    </div>
                                </div>
                            </div>

                            <div class="col-lg-3 col-md-6 col-6 mb-3">
                                <div class="summary-card gradient-warning">
                                    <div class="summary-icon">
                                        <i class="fas fa-hourglass-half"></i>
                                    </div>
                                    <div>
                                        <div class="summary-label">Remaining Days</div>
                                        <div class="summary-value">{{ contract.contract_remaining_days ?? 0 }}</div>
                                    </div>
                                </div>
                            </div>

                            <div class="col-lg-3 col-md-6 col-6 mb-3">
                                <div class="summary-card" :class="statusCardClass">
                                    <div class="summary-icon">
                                        <i class="fas fa-file-signature"></i>
                                    </div>
                                    <div>
                                        <div class="summary-label">Status</div>
                                        <div class="summary-value text-uppercase">
                                            {{ contract.contract_status || contract.status || '—' }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Basic info -->
                        <div class="card section-card mb-4">
                            <div class="card-header section-header">
                                <h3 class="card-title mb-0">
                                    <i class="fas fa-info-circle mr-2 text-primary"></i>
                                    Basic Information
                                </h3>
                            </div>

                            <div class="card-body p-4">
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="detail-list">
                                            <div class="detail-row">
                                                <div class="detail-label">Project ID</div>
                                                <div class="detail-value">{{ displayValue(contract.project_id) }}</div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Project Name</div>
                                                <div class="detail-value">
                                                    {{ displayValue(contract.project_name || contract.contract_title) }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Contract Date</div>
                                                <div class="detail-value">
                                                    {{ formatDate(contract.contract_date ||
                                                        contract.contract_approve_date) }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Contract Period (Days)</div>
                                                <div class="detail-value">
                                                    {{ displayValue(contract.contract_period_days) }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Contract Amount</div>
                                                <div class="detail-value">
                                                    {{ formatAmount(contract.contract_amount) }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Fiscal Year Number</div>
                                                <div class="detail-value">
                                                    {{ displayValue(contract.fiscal_year_number) }}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-md-6">
                                        <div class="detail-list">
                                            <div class="detail-row">
                                                <div class="detail-label">Expired Date</div>
                                                <div class="detail-value">
                                                    {{ formatDate(contract.expired_date ||
                                                        contract.contract_expired_date) }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Remaining Days</div>
                                                <div class="detail-value">
                                                    {{ displayValue(contract.contract_remaining_days) }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Expired Days</div>
                                                <div class="detail-value">
                                                    {{ displayValue(contract.contract_expired_days) }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Stage 1 (%)</div>
                                                <div class="detail-value">
                                                    {{ `${contract.stage_1_percent ?? 0}%` }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Stage 2 (%)</div>
                                                <div class="detail-value">
                                                    {{ `${contract.stage_2_percent ?? 0}%` }}
                                                </div>
                                            </div>

                                            <div class="detail-row">
                                                <div class="detail-label">Stage 3 (%)</div>
                                                <div class="detail-value">
                                                    {{ `${contract.stage_3_percent ?? 0}%` }}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="description-panel mt-4">
                                    <div class="description-title">
                                        <i class="fas fa-align-left mr-2"></i>
                                        Description
                                    </div>
                                    <p class="description-text mb-0">
                                        {{ contract.description || contract.contract_description ||
                                            'No descriptionprovided.' }}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <!-- Timeline -->
                        <div class="card section-card mb-4">
                            <div class="card-header section-header">
                                <h3 class="card-title mb-0">
                                    <i class="fas fa-handshake mr-2 text-primary"></i>
                                    Handover Timeline
                                </h3>
                            </div>

                            <div class="card-body p-4">
                                <div v-if="normalizedHandoverDates.length === 0" class="empty-state">
                                    <i class="fas fa-calendar-times"></i>
                                    <h5>No handover dates</h5>
                                    <p class="mb-0">No handover dates recorded for this contract.</p>
                                </div>

                                <div v-else class="timeline-modern">
                                    <div v-for="(item, idx) in normalizedHandoverDates" :key="idx"
                                        class="timeline-item-modern">
                                        <div v-if="idx !== normalizedHandoverDates.length - 1" class="timeline-line">
                                        </div>

                                        <div class="timeline-dot">
                                            <i class="fas fa-check"></i>
                                        </div>

                                        <div class="timeline-content">
                                            <div class="timeline-date">
                                                {{ formatDate(item.date) }}
                                            </div>

                                            <div class="timeline-card">
                                                <h6 class="timeline-title mb-1">
                                                    {{ item.label || `Stage ${idx + 1}` }}
                                                </h6>
                                                <p class="timeline-text mb-0">
                                                    Milestone handover successfully recorded for
                                                    <strong>{{ item.label || `Stage ${idx + 1}` }}</strong>.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Additional -->
                        <div class="card section-card mb-4">
                            <div class="card-header section-header d-flex justify-content-between align-items-center">
                                <h3 class="card-title mb-0">
                                    <i class="fas fa-database mr-2 text-secondary"></i>
                                    Additional / Compatibility Data
                                </h3>

                                <button type="button" class="btn btn-tool collapse-btn"
                                    @click="showAdditional = !showAdditional">
                                    <i :class="showAdditional ? 'fas fa-minus' : 'fas fa-plus'"></i>
                                </button>
                            </div>

                            <transition name="fade-slide">
                                <div v-show="showAdditional" class="card-body p-4">
                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="detail-list">
                                                <div class="detail-row">
                                                    <div class="detail-label">Reference No</div>
                                                    <div class="detail-value">{{ displayValue(contract.reference_no) }}
                                                    </div>
                                                </div>

                                                <div class="detail-row">
                                                    <div class="detail-label">Contract Number</div>
                                                    <div class="detail-value">
                                                        {{ displayValue(contract.contract_number) }}
                                                    </div>
                                                </div>

                                                <div class="detail-row">
                                                    <div class="detail-label">Status (Raw)</div>
                                                    <div class="detail-value">{{ displayValue(contract.status) }}</div>
                                                </div>

                                                <div class="detail-row">
                                                    <div class="detail-label">Procurement Type</div>
                                                    <div class="detail-value">
                                                        {{ displayValue(contract.procurement_type) }}
                                                    </div>
                                                </div>

                                                <div class="detail-row">
                                                    <div class="detail-label">Procurement Method</div>
                                                    <div class="detail-value">
                                                        {{ displayValue(contract.procurement_method) }}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <div class="detail-list">
                                                <div class="detail-row">
                                                    <div class="detail-label">Legacy Stage 1 Date</div>
                                                    <div class="detail-value">
                                                        {{
                                                            formatDate(
                                                                contract.handover_date_stage_1 || contract.prepare_mef_date,
                                                            )
                                                        }}
                                                    </div>
                                                </div>

                                                <div class="detail-row">
                                                    <div class="detail-label">Legacy Stage 2 Date</div>
                                                    <div class="detail-value">
                                                        {{
                                                            formatDate(
                                                                contract.handover_date_stage_2 || contract.check_building_date,
                                                            )
                                                        }}
                                                    </div>
                                                </div>

                                                <div class="detail-row">
                                                    <div class="detail-label">Created At</div>
                                                    <div class="detail-value">{{ formatDateTime(contract.created_at) }}
                                                    </div>
                                                </div>

                                                <div class="detail-row">
                                                    <div class="detail-label">Updated At</div>
                                                    <div class="detail-value">{{ formatDateTime(contract.updated_at) }}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </transition>
                        </div>
                    </div>
                </div>

                <!-- Error -->
                <div v-else-if="error" class="row">
                    <div class="col-12">
                        <div class="alert alert-danger shadow-sm border-0">
                            <div class="d-flex justify-content-between align-items-start">
                                <div>
                                    <h5 class="mb-1">
                                        <i class="fas fa-ban mr-2"></i>
                                        Error
                                    </h5>
                                    <div>{{ error }}</div>
                                </div>
                                <button type="button" class="close" @click="error = ''">
                                    <span>&times;</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Empty -->
                <div v-else class="row">
                    <div class="col-12">
                        <div class="alert alert-warning shadow-sm border-0">No contract data available.</div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getProcurement } from '@/services/procurements.service'

const route = useRoute()
const id = route.params.id

const loading = ref(true)
const error = ref('')
const contract = ref(null)
const showAdditional = ref(false)

onMounted(() => {
    loadDetail()
})

async function loadDetail() {
    loading.value = true
    error.value = ''

    try {
        const data = await getProcurement(id)

        if (!data) {
            error.value = 'Contract not found'
            contract.value = null
            return
        }

        contract.value = { id: data.id, ...data }
    } catch (e) {
        error.value = e?.message || 'Failed to load contract detail'
        contract.value = null
    } finally {
        loading.value = false
    }
}

function displayValue(value) {
    return value === null || value === undefined || value === '' ? '—' : value
}

function parseDate(value) {
    if (!value) return null

    if (value?.toDate && typeof value.toDate === 'function') {
        return value.toDate()
    }

    if (typeof value === 'string') {
        if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
            const d = new Date(value)
            return isNaN(d.getTime()) ? null : d
        }

        const months = {
            Jan: 0,
            Feb: 1,
            Mar: 2,
            Apr: 3,
            May: 4,
            Jun: 5,
            Jul: 6,
            Aug: 7,
            Sep: 8,
            Oct: 9,
            Nov: 10,
            Dec: 11,
        }

        const match = value.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/)
        if (match) {
            const [, day, monthStr, year] = match
            const month = months[monthStr]
            if (month !== undefined) {
                const d = new Date(Number(year), month, Number(day))
                return isNaN(d.getTime()) ? null : d
            }
        }
    }

    const d = new Date(value)
    return isNaN(d.getTime()) ? null : d
}

function formatDate(value) {
    const d = parseDate(value)
    if (!d) return '—'

    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
    })
}

function formatDateTime(value) {
    const d = parseDate(value)
    if (!d) return '—'

    return d.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    })
}

function formatAmount(value) {
    if (value === null || value === undefined || value === '') return '—'

    const n = Number(value)
    if (Number.isNaN(n)) return '—'

    return `${n.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })} M`
}

const normalizedHandoverDates = computed(() => {
    const p = contract.value || {}

    if (Array.isArray(p.handover_dates) && p.handover_dates.length > 0) {
        return p.handover_dates
            .filter((item) => item && (item.label || item.date))
            .map((item, index) => ({
                label: item.label || `Stage ${index + 1}`,
                date: item.date || '',
            }))
    }

    const fallback = []

    if (p.handover_date_stage_1 || p.prepare_mef_date) {
        fallback.push({
            label: 'Stage 1',
            date: p.handover_date_stage_1 || p.prepare_mef_date,
        })
    }

    if (p.handover_date_stage_2 || p.check_building_date) {
        fallback.push({
            label: 'Stage 2',
            date: p.handover_date_stage_2 || p.check_building_date,
        })
    }

    return fallback
})

const status = computed(() => {
    return (contract.value?.contract_status || contract.value?.status || '')
        .toString()
        .trim()
        .toLowerCase()
})

const statusCardClass = computed(() => {
    if (status.value === 'expired') return 'gradient-danger'
    if (status.value === 'active') return 'gradient-success'
    if (status.value === 'draft') return 'gradient-secondary'
    if (status.value === 'pending') return 'gradient-warning'
    if (status.value === 'approved') return 'gradient-info'
    if (status.value === 'completed') return 'gradient-primary'
    return 'gradient-dark'
})

const statusBadgeClass = computed(() => {
    if (status.value === 'expired') return 'status-danger'
    if (status.value === 'active') return 'status-success'
    if (status.value === 'draft') return 'status-secondary'
    if (status.value === 'pending') return 'status-warning'
    if (status.value === 'approved') return 'status-info'
    if (status.value === 'completed') return 'status-primary'
    return 'status-dark'
})
</script>

<style scoped>
.contract-detail-page {
    background: #f4f6f9;
    min-height: 100%;
}

.page-header {
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    border-bottom: 1px solid #e9ecef;
}

.page-title {
    font-size: 1.7rem;
    font-weight: 700;
    color: #1f2937;
}

.page-subtitle {
    color: #6b7280;
    font-size: 0.95rem;
}

.top-toolbar {
    background: #fff;
    border-radius: 16px;
    padding: 14px 16px;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
}

.status-pill {
    display: inline-flex;
    align-items: center;
    padding: 8px 14px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.status-primary {
    background: #dbeafe;
    color: #1d4ed8;
}

.status-info {
    background: #cffafe;
    color: #0f766e;
}

.status-success {
    background: #dcfce7;
    color: #15803d;
}

.status-warning {
    background: #fef3c7;
    color: #b45309;
}

.status-danger {
    background: #fee2e2;
    color: #b91c1c;
}

.status-secondary {
    background: #e5e7eb;
    color: #4b5563;
}

.status-dark {
    background: #e2e8f0;
    color: #334155;
}

.section-card {
    border: 0;
    border-radius: 18px;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
    overflow: hidden;
}

.section-header {
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
    border-bottom: 1px solid #edf2f7;
    padding: 1rem 1.25rem;
}

.summary-card {
    position: relative;
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 104px;
    padding: 18px;
    border-radius: 18px;
    overflow: hidden;
    color: #fff;
    box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.summary-card::after {
    content: '';
    position: absolute;
    right: -18px;
    top: -18px;
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
}

.summary-icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.18);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    flex-shrink: 0;
}

.summary-label {
    font-size: 0.8rem;
    opacity: 0.9;
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.summary-value {
    font-size: 1.2rem;
    font-weight: 700;
    word-break: break-word;
}

.gradient-primary {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
}

.gradient-info {
    background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.gradient-warning {
    background: linear-gradient(135deg, #f59e0b, #d97706);
}

.gradient-success {
    background: linear-gradient(135deg, #22c55e, #16a34a);
}

.gradient-danger {
    background: linear-gradient(135deg, #ef4444, #dc2626);
}

.gradient-secondary {
    background: linear-gradient(135deg, #6b7280, #4b5563);
}

.gradient-dark {
    background: linear-gradient(135deg, #334155, #1e293b);
}

.detail-list {
    display: flex;
    flex-direction: column;
}

.detail-row {
    display: grid;
    grid-template-columns: 190px 1fr;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px dashed #e5e7eb;
}

.detail-row:last-child {
    border-bottom: none;
}

.detail-label {
    font-weight: 600;
    color: #6b7280;
}

.detail-value {
    color: #111827;
    font-weight: 500;
    word-break: break-word;
}

.description-panel {
    background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
    border: 1px solid #e9eef5;
    border-radius: 14px;
    padding: 18px;
}

.description-title {
    font-weight: 700;
    color: #374151;
    margin-bottom: 10px;
}

.description-text {
    color: #6b7280;
    line-height: 1.7;
    white-space: pre-line;
}

.empty-state {
    text-align: center;
    padding: 2.5rem 1rem;
    color: #6b7280;
}

.empty-state i {
    font-size: 3rem;
    color: #cbd5e1;
    margin-bottom: 1rem;
}

.empty-state h5 {
    color: #374151;
    font-weight: 700;
}

.timeline-modern {
    position: relative;
}

.timeline-item-modern {
    position: relative;
    display: flex;
    gap: 16px;
    padding-bottom: 24px;
}

.timeline-dot {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    z-index: 2;
    box-shadow: 0 8px 18px rgba(37, 99, 235, 0.24);
}

.timeline-line {
    position: absolute;
    left: 20px;
    top: 42px;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, #bfdbfe, #dbeafe);
}

.timeline-content {
    flex: 1;
}

.timeline-date {
    display: inline-block;
    background: #eff6ff;
    color: #1d4ed8;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 0.82rem;
    font-weight: 700;
    margin-bottom: 10px;
}

.timeline-card {
    background: #fff;
    border: 1px solid #e5edf7;
    border-radius: 14px;
    padding: 16px;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
}

.timeline-title {
    font-weight: 700;
    color: #1f2937;
}

.timeline-text {
    color: #6b7280;
    line-height: 1.6;
}

.collapse-btn {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: #f1f5f9;
}

.collapse-btn:hover {
    background: #e2e8f0;
}

.skeleton-card {
    background: #fff;
    color: transparent;
}

.skeleton-icon,
.skeleton-line {
    background: linear-gradient(90deg, #edf2f7 25%, #f8fafc 37%, #edf2f7 63%);
    background-size: 400% 100%;
    animation: shimmer 1.4s ease infinite;
    border-radius: 8px;
}

.skeleton-icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
}

.skeleton-line {
    height: 14px;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
    transition: all 0.25s ease;
    overflow: hidden;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}

.gap-2 {
    gap: 0.5rem;
}

@keyframes shimmer {
    0% {
        background-position: 100% 0;
    }

    100% {
        background-position: 0 0;
    }
}

@media (max-width: 991.98px) {
    .detail-row {
        grid-template-columns: 1fr;
        gap: 4px;
    }
}

@media (max-width: 767.98px) {
    .page-title {
        font-size: 1.35rem;
    }

    .summary-card {
        min-height: 92px;
        padding: 16px;
    }

    .summary-icon {
        width: 46px;
        height: 46px;
        font-size: 1rem;
    }

    .summary-value {
        font-size: 1rem;
    }

    .timeline-dot {
        width: 38px;
        height: 38px;
    }

    .timeline-line {
        left: 18px;
        top: 38px;
    }
}
</style>
