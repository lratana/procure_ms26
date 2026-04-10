import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'

import Login from '../pages/Login.vue'
import Dashboard from '@/pages/Dashboard.vue'

import ProcurementList from '../pages/procurements/ProcurementList.vue'
import ProcurementCreate from '../pages/procurements/ProcurementCreate.vue'
import ProcurementDetail from '../pages/procurements/ProcurementDetail.vue'
import ContractForm from '@/pages/contracts/ContractForm.vue'
import ContractList from '@/pages/contracts/ContractList.vue'
import Navbar from '@/components/includes/Navbar.vue'
import Sidebar from '@/components/includes/Sidebar.vue'
import Footer from '@/components/includes/Footer.vue'
import ContractDetail from '@/pages/contracts/ContractDetail.vue'
import ContractReportView from '@/pages/contracts/ContractReportView.vue'
import Procurement from '@/pages/procurements/procurement.vue'
const includes = {
  navbar: Navbar,
  sidebar: Sidebar,
  footer: Footer,
}

function getCurrentUser() {
  return new Promise((resolve, reject) => {
    const unsub = onAuthStateChanged(
      auth,
      (user) => {
        unsub()
        resolve(user)
      },
      reject,
    )
  })
}

async function requireAuth(to) {
  const user = await getCurrentUser()
  if (user) return true
  return { path: '/login', query: { redirect: to.fullPath } }
}

async function requireGuest() {
  const user = await getCurrentUser()
  if (user) return { path: '/dashboard' }
  return true
}

const routes = [
  {
    path: '/login',
    name: 'login',
    component: Login,
    beforeEnter: requireGuest,
  },
  { path: '/', redirect: '/dashboard' },
  {
    path: '/dashboard',
    name: 'dashboard',
    components: {
      default: Dashboard,
      ...includes,
    },
    beforeEnter: requireAuth,
  },
  {
    path: '/procurements',
    name: 'procurements.list',
    components: {
      default: ProcurementList,
      ...includes,
    },
    beforeEnter: requireAuth,
  },
  {
    path: '/procurements/create',
    name: 'procurements.create',
    components: {
      default: ProcurementCreate,
      ...includes,
    },
    beforeEnter: requireAuth,
  },
  {
    path: '/procurements/:id',
    name: 'procurements.detail',
    components: {
      default: ProcurementDetail,
      ...includes,
    },
    beforeEnter: requireAuth,
  },
  { path: '/:pathMatch(.*)*', redirect: '/dashboard' },

  {
    path: '/contracts/create',
    name: 'contracts.create',
    components: {
      default: ContractForm,
      ...includes,
    },
    beforeEnter: requireAuth,
  },
  {
    path: '/contracts/:id/edit',
    name: 'contracts.edit',
    components: {
      default: ContractForm,
      ...includes,
    },
    beforeEnter: requireAuth,
  },
  {
    path: '/contracts',
    name: 'contracts.list',
    components: {
      default: ContractList,
      ...includes,
    },
    meta: { guard: true },
    beforeEnter: requireAuth,
  },
  {
    path: '/contracts/:id',
    name: 'contracts.detail',
    components: {
      default: ContractDetail,
      ...includes,
    },
    beforeEnter: requireAuth,
  },
  {
  path: '/contracts/report',
  name: 'contract-report',
  components: {
      default: ContractReportView,
      ...includes,
    },
  beforeEnter: requireAuth,
  
},
  {
  path: '/procurement',
  name: 'procurement',
  components: {
      default: Procurement,
      ...includes,
    },
  beforeEnter: requireAuth,
},
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
