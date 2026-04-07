<template>
  <div class="wrapper">
    <!-- Navbar -->
    <nav class="main-header navbar navbar-expand navbar-white navbar-light">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link" data-widget="pushmenu" href="#"><i class="fas fa-bars"></i></a>
        </li>
      </ul>

      <ul class="navbar-nav ml-auto">
        <li class="nav-item mr-2">
          <span class="nav-link text-muted">{{ userEmail }}</span>
        </li>
        <li class="nav-item">
          <button class="btn btn-sm btn-outline-danger mr-2" @click="logout">
            <i class="fas fa-sign-out-alt"></i> Logout
          </button>
        </li>
      </ul>
    </nav>

    <!-- Sidebar -->
    <aside class="main-sidebar sidebar-dark-primary elevation-4">
      <a href="#" class="brand-link">
        <span class="brand-text font-weight-light">Procurement System</span>
      </a>

      <div class="sidebar">
        <nav class="mt-2">
          <ul class="nav nav-pills nav-sidebar flex-column">
            <li class="nav-item">
              <router-link to="/procurements" class="nav-link" active-class="active">
                <i class="nav-icon fas fa-list"></i>
                <p>Procurements</p>
              </router-link>
            </li>
            <li class="nav-item">
              <router-link to="/procurements/create" class="nav-link" active-class="active">
                <i class="nav-icon fas fa-plus"></i>
                <p>Add New</p>
              </router-link>
            </li>
            <li>
              <router-link to="/dashboard" class="nav-link" active-class="active">
                <i class="nav-icon fas fa-tachometer-alt"></i>
                <p>Dashboard</p>
              </router-link>
            </li>
          </ul>
        </nav>
      </div>
    </aside>

    <!-- Content -->
    <div class="content-wrapper">
      <section class="content pt-3">
        <div class="container-fluid">
          <slot />
        </div>
      </section>
    </div>

    <footer class="main-footer">
      <strong>Procurement Management System</strong>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { auth } from '../firebase'
import { signOut } from 'firebase/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const userEmail = computed(() => auth.currentUser?.email || '')

async function logout() {
  await signOut(auth)
  router.push('/login')
}
</script>
