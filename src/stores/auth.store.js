import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import authService from '@/services/auth.service'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const token = ref(localStorage.getItem('auth_token') || null)
  const isLoading = ref(false)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)

  // Actions
  async function login(credentials) {
    try {
      isLoading.value = true
      error.value = null
      const response = await authService.login(credentials)
      token.value = response.token
      user.value = response.user
      return response
    } catch (err) {
      error.value = err.message || 'Erreur lors de la connexion'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function logout() {
    try {
      isLoading.value = true
      await authService.logout()
      token.value = null
      user.value = null
    } catch (err) {
      error.value = err.message || 'Erreur lors de la déconnexion'
    } finally {
      isLoading.value = false
    }
  }

  async function fetchCurrentUser() {
    try {
      isLoading.value = true
      error.value = null
      const userData = await authService.getCurrentUser()
      user.value = userData
      return userData
    } catch (err) {
      error.value = err.message || 'Erreur lors de la récupération de l\'utilisateur'
      token.value = null
      user.value = null
      throw err
    } finally {
      isLoading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    user,
    token,
    isLoading,
    error,
    // Getters
    isAuthenticated,
    // Actions
    login,
    logout,
    fetchCurrentUser,
    clearError
  }
})

