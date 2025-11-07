<template>
  <div class="container mt-5">
    <div class="card shadow-sm">
      <div class="card-header bg-primary text-white">
        <h3 class="mb-0">Customer Details</h3>
      </div>
      <div class="card-body">
        <div class="row mb-2">
          <div class="col-sm-3 fw-bold">Name:</div>
          <div class="col-sm-9">{{ customer.name || '-' }}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-3 fw-bold">Email:</div>
          <div class="col-sm-9">{{ customer.email || '-' }}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-3 fw-bold">Phone:</div>
          <div class="col-sm-9">{{ customer.phone || '-' }}</div>
        </div>
        <div class="row mb-2">
          <div class="col-sm-3 fw-bold">City:</div>
          <div class="col-sm-9">{{ customer.city || '-' }}</div>
        </div>
      </div>
      <div class="card-footer text-end">
        <router-link to="/customers" class="btn btn-secondary">Back to List</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../axios'

export default {
  setup() {
    const route = useRoute()
    const customer = ref({})

    const loadCustomer = async () => {
      try {
        const res = await api.get(`/customers/${route.params.id}`)
        customer.value = res.data
      } catch (err) {
        console.error(err)
      }
    }

    onMounted(loadCustomer)

    return { customer }
  }
}
</script>

<style scoped>
.card {
  max-width: 600px;
  margin: 0 auto;
  border-radius: 0.75rem;
}

.card-header {
  font-size: 1.25rem;
}

.fw-bold {
  font-weight: 600;
}
</style>
