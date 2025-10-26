<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'
import { ErrorMessages } from '@/constants/errors'

const router = useRouter()
const authStore = useAuthStore()
const notification = useNotificationStore()
const { t } = useI18n()

const employeeId = ref('010101')
const password = ref('Avitrack123!')
const loading = ref(false)

const handleLogin = async () => {
  if (!employeeId.value || !password.value) {
    notification.warning(t('auth.please_enter_both'))
    return
  }

  loading.value = true
  
  try {
    const result = await authStore.login(employeeId.value, password.value)
    
    if (result && result.success) {
      notification.success(t('auth.login_success'))
      
      setTimeout(() => {
        router.push('/app').catch(err => {
          console.error('Router error:', err)
        })
      }, 500)
    } else {
      const errorMsg = result?.error || ErrorMessages.INVALID_CREDENTIALS
      notification.error(errorMsg)
    }
  } catch (error: any) {
    notification.error(error.message || t('auth.login_failed'))
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h1>{{ $t('common.app_name') }}</h1>
        <p>{{ $t('auth.subtitle') }}</p>
      </div>

      <el-form @submit.prevent="handleLogin">
        <el-form-item>
          <el-input
            v-model="employeeId"
            :placeholder="$t('auth.employee_id')"
            size="large"
            :prefix-icon="User"
          />
        </el-form-item>

        <el-form-item>
          <el-input
            v-model="password"
            type="password"
            :placeholder="$t('auth.password')"
            size="large"
            :prefix-icon="Lock"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <el-button
          type="primary"
          size="large"
          :loading="loading"
          @click="handleLogin"
          class="login-button"
        >
          {{ loading ? $t('common.loading') : $t('common.login') }}
        </el-button>
      </el-form>

      <div class="login-footer">
        <p class="demo-credentials">
          <strong>Demo:</strong> 010101 / Avitrack123!
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { User, Lock } from '@element-plus/icons-vue'

export default {
  components: {
    User,
    Lock
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.login-card {
  background: var(--color-background);
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
              0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-width: 420px;
  width: 100%;
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-header h1 {
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

.login-header p {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

:deep(.el-form-item) {
  margin-bottom: 1.5rem;
}

.login-button {
  width: 100%;
  margin-top: 0.5rem;
}

.login-footer {
  margin-top: 2rem;
  text-align: center;
}

.demo-credentials {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  background: var(--color-surface);
  padding: 0.75rem;
  border-radius: 8px;
}

.dark .login-container {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}
</style>
