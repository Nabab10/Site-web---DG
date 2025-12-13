import apiClient from '@/api/axios'

/**
 * Service de base pour les appels API
 * Tous les services API doivent étendre cette classe
 */
class ApiService {
  constructor(endpoint) {
    this.endpoint = endpoint
    this.client = apiClient
  }

  /**
   * Récupérer toutes les ressources
   */
  async getAll(params = {}) {
    try {
      const response = await this.client.get(this.endpoint, { params })
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Récupérer une ressource par ID
   */
  async getById(id) {
    try {
      const response = await this.client.get(`${this.endpoint}/${id}`)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Créer une nouvelle ressource
   */
  async create(data) {
    try {
      const response = await this.client.post(this.endpoint, data)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Mettre à jour une ressource
   */
  async update(id, data) {
    try {
      const response = await this.client.put(`${this.endpoint}/${id}`, data)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Supprimer une ressource
   */
  async delete(id) {
    try {
      const response = await this.client.delete(`${this.endpoint}/${id}`)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Gestion des erreurs
   */
  handleError(error) {
    if (error.response) {
      // Erreur de réponse du serveur
      return {
        message: error.response.data?.message || 'Une erreur est survenue',
        status: error.response.status,
        data: error.response.data
      }
    } else if (error.request) {
      // Requête effectuée mais pas de réponse
      return {
        message: 'Aucune réponse du serveur',
        status: 0
      }
    } else {
      // Erreur lors de la configuration de la requête
      return {
        message: error.message || 'Une erreur est survenue',
        status: 0
      }
    }
  }
}

export default ApiService

