import { initializeApp } from "firebase/app"
// @ts-ignore
import { initializeAuth, getReactNativePersistence } from "firebase/auth"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { getFirestore } from "firebase/firestore"

	const firebaseConfig = {
	  apiKey: "AIzaSyBFSuuxejdTlLB8t8xXFW0Dm5-fAJwBfKY",
	  authDomain: "bossbloom-bfd1b.firebaseapp.com",
	  projectId: "bossbloom-bfd1b",
	  storageBucket: "bossbloom-bfd1b.firebasestorage.app",
	  messagingSenderId: "1025418946808",
	  appId: "1:1025418946808:web:dd165b87088a3b4d81330d"
	};


const app = initializeApp(firebaseConfig)

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
})

export const db = getFirestore(app)