import { defineStore } from 'pinia'
import api from '../axios'
import router from '../router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    user: null,
  }),
  actions: {
    async login(email, password) {
      try {
        const res = await api.post('/login', { email, password })
        this.token = res.data.token
        localStorage.setItem('token', this.token)
        router.push('/customers')
      } catch (err) {
        throw err
      }
    },
    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem('token')
      router.push('/login')
    },
  },
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
})
