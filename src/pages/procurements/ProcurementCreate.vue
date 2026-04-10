<template>
  <div class="content-wrapper">
    <section class="content-header">
      <div class="container-fluid">
        <div class="d-flex justify-content-between align-items-start flex-wrap">
          <div>
            <h1 class="m-0 text-dark">Add New Procurement</h1>
            <p class="text-muted mb-0">Create a new procurement record</p>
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
        <div class="card card-outline card-primary shadow-sm">
          <div class="card-header">
            <h3 class="card-title mb-0">
              <i class="fas fa-plus-circle text-primary mr-2"></i>
              Procurement Information
            </h3>
          </div>

          <div class="card-body">
            <div v-if="error" class="alert alert-danger">
              <i class="fas fa-exclamation-circle mr-1"></i>
              {{ error }}
            </div>

            <form @submit.prevent="save">
              <div class="form-section">
                <div class="section-title">Basic Information</div>

                <div class="form-row">
                  <div class="form-group col-md-4">
                    <label>Reference No</label>
                    <input v-model="form.reference_no" class="form-control form-control-sm"
                      placeholder="Enter reference number" />
                  </div>

                  <div class="form-group col-md-4">
                    <label>Contract No</label>
                    <input v-model="form.contract_no" class="form-control form-control-sm"
                      placeholder="Enter contract number" />
                  </div>

                  <div class="form-group col-md-4">
                    <label>Status <span class="text-danger">*</span></label>
                    <select v-model="form.status" class="form-control form-control-sm" required>
                      <option value="Planned">Planned</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <div class="section-title">Procurement Details</div>

                <div class="form-row">
                  <div class="form-group col-md-4">
                    <label>Procurement Type <span class="text-danger">*</span></label>
                    <select v-model="form.procurement_type" class="form-control form-control-sm" required>
                      <option value="Goods">Goods</option>
                      <option value="Construction">Construction</option>
                      <option value="Service">Service</option>
                    </select>
                  </div>

                  <div class="form-group col-md-4">
                    <label>Procurement Method <span class="text-danger">*</span></label>
                    <select v-model="form.procurement_method" class="form-control form-control-sm" required>
                      <option value="Local">Local</option>
                      <option value="International">International</option>
                      <option value="Negotiation">Negotiation</option>
                    </select>
                  </div>

                  <div class="form-group col-md-4">
                    <label>Budget Stage</label>
                    <input v-model="form.budget_stage" class="form-control form-control-sm" placeholder="e.g. All" />
                  </div>
                </div>
              </div>

              <div class="form-section">
                <div class="section-title">Authority</div>

                <div class="form-group mb-0">
                  <label>Authority</label>
                  <input v-model="form.authority" class="form-control form-control-sm" placeholder="e.g. MEF" />
                </div>
              </div>

              <div class="form-section mb-0">
                <div class="section-title">Description</div>

                <div class="form-group mb-0">
                  <label>Description <span class="text-danger">*</span></label>
                  <textarea v-model="form.description" class="form-control form-control-sm" rows="4"
                    placeholder="Enter procurement description" required />
                </div>
              </div>

              <div class="form-actions mt-4">
                <router-link class="btn btn-outline-secondary btn-sm" to="/procurements">
                  <i class="fas fa-times mr-1"></i>
                  Cancel
                </router-link>

                <button class="btn btn-primary btn-sm" :disabled="saving">
                  <span v-if="saving">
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
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { createProcurement } from '../../services/procurements.service'

const router = useRouter()
const saving = ref(false)
const error = ref('')

const form = reactive({
  reference_no: '',
  contract_no: '',
  description: '',
  procurement_type: 'Goods',
  procurement_method: 'Local',
  budget_stage: '',
  authority: '',
  status: 'Planned',
})

async function save() {
  saving.value = true
  error.value = ''
  try {
    const id = await createProcurement(form)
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

.card-title {
  font-weight: 600;
}

.form-section {
  border: 1px solid #edf0f2;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
  background: #fafbfc;
}

.section-title {
  font-size: 0.75rem;
  font-weight: 700;
  color: #6c757d;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.4px;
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

.alert {
  border-radius: 0.4rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.form-actions .btn {
  min-width: 96px;
}

@media (max-width: 768px) {
  .form-row {
    display: block;
  }

  .form-actions {
    flex-direction: column;
  }

  .form-actions .btn {
    width: 100%;
  }
}
</style>