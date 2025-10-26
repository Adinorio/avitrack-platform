import { defineStore } from 'pinia'
import { ElMessage, ElNotification } from 'element-plus'

export const useNotificationStore = defineStore('notification', () => {
  
  const showMessage = (message: string, type: 'success' | 'warning' | 'error' | 'info' = 'info', duration = 3000) => {
    ElMessage({
      message,
      type,
      duration,
      grouping: true,
      showClose: true
    })
  }

  const showNotification = (
    title: string, 
    message: string, 
    type: 'success' | 'warning' | 'error' | 'info' = 'info'
  ) => {
    ElNotification({
      title,
      message,
      type,
      duration: 4000,
      position: 'top-right'
    })
  }

  // Convenience methods
  const success = (message: string, duration?: number) => {
    showMessage(message, 'success', duration)
  }

  const error = (message: string, duration?: number) => {
    showMessage(message, 'error', duration || 0) // Stay until clicked
  }

  const warning = (message: string, duration?: number) => {
    showMessage(message, 'warning', duration)
  }

  const info = (message: string, duration?: number) => {
    showMessage(message, 'info', duration)
  }

  // Notification methods (top-right corner)
  const notifySuccess = (title: string, message: string) => {
    showNotification(title, message, 'success')
  }

  const notifyError = (title: string, message: string) => {
    showNotification(title, message, 'error')
  }

  const notifyWarning = (title: string, message: string) => {
    showNotification(title, message, 'warning')
  }

  const notifyInfo = (title: string, message: string) => {
    showNotification(title, message, 'info')
  }

  return {
    success,
    error,
    warning,
    info,
    notifySuccess,
    notifyError,
    notifyWarning,
    notifyInfo
  }
})

