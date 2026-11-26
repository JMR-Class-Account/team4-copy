import { useEffect, useState } from 'react'
import { apiRequest } from './api'

export default function useApiResource(path, token) {
  const [request, setRequest] = useState(0)
  const [result, setResult] = useState(null)
  const refresh = () => setRequest(n => n + 1)

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    apiRequest(path, { token, signal: controller.signal })
      .then(data => {
        if (!controller.signal.aborted) setResult({ path, token, request, data })
      })
      .catch(error => {
        if (!controller.signal.aborted) setResult({ path, token, request, error: error.message })
      })
    return () => controller.abort()
  }, [path, token, request])

  const current = result?.path === path && result.token === token && result.request === request
  return { data: current ? result.data : null, error: current ? result.error : '', loading: Boolean(path && !current), refresh }
}
