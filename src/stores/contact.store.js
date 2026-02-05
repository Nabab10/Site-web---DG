import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useToast } from 'vue-toastification'
import contactService from '@/services/contact.service'

/**
 * Store pour la gestion du formulaire de contact
 */
export const useContactStore = defineStore('contact', () => {
  // State
  const isSubmitting = ref(false)
  const formData = ref({
    nomPrenom: '',
    email: '',
    description: ''
  })

  // Initialiser le toast
  const toast = useToast()

  // Actions
  /**
   * Envoyer le formulaire de contact
   */
  async function submitContactForm() {
    try {
      isSubmitting.value = true

      // Validation basique côté client
      if (!formData.value.nomPrenom.trim()) {
        toast.error('Le nom est obligatoire')
        isSubmitting.value = false
        return
      }
      if (!formData.value.email.trim()) {
        toast.error('L\'email est requis')
        isSubmitting.value = false
        return
      }
      if (!formData.value.description.trim()) {
        toast.error('Le message est obligatoire')
        isSubmitting.value = false
        return
      }

      // Validation de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.value.email)) {
        toast.error('Veuillez entrer une adresse email valide')
        isSubmitting.value = false
        return
      }

      // Envoyer les données à l'API
      const response = await contactService.sendMessage({
        nomPrenom: formData.value.nomPrenom,
        email: formData.value.email,
        message: formData.value.description
      })

      // Réinitialiser le formulaire
      resetForm()

      // Afficher le message de succès
      toast.success(
        response.message || 'Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.',
        {
          timeout: 5000
        }
      )

      return response
    } catch (error) {
      // Gérer les erreurs backend
      let errorMessage = 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.'

      // Format d'erreur retourné par ApiService.handleError (avec status et data)
      if (error.status !== undefined) {
        const status = error.status
        const errorData = error.data || {}

        // Erreur de validation (422)
        if (status === 422) {
          // Laravel renvoie les erreurs de validation dans un objet errors
          if (errorData.errors) {
            const validationErrors = Object.values(errorData.errors).flat()
            errorMessage = validationErrors.length > 0 
              ? validationErrors[0] 
              : errorData.message || 'Veuillez vérifier les informations saisies.'
          } else {
            errorMessage = errorData.message || error.message || 'Veuillez vérifier les informations saisies.'
          }
        }
        // Erreur serveur (500, 503, etc.)
        else if (status >= 500) {
          errorMessage = errorData.message || error.message || 'Erreur serveur. Veuillez réessayer plus tard.'
        }
        // Autres erreurs (400, 401, 403, 404, etc.)
        else {
          errorMessage = errorData.message || error.message || 'Une erreur est survenue.'
        }
      }
      // Erreur avec réponse du serveur (format axios direct)
      else if (error.response) {
        const status = error.response.status
        const errorData = error.response.data || {}

        // Erreur de validation (422)
        if (status === 422 && errorData.errors) {
          const validationErrors = Object.values(errorData.errors).flat()
          errorMessage = validationErrors.length > 0 
            ? validationErrors[0] 
            : errorData.message || 'Veuillez vérifier les informations saisies.'
        }
        // Erreur serveur (500, 503, etc.)
        else if (status >= 500) {
          errorMessage = errorData.message || 'Erreur serveur. Veuillez réessayer plus tard.'
        }
        // Autres erreurs (400, 401, 403, 404, etc.)
        else {
          errorMessage = errorData.message || errorData.error || 'Une erreur est survenue.'
        }
      }
      // Erreur réseau (pas de réponse du serveur)
      else if (error.request) {
        errorMessage = 'Impossible de contacter le serveur. Vérifiez votre connexion internet.'
      }
      // Erreur avec message personnalisé
      else if (error.message) {
        errorMessage = error.message
      }
      // Erreur avec data.message (format ApiService.handleError)
      else if (error.data?.message) {
        errorMessage = error.data.message
      }

      // Afficher l'erreur via toast
      toast.error(errorMessage, {
        timeout: 6000
      })

      // Re-lancer l'erreur pour permettre au composant de la gérer si nécessaire
      throw error
    } finally {
      isSubmitting.value = false
    }
  }

  /**
   * Réinitialiser le formulaire
   */
  function resetForm() {
    formData.value = {
      nomPrenom: '',
      email: '',
      description: ''
    }
  }

  /**
   * Mettre à jour les données du formulaire
   */
  function updateFormData(field, value) {
    if (formData.value.hasOwnProperty(field)) {
      formData.value[field] = value
    }
  }

  return {
    // State
    isSubmitting,
    formData,
    // Actions
    submitContactForm,
    resetForm,
    updateFormData
  }
})

