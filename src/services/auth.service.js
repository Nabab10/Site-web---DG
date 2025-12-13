import ApiService from './api.service'

/**
 * Service d'authentification
 */
class AuthService extends ApiService {
  constructor() {
    super('/auth')
  }

  /**
   * Connexion
   */
  async login(credentials) {
    try {
      const response = await this.client.post(`${this.endpoint}/login`, credentials)
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token)
      }
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Déconnexion
   */
  async logout() {
    try {
      await this.client.post(`${this.endpoint}/logout`)
      localStorage.removeItem('auth_token')
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Récupérer l'utilisateur actuel
   */
  async getCurrentUser() {
    try {
      const response = await this.client.get(`${this.endpoint}/me`)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }

  /**
   * Rafraîchir le token
   */
  async refreshToken() {
    try {
      const response = await this.client.post(`${this.endpoint}/refresh`)
      if (response.data.token) {
        localStorage.setItem('auth_token', response.data.token)
      }
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }
}

export default new AuthService()

