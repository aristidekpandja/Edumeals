import { useState, useEffect } from 'react'

export const useApi = (endpoint, defaultValue = null) => {
  const [data, setData] = useState(defaultValue)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        // Simulating API call
        // In a real app, replace with: const response = await fetch(endpoint)
        // const result = await response.json()
        // setData(result)
        
        // For now, just return default value
        setData(defaultValue)
        setError(null)
      } catch (err) {
        setError(err.message)
        setData(defaultValue)
      } finally {
        setLoading(false)
      }
    }

    if (endpoint) {
      fetchData()
    }
  }, [endpoint, defaultValue])

  return { data, loading, error }
}
