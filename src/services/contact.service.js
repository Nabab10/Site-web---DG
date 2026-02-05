import ApiService from './api.service'

class ContactService extends ApiService {
  constructor() {
    super('/contact')
  }
  async sendMessage(contactData) {
    try {
      const payload = {
        nom_prenom: contactData.nomPrenom,
        email: contactData.email,
        message: contactData.message || contactData.description
      }
      const response = await this.client.post(this.endpoint, payload)
      return response.data
    } catch (error) {
      throw this.handleError(error)
    }
  }
}

export default new ContactService()

