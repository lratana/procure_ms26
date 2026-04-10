<template>
    <div class="content-wrapper">
        <section class="content-header">
            <div class="container-fluid">
                <div class="d-flex justify-content-between align-items-start flex-wrap">
                    <div>
                        <h1 class="m-0 text-dark">Create Procurement</h1>
                        <p class="text-muted mb-0">Create a full procurement record with enterprise workflow sections
                        </p>
                    </div>

                    <div class="mt-2 mt-md-0">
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
                <div v-if="error" class="alert alert-danger">
                    <i class="fas fa-exclamation-circle mr-1"></i>
                    {{ error }}
                </div>

                <div class="row">
                    <!-- Left Navigation -->
                    <div class="col-lg-3">
                        <div class="card card-outline card-primary shadow-sm sticky-panel">
                            <div class="card-header">
                                <h3 class="card-title mb-0">Procurement Sections</h3>
                            </div>

                            <div class="card-body p-2">
                                <button v-for="section in sections" :key="section.key" type="button"
                                    class="section-nav-btn" :class="{ active: activeSection === section.key }"
                                    @click="scrollToSection(section.key)">
                                    <div class="section-nav-index">{{ section.no }}</div>
                                    <div class="section-nav-content">
                                        <div class="section-nav-title">{{ section.title }}</div>
                                        <small class="text-muted">{{ section.subtitle }}</small>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Form Content -->
                    <div class="col-lg-9">
                        <form @submit.prevent="save">
                            <!-- A -->
                            <div ref="sectionA" class="card card-outline card-primary shadow-sm form-card">
                                <div class="card-header">
                                    <h3 class="card-title mb-0">A. General Information</h3>
                                </div>

                                <div class="card-body">
                                    <div class="form-row">
                                        <div class="form-group col-md-12">
                                            <label>Item Description <span class="text-danger">*</span></label>
                                            <textarea v-model="form.item_description"
                                                class="form-control form-control-sm" rows="3"
                                                placeholder="Enter procurement item description" required />
                                        </div>
                                    </div>

                                    <div class="form-row">
                                        <div class="form-group col-md-4">
                                            <label>Procurement Type <span class="text-danger">*</span></label>
                                            <select v-model="form.procurement_type" class="form-control form-control-sm"
                                                required>
                                                <option value="Goods">Goods</option>
                                                <option value="Construction">Construction</option>
                                                <option value="Service">Service</option>
                                                <option value="Consulting">Consulting</option>
                                            </select>
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Procurement Method <span class="text-danger">*</span></label>
                                            <select v-model="form.procurement_method"
                                                class="form-control form-control-sm" required>
                                                <option value="Local">Local</option>
                                                <option value="International">International</option>
                                                <option value="Negotiation">Negotiation</option>
                                                <option value="Direct Contracting">Direct Contracting</option>
                                            </select>
                                        </div>

                                        <div class="form-group col-md-2">
                                            <label>Fiscal Year <span class="text-danger">*</span></label>
                                            <input v-model="form.fiscal_year" type="number" min="2000" max="2100"
                                                class="form-control form-control-sm" placeholder="2025" required />
                                        </div>

                                        <div class="form-group col-md-2">
                                            <label>Semester</label>
                                            <select v-model="form.semester" class="form-control form-control-sm">
                                                <option value="">Select</option>
                                                <option value="1st Semester">1st Semester</option>
                                                <option value="2nd Semester">2nd Semester</option>
                                                <option value="Annual">Annual</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div class="form-row">
                                        <div class="form-group col-md-4">
                                            <label>Status <span class="text-danger">*</span></label>
                                            <select v-model="form.status" class="form-control form-control-sm" required>
                                                <option value="Draft">Draft</option>
                                                <option value="Requested">Requested</option>
                                                <option value="Committed">Committed</option>
                                                <option value="Bidding">Bidding</option>
                                                <option value="Contracted">Contracted</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Completed">Completed</option>
                                            </select>
                                        </div>

                                        <div class="form-group col-md-8">
                                            <label>Remarks</label>
                                            <input v-model="form.remarks" class="form-control form-control-sm"
                                                placeholder="General remarks" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- B -->
                            <div ref="sectionB" class="card card-outline card-primary shadow-sm form-card">
                                <div class="card-header">
                                    <h3 class="card-title mb-0">B. Planning & Request</h3>
                                </div>

                                <div class="card-body">
                                    <div class="form-row">
                                        <div class="form-group col-md-3">
                                            <label>Planned Budget</label>
                                            <input v-model.number="form.planned_budget" type="number" step="0.01"
                                                min="0" class="form-control form-control-sm" placeholder="0.00" />
                                        </div>

                                        <div class="form-group col-md-2">
                                            <label>Currency</label>
                                            <select v-model="form.currency" class="form-control form-control-sm">
                                                <option value="KHR">KHR</option>
                                                <option value="USD">USD</option>
                                            </select>
                                        </div>

                                        <div class="form-group col-md-3">
                                            <label>Requested Date (MOF)</label>
                                            <input v-model="form.requested_date_mof" type="date"
                                                class="form-control form-control-sm" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Requested Budget (MOF)</label>
                                            <input v-model.number="form.requested_budget_mof" type="number" step="0.01"
                                                min="0" class="form-control form-control-sm" placeholder="0.00" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- C -->
                            <div ref="sectionC" class="card card-outline card-primary shadow-sm form-card">
                                <div class="card-header">
                                    <h3 class="card-title mb-0">C. Commitment</h3>
                                </div>

                                <div class="card-body">
                                    <div class="form-row">
                                        <div class="form-group col-md-4">
                                            <label>DBF Commitment Reference</label>
                                            <input v-model="form.dbf_commitment_ref"
                                                class="form-control form-control-sm"
                                                placeholder="Enter DBF reference" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Committed Budget</label>
                                            <input v-model.number="form.committed_budget" type="number" step="0.01"
                                                min="0" class="form-control form-control-sm" placeholder="0.00" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Commitment Date</label>
                                            <input v-model="form.commitment_date" type="date"
                                                class="form-control form-control-sm" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- D -->
                            <div ref="sectionD" class="card card-outline card-primary shadow-sm form-card">
                                <div class="card-header">
                                    <h3 class="card-title mb-0">D. Bidding Stage</h3>
                                </div>

                                <div class="card-body">
                                    <div class="form-row">
                                        <div class="form-group col-md-4">
                                            <label>Bidding Prepared Date</label>
                                            <input v-model="form.bidding_prepared_date" type="date"
                                                class="form-control form-control-sm" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Bidding Approved by PL Date</label>
                                            <input v-model="form.bidding_approved_by_pl_date" type="date"
                                                class="form-control form-control-sm" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Bidding Approved by MOF Date</label>
                                            <input v-model="form.bidding_approved_by_mof_date" type="date"
                                                class="form-control form-control-sm" />
                                        </div>
                                    </div>

                                    <div class="form-row">
                                        <div class="form-group col-md-6">
                                            <label>Announcement Date</label>
                                            <input v-model="form.announcement_date" type="date"
                                                class="form-control form-control-sm" />
                                        </div>

                                        <div class="form-group col-md-6">
                                            <label>Bid Opening Date</label>
                                            <input v-model="form.bid_opening_date" type="date"
                                                class="form-control form-control-sm" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- E -->
                            <div ref="sectionE" class="card card-outline card-primary shadow-sm form-card">
                                <div class="card-header">
                                    <h3 class="card-title mb-0">E. Contract</h3>
                                </div>

                                <div class="card-body">
                                    <div class="form-row">
                                        <div class="form-group col-md-4">
                                            <label>Contract Submission Date (MOF)</label>
                                            <input v-model="form.contract_submission_date_mof" type="date"
                                                class="form-control form-control-sm" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Contract Release Date (MOF)</label>
                                            <input v-model="form.contract_release_date_mof" type="date"
                                                class="form-control form-control-sm" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Contract Number</label>
                                            <input v-model="form.contract_number" class="form-control form-control-sm"
                                                placeholder="Enter contract number" />
                                        </div>
                                    </div>

                                    <div class="form-row">
                                        <div class="form-group col-md-6">
                                            <label>Supplier Name</label>
                                            <input v-model="form.supplier_name" class="form-control form-control-sm"
                                                placeholder="Enter supplier name" />
                                        </div>

                                        <div class="form-group col-md-6">
                                            <label>Contract Amount (KHR)</label>
                                            <input v-model.number="form.contract_amount_riel" type="number" step="0.01"
                                                min="0" class="form-control form-control-sm" placeholder="0.00" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- F -->
                            <div ref="sectionF" class="card card-outline card-primary shadow-sm form-card">
                                <div class="card-header">
                                    <h3 class="card-title mb-0">F. Delivery & Invoice</h3>
                                </div>

                                <div class="card-body">
                                    <div class="form-row">
                                        <div class="form-group col-md-4">
                                            <label>Delivery Acceptance Date</label>
                                            <input v-model="form.delivery_acceptance_date" type="date"
                                                class="form-control form-control-sm" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Invoice Number</label>
                                            <input v-model="form.invoice_number" class="form-control form-control-sm"
                                                placeholder="Enter invoice number" />
                                        </div>

                                        <div class="form-group col-md-4">
                                            <label>Invoice Date</label>
                                            <input v-model="form.invoice_date" type="date"
                                                class="form-control form-control-sm" />
                                        </div>
                                    </div>

                                    <div class="form-row">
                                        <div class="form-group col-md-6">
                                            <label>Delivery Invoice Amount (KHR)</label>
                                            <input v-model.number="form.delivery_invoice_amount_riel" type="number"
                                                step="0.01" min="0" class="form-control form-control-sm"
                                                placeholder="0.00" />
                                        </div>

                                        <div class="form-group col-md-6">
                                            <label>Delivery Note</label>
                                            <input v-model="form.delivery_note" class="form-control form-control-sm"
                                                placeholder="Enter delivery note" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Actions -->
                            <div class="action-bar">
                                <router-link class="btn btn-outline-secondary btn-sm" to="/procurements">
                                    <i class="fas fa-times mr-1"></i>
                                    Cancel
                                </router-link>

                                <button type="button" class="btn btn-outline-primary btn-sm" @click="fillSample">
                                    <i class="fas fa-database mr-1"></i>
                                    Sample
                                </button>

                                <button type="submit" class="btn btn-primary btn-sm" :disabled="saving">
                                    <span v-if="saving">
                                        <i class="fas fa-spinner fa-spin mr-1"></i>
                                        Saving...
                                    </span>
                                    <span v-else>
                                        <i class="fas fa-save mr-1"></i>
                                        Save Procurement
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
import { reactive, ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { createProcurement } from '../../services/procurements.service'

const router = useRouter()
const saving = ref(false)
const error = ref('')
const activeSection = ref('A')

const sectionA = ref(null)
const sectionB = ref(null)
const sectionC = ref(null)
const sectionD = ref(null)
const sectionE = ref(null)
const sectionF = ref(null)

const sections = [
    { key: 'A', no: 'A', title: 'General Information', subtitle: 'Core procurement data' },
    { key: 'B', no: 'B', title: 'Planning & Request', subtitle: 'Budget planning and MOF request' },
    { key: 'C', no: 'C', title: 'Commitment', subtitle: 'DBF commitment information' },
    { key: 'D', no: 'D', title: 'Bidding', subtitle: 'Bidding process dates' },
    { key: 'E', no: 'E', title: 'Contract', subtitle: 'Contract and supplier details' },
    { key: 'F', no: 'F', title: 'Delivery & Invoice', subtitle: 'Delivery and invoice acceptance' },
]

const form = reactive({
    item_description: '',
    procurement_type: 'Goods',
    procurement_method: 'Local',
    fiscal_year: new Date().getFullYear(),
    semester: '',
    status: 'Draft',
    remarks: '',

    planned_budget: null,
    currency: 'KHR',
    requested_date_mof: '',
    requested_budget_mof: null,

    dbf_commitment_ref: '',
    committed_budget: null,
    commitment_date: '',

    bidding_prepared_date: '',
    bidding_approved_by_pl_date: '',
    bidding_approved_by_mof_date: '',
    announcement_date: '',
    bid_opening_date: '',

    contract_submission_date_mof: '',
    contract_release_date_mof: '',
    contract_number: '',
    supplier_name: '',
    contract_amount_riel: null,

    delivery_acceptance_date: '',
    invoice_number: '',
    delivery_invoice_amount_riel: null,
    invoice_date: '',
    delivery_note: '',
})

function getSectionRef(key) {
    const map = {
        A: sectionA,
        B: sectionB,
        C: sectionC,
        D: sectionD,
        E: sectionE,
        F: sectionF,
    }
    return map[key]?.value || null
}

async function scrollToSection(key) {
    activeSection.value = key
    await nextTick()
    const el = getSectionRef(key)
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}

function fillSample() {
    Object.assign(form, {
        item_description: 'Medicine, reagents, medical supplies and laboratory materials for first semester',
        procurement_type: 'Goods',
        procurement_method: 'International',
        fiscal_year: 2025,
        semester: '1st Semester',
        status: 'Bidding',
        remarks: 'Priority procurement for semester 1',

        planned_budget: 197520,
        currency: 'USD',
        requested_date_mof: '2024-11-28',
        requested_budget_mof: 197516,

        dbf_commitment_ref: 'DBF-2024-001',
        committed_budget: 194758.3,
        commitment_date: '2024-12-27',

        bidding_prepared_date: '2024-12-30',
        bidding_approved_by_pl_date: '2025-01-02',
        bidding_approved_by_mof_date: '2025-01-21',
        announcement_date: '2025-01-22',
        bid_opening_date: '2025-02-21',

        contract_submission_date_mof: '2025-03-10',
        contract_release_date_mof: '2025-03-27',
        contract_number: '0004 SA-LK/25',
        supplier_name: 'Global Medical Supplier Co., Ltd.',
        contract_amount_riel: 188666707200,

        delivery_acceptance_date: '2025-04-28',
        invoice_number: 'INV-00001',
        delivery_invoice_amount_riel: 94152933960,
        invoice_date: '2025-04-28',
        delivery_note: 'First delivery batch',
    })
}

async function save() {
    saving.value = true
    error.value = ''

    try {
        const id = await createProcurement({ ...form })
        router.push(`/procurements/${id}`)
    } catch (e) {
        error.value = e?.message || 'Save failed'
    } finally {
        saving.value = false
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
        0 0 1px rgba(0, 0, 0, 0.08),
        0 8px 24px rgba(0, 0, 0, 0.06);
}

.card-outline.card-primary {
    border-top: 3px solid #007bff;
}

.form-card {
    scroll-margin-top: 80px;
}

.sticky-panel {
    position: sticky;
    top: 1rem;
}

.section-nav-btn {
    width: 100%;
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.75rem;
    border: 1px solid #edf0f2;
    background: #fff;
    border-radius: 0.5rem;
    text-align: left;
    margin-bottom: 0.5rem;
    transition: all 0.2s ease;
}

.section-nav-btn:hover {
    border-color: #b9d7ff;
    background: #f8fbff;
}

.section-nav-btn.active {
    border-color: #007bff;
    background: #eef6ff;
}

.section-nav-index {
    width: 28px;
    height: 28px;
    flex: 0 0 28px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    background: #007bff;
    color: #fff;
    font-size: 0.75rem;
    font-weight: 700;
}

.section-nav-title {
    font-size: 0.88rem;
    font-weight: 600;
    color: #343a40;
}

.form-group label {
    font-size: 0.78rem;
    font-weight: 600;
    color: #495057;
    margin-bottom: 0.3rem;
}

.form-control-sm {
    font-size: 0.85rem;
}

textarea.form-control {
    resize: none;
}

.action-bar {
    position: sticky;
    bottom: 0;
    z-index: 20;
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0.85rem 1rem;
    margin-top: 1rem;
    border: 1px solid #e9ecef;
    border-radius: 0.5rem;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(6px);
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.04);
}

@media (max-width: 991px) {
    .sticky-panel {
        position: static;
    }
}

@media (max-width: 768px) {
    .form-row {
        display: block;
    }

    .action-bar {
        flex-direction: column;
    }

    .action-bar .btn {
        width: 100%;
    }
}
</style>