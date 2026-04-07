import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCxgOuPHNFbOQfuYz9VgayT1qIN9-sCAS4',
  authDomain: 'procurems-68409.firebaseapp.com',
  projectId: 'procurems-68409',
  storageBucket: 'procurems-68409.firebasestorage.app',
  messagingSenderId: '395892395517',
  appId: '1:395892395517:web:faa9aeb9f44fdb0ce05d94',
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)
export const storage = getStorage(app)
