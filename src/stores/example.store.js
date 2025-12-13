import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import exampleService from '@/services/example.service'

/**
 * Store d'exemple
 * Remplacez par vos propres stores selon vos besoins
 */
export const useExampleStore = defineStore('example', () => {
  // State
  const items = ref([])
  const currentItem = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  // Getters
  const itemsCount = computed(() => items.value.length)

  // Actions
  async function fetchAll(params = {}) {
    try {
      isLoading.value = true
      error.value = null
      const data = await exampleService.getAll(params)
      items.value = data
      return data
    } catch (err) {
      error.value = err.message || 'Erreur lors de la récupération des données'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function fetchById(id) {
    try {
      isLoading.value = true
      error.value = null
      const data = await exampleService.getById(id)
      currentItem.value = data
      return data
    } catch (err) {
      error.value = err.message || 'Erreur lors de la récupération de l\'élément'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function createItem(itemData) {
    try {
      isLoading.value = true
      error.value = null
      const data = await exampleService.create(itemData)
      items.value.push(data)
      return data
    } catch (err) {
      error.value = err.message || 'Erreur lors de la création'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function updateItem(id, itemData) {
    try {
      isLoading.value = true
      error.value = null
      const data = await exampleService.update(id, itemData)
      const index = items.value.findIndex(item => item.id === id)
      if (index !== -1) {
        items.value[index] = data
      }
      if (currentItem.value?.id === id) {
        currentItem.value = data
      }
      return data
    } catch (err) {
      error.value = err.message || 'Erreur lors de la mise à jour'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function deleteItem(id) {
    try {
      isLoading.value = true
      error.value = null
      await exampleService.delete(id)
      items.value = items.value.filter(item => item.id !== id)
      if (currentItem.value?.id === id) {
        currentItem.value = null
      }
    } catch (err) {
      error.value = err.message || 'Erreur lors de la suppression'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  function reset() {
    items.value = []
    currentItem.value = null
    error.value = null
  }

  return {
    // State
    items,
    currentItem,
    isLoading,
    error,
    // Getters
    itemsCount,
    // Actions
    fetchAll,
    fetchById,
    createItem,
    updateItem,
    deleteItem,
    clearError,
    reset
  }
})

