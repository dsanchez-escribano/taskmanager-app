import axios from 'axios'

export interface Methodology {
  name: string
  description: string
  practices: string[]
}

export interface MethodologiesResponse {
  [key: string]: Methodology
}

const API_URL = '/methodologies'

export const methodologyService = {
  async getAllMethodologies(): Promise<MethodologiesResponse> {
    const response = await axios.get(API_URL)
    return response.data
  },

  async getMethodology(methodology: string): Promise<Methodology> {
    const response = await axios.get(`${API_URL}/${methodology}`)
    return response.data
  }
}
