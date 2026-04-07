<template>
  <div class="content-wrapper p-3">
    <div class="container-fluid">
      <div class="card">
        <div class="card-header d-flex justify-content-between align-items-center">
          <h3 class="card-title mb-0">Add New Procurement</h3>
          <router-link class="btn btn-secondary btn-sm" to="/procurements">Back</router-link>
        </div>

        <div class="card-body">
          <div v-if="error" class="alert alert-danger">{{ error }}</div>

          <form @submit.prevent="save">
            <div class="form-row">
              <div class="form-group col-md-4">
                <label>Reference No</label>
                <input v-model="form.reference_no" class="form-control" />
              </div>
              <div class="form-group col-md-4">
                <label>Contract No</label>
                <input v-model="form.contract_no" class="form-control" />
              </div>
              <div class="form-group col-md-4">
                <label>Status <span class="text-danger">*</span></label>
                <select v-model="form.status" class="form-control" required>
                  <option value="Planned">Planned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group col-md-4">
                <label>Procurement Type <span class="text-danger">*</span></label>
                <select v-model="form.procurement_type" class="form-control" required>
                  <option value="Goods">Goods</option>
                  <option value="Construction">Construction</option>
                  <option value="Service">Service</option>
                </select>
              </div>
              <div class="form-group col-md-4">
                <label>Procurement Method <span class="text-danger">*</span></label>
                <select v-model="form.procurement_method" class="form-control" required>
                  <option value="Local">Local</option>
                  <option value="International">International</option>
                  <option value="Negotiation">Negotiation</option>
                </select>
              </div>
              <div class="form-group col-md-4">
                <label>Budget Stage</label>
                <input v-model="form.budget_stage" class="form-control" placeholder="e.g. All" />
              </div>
            </div>

            <div class="form-group">
              <label>Authority</label>
              <input v-model="form.authority" class="form-control" placeholder="e.g. MEF" />
            </div>

            <div class="form-group">
              <label>Description <span class="text-danger">*</span></label>
              <textarea v-model="form.description" class="form-control" rows="3" required />
            </div>

            <button class="btn btn-success" :disabled="saving">
              <span v-if="saving"><i class="fas fa-spinner fa-spin"></i> Saving...</span>
              <span v-else><i class="fas fa-save"></i> Save</span>
            </button>
          </form>
        </div>
      </div>
    </div>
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
