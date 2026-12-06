import { useCallback, useEffect, useState } from 'react'

const REFRESH_INTERVAL_MS = 15000

export function formatDateTime(iso) {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}

export function formatSyncTime(iso) {
  if (!iso) return '--:--:--'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '--:--:--'
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date)
}

export function formatVnd(amount, currency = 'VND') {
  const num = Number(amount)
  if (!Number.isFinite(num)) return 'Liên hệ'
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: currency || 'VND',
    maximumFractionDigits: 0,
  }).format(num)
}

export default function useLivePortData() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(null)

  const apiEndpoint = import.meta.env.VITE_LIVE_PORT_API_URL || '/api/live-port-data'

  const fetchLiveData = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      try {
        const res = await fetch(apiEndpoint, {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        })
        const json = await res.json().catch(() => null)
        if (!res.ok || !json?.success) {
          throw new Error(json?.message || `HTTP ${res.status}`)
        }
        setData(json)
        setError(null)
      } catch (err) {
        setError(err?.message || 'Không thể kết nối máy chủ Railway.')
      } finally {
        setLoading(false)
        setRefreshing(false)
      }
    },
    [apiEndpoint]
  )

  useEffect(() => {
    fetchLiveData({ silent: false })
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchLiveData({ silent: true })
      }
    }, REFRESH_INTERVAL_MS)

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchLiveData({ silent: true })
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [fetchLiveData])

  return {
    data,
    loading,
    refreshing,
    error,
    refresh: () => fetchLiveData({ silent: true }),
    retry: () => fetchLiveData({ silent: false }),
  }
}
