import ApiService from './api.service'

class FormationService extends ApiService {
  constructor() {
    super('/formations')
  }

  /**
   * Soumettre une inscription à une formation
   */
  async submitApplication(applicationData) {
    try {
      const response = await this.client.post(this.endpoint, applicationData)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }
}

export default new FormationService()

