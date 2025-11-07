<template>
  <div class="login-page d-flex justify-content-center align-items-center vh-100 bg-light">
    <div class="card shadow-lg p-4" style="width: 100%; max-width: 400px; border-radius: 1rem;">
      <div class="text-center mb-4">
        <h2 class="fw-bold text-primary">Customer Portal</h2>
        <p class="text-muted">Login to manage customers</p>
      </div>

      <form @submit.prevent="login">
        <!-- Email -->
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input
            type="email"
            v-model.trim="email"
            class="form-control"
            placeholder="Enter your email"
            :class="{ 'is-invalid': errors.email }"
          >
          <div class="invalid-feedback">{{ errors.email }}</div>
        </div>

        <!-- Password -->
        <div class="mb-3">
          <label class="form-label">Password</label>
          <input
            type="password"
            v-model.trim="password"
            class="form-control"
            placeholder="Enter your password"
            :class="{ 'is-invalid': errors.password }"
          >
          <div class="invalid-feedback">{{ errors.password }}</div>
        </div>

        <button type="submit" class="btn btn-primary w-100 py-2" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>

      <p v-if="apiError" class="text-danger mt-3 text-center">{{ apiError }}</p>

      <div class="mt-4 text-center text-muted">
        &copy; 2025 Customer Management System
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../axios'

export default {
  setup() {
    const router = useRouter()
    const email = ref('')
    const password = ref('')
    const errors = ref({})
    const apiError = ref('')
    const loading = ref(false)

    // frontend validation
    const validate = () => {
      errors.value = {}
      let valid = true

      if (!email.value) {
        errors.value.email = 'Email is required'
        valid = false
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        errors.value.email = 'Please enter a valid email address'
        valid = false
      }

      if (!password.value) {
        errors.value.password = 'Password is required'
        valid = false
      } else if (password.value.length < 6) {
        errors.value.password = 'Password must be at least 6 characters long'
        valid = false
      }

      return valid
    }

    const login = async () => {
      apiError.value = ''
      if (!validate()) return

      try {
        loading.value = true
        const res = await api.post('/login', {
          email: email.value,
          password: password.value
        })

        localStorage.setItem('token', res.data.token)
        router.push('/customers')
      } catch (err) {
        apiError.value = err.response?.data?.error || 'Invalid email or password'
      } finally {
        loading.value = false
      }
    }

    return { email, password, errors, apiError, loading, login }
  }
}
</script>

<style scoped>
.login-page {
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
</style>
