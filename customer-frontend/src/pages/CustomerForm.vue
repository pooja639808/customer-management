<template>
  <div class="customer-page d-flex justify-content-center align-items-center vh-100 bg-light">
    <div class="card shadow-lg p-4" style="width: 100%; max-width: 500px; border-radius: 1rem;">
      <div class="text-center mb-4">
        <h3 class="fw-bold text-primary">{{ isEdit ? 'Edit' : 'Add' }} Customer</h3>
      </div>

      <form @submit.prevent="submitForm">
        <!-- Name -->
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input
            type="text"
            v-model.trim="customer.name"
            @input="sanitizeName"
            class="form-control"
            placeholder="Enter name"
            :class="{ 'is-invalid': errors.name }"
          >
          <div class="invalid-feedback">{{ errors.name }}</div>
        </div>

        <!-- Email -->
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input
            type="email"
            v-model.trim="customer.email"
            class="form-control"
            placeholder="Enter email"
            :class="{ 'is-invalid': errors.email }"
          >
          <div class="invalid-feedback">{{ errors.email }}</div>
        </div>

        <!-- Phone -->
        <div class="mb-3">
          <label class="form-label">Phone</label>
          <input
            type="text"
            v-model.trim="customer.phone"
            class="form-control"
            placeholder="Enter phone number"
            :class="{ 'is-invalid': errors.phone }"
          >
          <div class="invalid-feedback">{{ errors.phone }}</div>
        </div>

        <!-- City -->
        <div class="mb-3">
          <label class="form-label">City</label>
          <input
            type="text"
            v-model.trim="customer.city"
            class="form-control"
            placeholder="Enter city"
            :class="{ 'is-invalid': errors.city }"
          >
          <div class="invalid-feedback">{{ errors.city }}</div>
        </div>

        <!-- Buttons -->
        <div class="d-flex justify-content-between mt-4">
          <button type="submit" class="btn btn-primary w-45" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ isEdit ? 'Update' : 'Add' }}
          </button>
          <router-link to="/customers" class="btn btn-secondary w-45">Cancel</router-link>
        </div>
      </form>

      <!-- Success message -->
      <div v-if="successMsg" class="alert alert-success mt-3 text-center py-2">
        {{ successMsg }}
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../axios'

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()
    const isEdit = ref(!!route.params.id)
    const customer = ref({ name: '', email: '', phone: '', city: '' })
    const errors = ref({})
    const successMsg = ref('')
    const loading = ref(false)

    // Regex: start-to-end, one or more allowed characters
    const nameRegex = /^[A-Za-z\s'-]+$/

    const sanitizeName = () => {
      if (customer.value.name) {
        customer.value.name = customer.value.name.replace(/[0-9]/g, '')
      }
    }

    const validate = () => {
      errors.value = {}
      let valid = true

      // Name validations
      if (!customer.value.name) {
        errors.value.name = 'Name is required'
        valid = false
      } else if (!nameRegex.test(customer.value.name)) {
        errors.value.name = "Name can only contain letters, spaces, hyphens and apostrophes"
        valid = false
      }

      // Email validations
      if (!customer.value.email) {
        errors.value.email = 'Email is required'
        valid = false
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.value.email)) {
        errors.value.email = 'Invalid email format'
        valid = false
      }

      // Phone validations (10 digits)
      if (!customer.value.phone) {
        errors.value.phone = 'Phone number is required'
        valid = false
      } else if (!/^[0-9]{10}$/.test(customer.value.phone)) {
        errors.value.phone = 'Phone must be 10 digits'
        valid = false
      }

      // City validations
      if (!customer.value.city) {
        errors.value.city = 'City is required'
        valid = false
      }

      return valid
    }

    const loadCustomer = async () => {
      if (isEdit.value) {
        try {
          const res = await api.get(`/customers/${route.params.id}`)
          customer.value = res.data
        } catch (err) {
          console.error(err)
        }
      }
    }

    const submitForm = async () => {
      successMsg.value = ''
      if (!validate()) return

      try {
        loading.value = true
        if (isEdit.value) {
          await api.put(`/customers/${route.params.id}`, customer.value)
          successMsg.value = 'Customer updated successfully!'
        } else {
          await api.post('/customers', customer.value)
          successMsg.value = 'Customer added successfully!'
          customer.value = { name: '', email: '', phone: '', city: '' }
        }

        setTimeout(() => {
          router.push('/customers')
        }, 800)
      } catch (err) {
        if (err.response?.data?.errors) {
          Object.keys(err.response.data.errors).forEach(key => {
            errors.value[key] = err.response.data.errors[key][0]
          })
        } else {
          console.error(err)
        }
      } finally {
        loading.value = false
      }
    }

    onMounted(loadCustomer)

    return { customer, isEdit, submitForm, errors, successMsg, loading, sanitizeName }
  }
}
</script>

<style scoped>
.customer-page {
  background: linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%);
}

.card {
  background-color: #fff;
}

.btn-primary {
  background-color: #007bff;
  border: none;
}

.btn-primary:hover {
  background-color: #0056b3;
}

.is-invalid {
  border-color: #dc3545 !important;
}

.w-45 {
  width: 45%;
}
</style>
