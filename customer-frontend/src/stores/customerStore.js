import { defineStore } from 'pinia'
import api from '../axios'

export const useCustomerStore = defineStore('customerStore', {
  state: () => ({
    customers: {},
    search: '',
    loading: false,
  }),

  actions: {
    async fetchCustomers(page = 1) {
      this.loading = true
      try {
        const res = await api.get('/customers', {
          params: { page, search: this.search },
        })
        this.customers = res.data
      } catch (err) {
        console.error('Error fetching customers:', err)
      } finally {
        this.loading = false
      }
    },

    async removeCustomer(id) {
      if (confirm('Are you sure you want to delete this customer?')) {
        try {
          await api.delete(`/customers/${id}`)
          this.fetchCustomers(this.customers.current_page)
        } catch (err) {
          console.error(err)
        }
      }
    },
  },
})
