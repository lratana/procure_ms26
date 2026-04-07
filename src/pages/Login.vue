<template>
  <div class="content-wrapper p-3">
    <div class="container-fluid">
      <div class="login-page" style="min-height: 100vh">
        <div class="login-box">
          <div class="card card-outline card-primary">
            <div class="card-header text-center"><b>Procurement</b> System</div>
            <div class="card-body">
              <p class="login-box-msg">Sign in to start your session</p>

              <div v-if="error" class="alert alert-danger">{{ error }}</div>

              <form @submit.prevent="login">
                <div class="input-group mb-3">
                  <input
                    v-model="email"
                    type="email"
                    class="form-control"
                    placeholder="Email"
                    required
                  />
                  <div class="input-group-append">
                    <div class="input-group-text"><span class="fas fa-envelope"></span></div>
                  </div>
                </div>

                <div class="input-group mb-3">
                  <input
                    v-model="password"
                    type="password"
                    class="form-control"
                    placeholder="Password"
                    required
                  />
                  <div class="input-group-append">
                    <div class="input-group-text"><span class="fas fa-lock"></span></div>
                  </div>
                </div>

                <button class="btn btn-primary btn-block" :disabled="loading">
                  <span v-if="loading"><i class="fas fa-spinner fa-spin"></i> Signing in...</span>
                  <span v-else>Sign In</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { auth } from '../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'

const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function login() {
  loading.value = true
  error.value = ''

  try {
    const credential = await signInWithEmailAndPassword(auth, email.value, password.value)
    const token = await credential.user.getIdToken()
    localStorage.setItem('token', token)

    const redirect = route.query.redirect || '/dashboard'
    router.push(redirect)
  } catch (e) {
    if (e.code === 'auth/invalid-credential') {
      error.value = 'Invalid email or password'
    } else if (e.code === 'auth/too-many-requests') {
      error.value = 'Too many attempts. Please try again later.'
    } else {
      error.value = e?.message || 'Login failed'
    }
  } finally {
    loading.value = false
  }
}
</script>
