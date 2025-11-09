import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'
import { getAuth } from 'firebase/auth'

// Firebase konfigurace
const firebaseConfig = {
  apiKey: 'AIzaSyBnKXB70TrEp_cMWqw8v3NCLpYoOXqKK4c',
  authDomain: 'jirkuv-web.firebaseapp.com',
  databaseURL: 'https://jirkuv-web-default-rtdb.firebaseio.com',
  projectId: 'jirkuv-web',
  storageBucket: 'jirkuv-web.firebasestorage.app',
  messagingSenderId: '292999079545',
  appId: '1:292999079545:web:a6ff56c10dfea9561556a8',
  measurementId: 'G-54CR7LM9MG',
}

// Inicializace Firebase
const app = initializeApp(firebaseConfig)
const database = getDatabase(app)
const auth = getAuth(app)

export { database, auth }
