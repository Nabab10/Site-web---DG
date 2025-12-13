import ApiService from './api.service'

/**
 * Service d'exemple
 * Remplacez par vos propres services selon vos besoins
 */
class ExampleService extends ApiService {
  constructor() {
    super('/examples')
  }

  // Ajoutez ici des méthodes spécifiques à votre service
  // Par exemple :
  // async getByCategory(category) {
  //   const response = await this.client.get(`${this.endpoint}/category/${category}`)
  //   return response.data
  // }
}

export default new ExampleService()

