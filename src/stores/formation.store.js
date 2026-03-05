import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useToast } from 'vue-toastification'
import formationService from '@/services/formation.service'

/**
 * Store pour la gestion des inscriptions aux formations
 * Utilisé par les formulaires CCNA et Fibre optique.
 */
export const useFormationStore = defineStore('formation', () => {
  const isSubmitting = ref(false)
  const error = ref(null)

  const toast = useToast()

  /**
   * Soumettre une inscription
   * @param {Object} formData - Données du formulaire côté front
   * @param {string} formationType - 'CCNA' ou 'FIBRE_OPTIC' par exemple
   */
  async function submitApplication(formData, formationType) {
    try {
      isSubmitting.value = true
      error.value = null

      const payload = {
        nom: formData.nom,
        prenoms: formData.prenoms,
        email: formData.email,
        pays: formData.pays,
        // type de formation : soit explicite, soit repris du formulaire
        formation: formationType || formData.formation,
        niveau: formData.niveau,
        motivation: formData.motivation,
        engager: formData.engager,
        connu: formData.connu,
        pages: formData.pages,
        reseaux: formData.reseaux
      }

      const response = await formationService.submitApplication(payload)

      toast.success(
        response.message || 'Votre inscription a été envoyée avec succès !',
        { timeout: 5000 }
      )

      return response
    } catch (err) {
      let errorMessage = 'Une erreur est survenue lors de l’envoi du formulaire.'

      if (err.status !== undefined) {
        const status = err.status
        const errorData = err.data || {}

        if (status === 422 && errorData.errors) {
          const validationErrors = Object.values(errorData.errors).flat()
          errorMessage = validationErrors[0] || errorData.message || errorMessage
        } else if (status >= 500) {
          errorMessage = errorData.message || 'Erreur serveur. Veuillez réessayer plus tard.'
        } else {
          errorMessage = errorData.message || errorMessage
        }
      } else if (err.response) {
        const status = err.response.status
        const errorData = err.response.data || {}

        if (status === 422 && errorData.errors) {
          const validationErrors = Object.values(errorData.errors).flat()
          errorMessage = validationErrors[0] || errorData.message || errorMessage
        } else if (status >= 500) {
          errorMessage = errorData.message || 'Erreur serveur. Veuillez réessayer plus tard.'
        } else {
          errorMessage = errorData.message || errorData.error || errorMessage
        }
      } else if (err.request) {
        errorMessage = 'Impossible de contacter le serveur. Vérifiez votre connexion internet.'
      } else if (err.message) {
        errorMessage = err.message
      }

      error.value = errorMessage
      toast.error(errorMessage, { timeout: 6000 })
      throw err
    } finally {
      isSubmitting.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  return {
    isSubmitting,
    error,
    submitApplication,
    clearError
  }
})

