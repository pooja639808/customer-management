<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCustomerStore } from '../stores/customerStore'

const router = useRouter()
const store = useCustomerStore()

const changePage = (page) => {
  if (page < 1 || page > store.customers.last_page) return
  store.fetchCustomers(page)
}

const logout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}

onMounted(() => store.fetchCustomers())
</script>

<template>
  <div class="customer-dashboard">
    <div class="header bg-primary text-white p-2 d-flex justify-content-between align-items-center">
      <h2 class="mb-0">Customer Management</h2>
      <div>
        <router-link to="/customers/add" class="btn btn-light me-2">Add Customer</router-link>
        <button class="btn btn-danger" @click="logout">Logout</button>
      </div>
    </div>

    <div class="container py-4">
      <!-- Search -->
      <div class="mb-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div class="input-group" style="max-width: 400px;">
          <input
            v-model="store.search"
            type="text"
            class="form-control"
            placeholder="Search by name, email, phone or city..."
          />
          <button class="btn btn-primary" @click="store.fetchCustomers">
            <i class="bi bi-search"></i> Search
          </button>
        </div>
      </div>

      <div v-if="store.loading" class="text-center py-4">
        <div class="spinner-border text-primary"></div>
      </div>

      <div v-else-if="store.customers.data?.length === 0" class="text-center text-muted py-5">
        No customers found.
      </div>

      <div v-else class="table-responsive">
        <table class="table table-striped table-hover align-middle">
          <thead class="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th class="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(c, index) in store.customers.data" :key="c.id">
              <td>{{ index + 1 + (store.customers.current_page-1)*store.customers.per_page }}</td>
              <td>{{ c.name }}</td>
              <td>{{ c.email }}</td>
              <td>{{ c.phone }}</td>
              <td>{{ c.city }}</td>
              <td class="text-center">
                <router-link :to="`/customers/view/${c.id}`" class="btn btn-info btn-sm me-1">View</router-link>
                <router-link :to="`/customers/edit/${c.id}`" class="btn btn-warning btn-sm me-1">Edit</router-link>
                <button class="btn btn-danger btn-sm" @click="store.removeCustomer(c.id)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <nav v-if="store.customers.last_page > 1" class="mt-3">
        <ul class="pagination justify-content-center">
          <li class="page-item" :class="{ disabled: store.customers.current_page === 1 }">
            <button class="page-link" @click="changePage(store.customers.current_page - 1)">Previous</button>
          </li>
          <li class="page-item" v-for="n in store.customers.last_page" :key="n" :class="{ active: n === store.customers.current_page }">
            <button class="page-link" @click="changePage(n)">{{ n }}</button>
          </li>
          <li class="page-item" :class="{ disabled: store.customers.current_page === store.customers.last_page }">
            <button class="page-link" @click="changePage(store.customers.current_page + 1)">Next</button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>
