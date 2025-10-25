require('dotenv').config();
const admin = require('firebase-admin');

const rawServiceAccountJson = process.env.FIREBASE_CONFIG_JSON;

if (!rawServiceAccountJson) {
    throw new Error("La variable de entorno FIREBASE_CONFIG_JSON no está definida o está vacía.");
}

try {
    const serviceAccount = JSON.parse(rawServiceAccountJson); 

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });

    console.log('Firebase Admin SDK inicializado correctamente.');
    const db = admin.firestore();
    
    module.exports = { db };
} catch (error) {
    console.error("Error al inicializar Firebase Admin SDK o al parsear el JSON de credenciales:", error);

    process.exit(1); 
}