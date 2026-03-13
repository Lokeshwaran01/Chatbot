import { useState } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'

const useGemini = () => {
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Initialize Gemini API - Using correct model name
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
  
  const sendMessage = async (message) => {
    setLoading(true)
    setError(null)
    
    try {
      // Check if API key exists
      if (!API_KEY) {
        throw new Error('API key is missing. Please check your .env file.')
      }

      const genAI = new GoogleGenerativeAI(API_KEY)
      
      // Using the correct model name - gemini-1.5-flash (2.5 flash doesn't exist yet)
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
      
      const result = await model.generateContent(message)
      const response = await result.response
      const text = response.text()
      setResponse(text)
      return text
    } catch (err) {
      console.error('Error sending message:', err)
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { sendMessage, response, loading, error }
}

export default useGemini