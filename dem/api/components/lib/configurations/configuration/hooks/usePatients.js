// src/lib/hooks/usePatients.js
import { useState, useEffect } from 'react'

export const usePatients = (filters = {}) => {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [total, setTotal] = useState(0)

  const fetchPatients = async () => {
    try {
      setLoading(true)
      setError(null)

      const params = new URLSearchParams()
      if (filters.stage) params.append('stage', filters.stage)
      if (filters.search) params.append('search', filters.search)
      if (filters.limit) params.append('limit', filters.limit)
      if (filters.offset) params.append('offset', filters.offset)

      const response = await fetch(`/api/patients?${params}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch patients')
      }

      setPatients(data.patients)
      setTotal(data.total)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [filters.stage, filters.search, filters.limit, filters.offset])

  const addPatient = async (patientData) => {
    try {
      const response = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patientData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create patient')
      }

      setPatients(prev => [data.patient, ...prev])
      return { success: true, patient: data.patient }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  const updatePatient = async (id, updateData) => {
    try {
      const response = await fetch(`/api/patients/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update patient')
      }

      setPatients(prev => 
        prev.map(p => p.id === id ? { ...p, ...data.patient } : p)
      )
      return { success: true, patient: data.patient }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  const deletePatient = async (id) => {
    try {
      const response = await fetch(`/api/patients/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete patient')
      }

      setPatients(prev => prev.filter(p => p.id !== id))
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  return {
    patients,
    loading,
    error,
    total,
    refetch: fetchPatients,
    addPatient,
    updatePatient,
    deletePatient
  }
}

// src/lib/hooks/usePatient.js (Single patient hook)
export const usePatient = (id) => {
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPatient = async () => {
    if (!id) return

    try {
      setLoading(true)
      setError(null)

      const response = await fetch(`/api/patients/${id}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch patient')
      }

      setPatient(data.patient)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPatient()
  }, [id])

  return { patient, loading, error, refetch: fetchPatient }
}

// src/lib/hooks/useFollowUps.js
export const useFollowUps = (patientId) => {
  const [followUps, setFollowUps] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const addFollowUp = async (followUpData) => {
    try {
      const response = await fetch('/api/followups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...followUpData,
          patient_id: patientId
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to add follow-up')
      }

      setFollowUps(prev => [...prev, data.followUp])
      return { success: true, followUp: data.followUp }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  const updateFollowUp = async (id, updateData) => {
    try {
      const response = await fetch(`/api/followups/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update follow-up')
      }

      setFollowUps(prev => 
        prev.map(f => f.id === id ? { ...f, ...data.followUp } : f)
      )
      return { success: true, followUp: data.followUp }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  return {
    followUps,
    loading,
    error,
    addFollowUp,
    updateFollowUp
  }
}

// src/lib/hooks/useReminders.js
export const useReminders = () => {
  const [reminders, setReminders] = useState([])
  const [dueReminders, setDueReminders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDueReminders = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/reminders/due')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch due reminders')
      }

      setDueReminders(data.reminders)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const sendReminder = async (reminderId, method = 'email') => {
    try {
      const response = await fetch('/api/reminders/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reminder_id: reminderId,
          method: method
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send reminder')
      }

      return { success: true, message: data.message }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  const markReminderComplete = async (reminderId) => {
    try {
      const response = await fetch(`/api/reminders/${reminderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completed: true,
          enabled: false
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to mark reminder complete')
      }

      setDueReminders(prev => prev.filter(r => r.id !== reminderId))
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  useEffect(() => {
    fetchDueReminders()
    
    // Set up interval to check for due reminders every minute
    const interval = setInterval(fetchDueReminders, 60000)
    
    return () => clearInterval(interval)
  }, [])

  return {
    reminders,
    dueReminders,
    loading,
    error,
    refetch: fetchDueReminders,
    sendReminder,
    markReminderComplete
  }
}