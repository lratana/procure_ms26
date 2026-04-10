<template>
    <div class="report-page">
        <div class="toolbar no-print">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
                <h3 class="mb-0">Contract Report View</h3>
                <div>
                    <button class="btn btn-secondary btn-sm mr-2" @click="goBack">
                        <i class="fas fa-arrow-left mr-1"></i>
                        Back
                    </button>
                    <button class="btn btn-primary btn-sm" @click="printReport">
                        <i class="fas fa-print mr-1"></i>
                        Export PDF / Print
                    </button>
                </div>
            </div>
        </div>

        <div class="a4-sheet" id="print-area">
            <!-- Header -->
            <div class="report-header">
                <div class="header-left">
                    <div>ព្រះរាជាណាចក្រកម្ពុជា</div>
                    <div>ជាតិ សាសនា ព្រះមហាក្សត្រ</div>
                </div>

                <div class="header-center">
                    <div class="title-line">របាយការណ៍សង្ខេប</div>
                    <div class="title-line strong">លទ្ធផលការអនុវត្តកិច្ចសន្យា</div>
                    <div class="title-line">
                        សម្រាប់ប្រើប្រាស់ជា Report View
                    </div>
                    <div class="title-line">
                        គិតត្រឹមថ្ងៃទី {{ khmerDate(today) }}
                    </div>
                </div>

                <div class="header-right">
                    <div>ក្រសួង/ស្ថាប័ន៖ {{ ministryName }}</div>
                    <div>អង្គភាព៖ {{ departmentName }}</div>
                </div>
            </div>

            <!-- Info line -->
            <div class="report-meta">
                <div>ចំនួនកិច្ចសន្យាសរុប៖ <strong>{{ rows.length }}</strong></div>
                <div>ឆ្នាំហិរញ្ញវត្ថុ៖ <strong>{{ selectedFiscalYearLabel }}</strong></div>
            </div>

            <!-- Table -->
            <table class="report-table">
                <thead>
                    <tr>
                        <th rowspan="3" class="w-no">ល.រ</th>
                        <th rowspan="3" class="w-name">ឈ្មោះគម្រោង/កិច្ចសន្យា</th>
                        <th colspan="2">ព័ត៌មានមូលដ្ឋាន</th>
                        <th colspan="3">ទឹកប្រាក់ និងការអនុវត្ត</th>
                        <th colspan="2">កាលបរិច្ឆេទ</th>
                        <th colspan="2">ស្ថានភាព</th>
                    </tr>
                    <tr>
                        <th rowspan="2">លេខគម្រោង</th>
                        <th rowspan="2">ឆ្នាំហិរញ្ញវត្ថុ</th>
                        <th rowspan="2">តម្លៃកិច្ចសន្យា</th>
                        <th rowspan="2">ចំនួនដំណាក់កាល</th>
                        <th rowspan="2">ភាគរយសរុប</th>
                        <th rowspan="2">ថ្ងៃចុះកិច្ចសន្យា</th>
                        <th rowspan="2">ថ្ងៃផុតកំណត់</th>
                        <th rowspan="2">ថ្ងៃនៅសល់</th>
                        <th rowspan="2">ស្ថានភាព</th>
                    </tr>
                    <tr></tr>
                    <tr class="index-row">
                        <th>1</th>
                        <th>2</th>
                        <th>3</th>
                        <th>4</th>
                        <th>5</th>
                        <th>6</th>
                        <th>7</th>
                        <th>8</th>
                        <th>9</th>
                        <th>10</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(row, index) in rows" :key="row.id || index">
                        <td class="text-center">{{ index + 1 }}</td>
                        <td class="text-left">
                            <div class="project-name">
                                {{ row.project_name || row.contract_title || '—' }}
                            </div>
                            <div class="project-desc">
                                {{ row.description || row.contract_description || '' }}
                            </div>
                        </td>
                        <td class="text-center">{{ row.project_id || '—' }}</td>
                        <td class="text-center">{{ row.fiscal_year || '—' }}</td>
                        <td class="text-right">{{ formatNumber(row.contract_amount) }}</td>
                        <td class="text-center">{{ getStageCount(row) }}</td>
                        <td class="text-center">{{ formatPercent(getTotalStagePercent(row)) }}</td>
                        <td class="text-center">
                            {{ formatDate(row.contract_date || row.contract_approve_date) }}
                        </td>
                        <td class="text-center">
                            {{ formatDate(row.expired_date || row.contract_expired_date) }}
                        </td>
                        <td class="text-center">{{ getDaysLeft(row) }}</td>
                        <td class="text-center">{{ row.contract_status || row.status || '—' }}</td>
                    </tr>

                    <tr v-if="rows.length === 0">
                        <td colspan="10" class="text-center empty-row">មិនមានទិន្នន័យ</td>
                    </tr>

                    <tr class="summary-row" v-if="rows.length > 0">
                        <td colspan="2" class="text-center">សរុប</td>
                        <td class="text-center">—</td>
                        <td class="text-center">—</td>
                        <td class="text-right">{{ formatNumber(summary.totalAmount) }}</td>
                        <td class="text-center">{{ summary.totalStages }}</td>
                        <td class="text-center">{{ formatPercent(summary.averagePercent) }}</td>
                        <td class="text-center">—</td>
                        <td class="text-center">—</td>
                        <td class="text-center">{{ summary.totalRemainingDays }}</td>
                        <td class="text-center">—</td>
                    </tr>
                </tbody>
            </table>

            <!-- Signature -->
            <div class="signature-section">
                <div class="signature-left">
                    <div>បានឃើញ និងឯកភាព</div>
                    <div>ថ្ងៃ.......ខែ.......ឆ្នាំ.......</div>
                    <div class="sig-role">អ្នករៀបចំរបាយការណ៍</div>
                    <div class="sig-space"></div>
                    <div class="sig-name">{{ preparedBy }}</div>
                </div>

                <div class="signature-right">
                    <div>ថ្ងៃទី {{ khmerDate(today) }}</div>
                    <div class="sig-role">ប្រធានអង្គភាព</div>
                    <div class="sig-space"></div>
                    <div class="sig-name">{{ approvedBy }}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
    rows: {
        type: Array,
        default: () => []
    },
    ministryName: {
        type: String,
        default: 'ក្រសួង/ស្ថាប័ន'
    },
    departmentName: {
        type: String,
        default: 'អង្គភាព'
    },
    preparedBy: {
        type: String,
        default: 'ឈ្មោះអ្នករៀបចំ'
    },
    approvedBy: {
        type: String,
        default: 'ឈ្មោះអ្នកអនុម័ត'
    },
    selectedFiscalYear: {
        type: String,
        default: ''
    }
})

const today = new Date()

const selectedFiscalYearLabel = computed(() => {
    return props.selectedFiscalYear || 'ទាំងអស់'
})

const summary = computed(() => {
    const totalAmount = props.rows.reduce(
        (sum, row) => sum + Number(row.contract_amount || 0),
        0
    )

    const totalStages = props.rows.reduce(
        (sum, row) => sum + getStageCount(row),
        0
    )

    const totalPercent = props.rows.reduce(
        (sum, row) => sum + getTotalStagePercent(row),
        0
    )

    const totalRemainingDays = props.rows.reduce(
        (sum, row) => {
            const days = Number(getDaysLeft(row))
            return sum + (Number.isNaN(days) ? 0 : days)
        },
        0
    )

    return {
        totalAmount,
        totalStages,
        averagePercent: props.rows.length ? totalPercent / props.rows.length : 0,
        totalRemainingDays
    }
})

function goBack() {
    router.back()
}

function printReport() {
    window.print()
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

    return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })
}

function khmerDate(date) {
    const d = parseDate(date)
    if (!d) return '—'

    return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })
}

function formatNumber(value) {
    return Number(value || 0).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })
}

function formatPercent(value) {
    return `${Number(value || 0).toFixed(2)}%`
}

function getStageCount(row) {
    if (Array.isArray(row.stages)) return row.stages.length

    let count = 0
    if (Number(row.stage_1_percent || 0) > 0 || Number(row.stage_1_amount || 0) > 0) count++
    if (Number(row.stage_2_percent || 0) > 0 || Number(row.stage_2_amount || 0) > 0) count++
    if (Number(row.stage_3_percent || 0) > 0 || Number(row.stage_3_amount || 0) > 0) count++
    return count
}

function getTotalStagePercent(row) {
    if (Array.isArray(row.stages)) {
        return row.stages.reduce((sum, item) => sum + Number(item.percent || 0), 0)
    }

    return (
        Number(row.stage_1_percent || 0) +
        Number(row.stage_2_percent || 0) +
        Number(row.stage_3_percent || 0)
    )
}

function getDaysLeft(row) {
    const value = row.expired_date || row.contract_expired_date
    const expired = parseDate(value)
    if (!expired) return '—'

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    expired.setHours(0, 0, 0, 0)

    const diff = expired.getTime() - today.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
}
</script>

<style scoped>
/* Khmer official style */
.report-page {
    background: #f4f6f9;
    padding: 20px;
    font-family:
        "Khmer OS Battambang",
        "Khmer OS Siemreap",
        "Noto Sans Khmer",
        "Moul",
        serif;
}

.toolbar {
    max-width: 210mm;
    margin: 0 auto 16px;
}

.a4-sheet {
    width: 210mm;
    min-height: 297mm;
    margin: 0 auto;
    background: #fff;
    color: #111;
    padding: 14mm 12mm 14mm 12mm;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.12);
    border: 1px solid #ddd;
    box-sizing: border-box;
}

.report-header {
    display: grid;
    grid-template-columns: 1fr 1.3fr 1fr;
    gap: 10px;
    margin-bottom: 16px;
    font-size: 15px;
    line-height: 1.8;
}

.header-left,
.header-right {
    text-align: center;
}

.header-center {
    text-align: center;
}

.title-line {
    font-size: 16px;
}

.title-line.strong {
    font-size: 19px;
    font-weight: 700;
}

.report-meta {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    font-size: 14px;
}

.report-table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
    font-size: 13px;
}

.report-table th,
.report-table td {
    border: 1px solid #333;
    padding: 6px 5px;
    vertical-align: middle;
}

.report-table thead th {
    text-align: center;
    font-weight: 700;
}

.index-row th {
    font-size: 11px;
    font-weight: 500;
}

.w-no {
    width: 38px;
}

.w-name {
    width: 240px;
}

.project-name {
    font-weight: 600;
}

.project-desc {
    font-size: 11px;
    color: #555;
    margin-top: 2px;
    line-height: 1.5;
}

.text-left {
    text-align: left;
}

.text-center {
    text-align: center;
}

.text-right {
    text-align: right;
}

.summary-row td {
    font-weight: 700;
    background: #f3f3f3;
}

.empty-row {
    height: 60px;
}

.signature-section {
    display: flex;
    justify-content: space-between;
    gap: 40px;
    margin-top: 28px;
    font-size: 15px;
}

.signature-left,
.signature-right {
    width: 40%;
    text-align: center;
    line-height: 1.9;
}

.sig-role {
    font-weight: 600;
}

.sig-space {
    height: 80px;
}

.sig-name {
    font-weight: 700;
}

.gap-2 {
    gap: 0.5rem;
}

@page {
    size: A4 portrait;
    margin: 10mm;
}

@media print {
    .no-print {
        display: none !important;
    }

    .report-page {
        background: #fff;
        padding: 0;
        font-family:
            "Khmer OS Battambang",
            "Khmer OS Siemreap",
            "Noto Sans Khmer",
            serif;
    }

    .a4-sheet {
        width: 100%;
        min-height: auto;
        box-shadow: none;
        border: none;
        margin: 0;
        padding: 0;
    }

    .report-table {
        font-size: 12px;
    }

    .report-table th,
    .report-table td {
        padding: 5px 4px;
    }

    tr,
    td,
    th {
        page-break-inside: avoid;
    }
}
</style>