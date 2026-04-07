<template>
  <div class="modal fade" tabindex="-1" role="dialog" ref="modalRef">
    <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content">
        <form @submit.prevent="submit">
          <div class="modal-header">
            <h5 class="modal-title"><i class="fas fa-edit mr-1"></i> Update Procurement</h5>
            <button type="button" class="close" @click="hide">
              <span>&times;</span>
            </button>
          </div>

          <div class="modal-body">
            <div v-if="error" class="alert alert-danger">{{ error }}</div>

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
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="hide">Cancel</button>

            <button class="btn btn-success" :disabled="saving">
              <span v-if="saving"><i class="fas fa-spinner fa-spin"></i> Saving...</span>
              <span v-else><i class="fas fa-save"></i> Update</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
<script setup>
import { reactive, ref, watch, nextTick } from 'vue'
import { updateProcurement } from '../../services/procurements.service'

const props = defineProps({
  modelValue: { type: Object, default: null },
})

const emit = defineEmits(['updated', 'closed'])

const modalRef = ref(null)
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

// ✅ WATCH selected row change
watch(
  () => props.modelValue,
  (val) => {
    if (!val) return

    form.reference_no = val.reference_no || ''
    form.contract_no = val.contract_no || ''
    form.description = val.description || ''
    form.procurement_type = val.procurement_type || 'Goods'
    form.procurement_method = val.procurement_method || 'Local'
    form.budget_stage = val.budget_stage || ''
    form.authority = val.authority || ''
    form.status = val.status || 'Planned'
  },
  { immediate: true },
)

async function show() {
  error.value = ''

  await nextTick()

  if (window.$?.fn?.modal) {
    window.$(modalRef.value).modal('show')
  }
}

function hide() {
  if (window.$?.fn?.modal) {
    window.$(modalRef.value).modal('hide')
  }
  emit('closed')
}

async function submit() {
  if (!props.modelValue?.id) {
    error.value = 'Missing procurement ID.'
    return
  }

  saving.value = true
  error.value = ''

  try {
    await updateProcurement(props.modelValue.id, { ...form })

    // ✅ emit updated form data so parent updates instantly
    emit('updated', {
      id: props.modelValue.id,
      ...form,
    })

    hide()
  } catch (e) {
    error.value = e?.message || 'Update failed'
  } finally {
    saving.value = false
  }
}

defineExpose({ show, hide })
</script>
