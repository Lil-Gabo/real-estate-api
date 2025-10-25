# // 🏡 API REST: Agencia de Bienes Raíces (Miami) //

Este proyecto implementa una API RESTful completa (operaciones CRUD) para gestionar propiedades, utilizando Node.js, Express.js y Firebase Firestore.

# // 🚀 1. Requisitos y Configuración Inicial //

Asegúrate de tener instalado lo siguiente: Node.js (v14+) y npm.
1.1. Configuración de Firebase Firestore
Colección: Crea una base de datos Firestore y una colección llamada propiedades.Datos  

Iniciales: Agrega al menos 20 documentos con el schema requerido (título, ubicación, precio, área, habitaciones, baños, etc.).

Credenciales: En la Firebase Console, ve a Configuración del Proyecto $\rightarrow$ Cuentas de Servicio y genera la Clave Privada JSON.

# // Instalación del Proyecto //

 1. Clonar el repositorio
git clone <URL_DE_TU_REPOSITORIO>
cd real-estate-api

 2. Instalar dependencias
npm install

# // Configuración de Variables de Entorno //

Crea un archivo llamado .env en la raíz del proyecto y copia la siguiente estructura.

 .env
PORT=3000

 CLAVE SECRETA DE FIREBASE
 Pegar el contenido COMPLETO del JSON de la Service Account 
 en una sola línea y envuelto en comillas simples (').
FIREBASE_CONFIG_JSON='{"type": "service_account", "project_id": "...", "private_key_id": "...", "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n", "client_email": "...", "client_id": "...", "auth_uri": "...", "token_uri": "...", "auth_provider_x509_cert_url": "...", "client_x509_cert_url": "..."}'

# // Ejecución del Servidor //

inicia la api localmente con el siguiente comando

npm start
o: node server.js

El servidor estará disponible en http://localhost:3000

# // Endpoints de la API REST //

La ruta base para todos los endpoints es /propiedades

Método, Ruta,             
GET,    /propiedades,
POST,   /propiedades,     
GET,    /propiedades/:id, 
PATCH,  /propiedades/:id, 
DELETE, /propiedades/:id, 

Request                         Body,                Código Resp.
Listar todas las propiedades.,  N/A,                 200 OK
Crear una propiedad.,           Campos obligatorios, 201 Created / 400 Bad Request
Obtener una propiedad por ID.,  N/A,                 200 OK / 404 Not Found
Actualizar una propiedad.,      Campos a modificar,  200 OK / 404 Not Found
Eliminar una propiedad.,        N/A,                 200 OK / 404 Not Found

Ejemplo de Uso (POST)

Para crear una propiedad, envía el siguiente JSON a http://localhost:3000/propiedades:

esto va en el body del request =
{
  "titulo": "Casa Moderna en Coral Gables",
  "ubicacion": "456 Oak Ave, Miami, FL",
  "precio": 950000,
  "area": 200,
  "habitaciones": 4,
  "banos": 3,
  "descripcion": "Propiedad espaciosa con piscina."
}

# // Estructura del Proyecto (MVC) //

El proyecto sigue una arquitectura modular separando responsabilidades:

Carpeta        Responsabilidad
server.js,     Inicialización de Express y middleware global.
config/,       Lógica de conexión a la base de datos (firebase-admin).
middleware/,   Lógica de validación de datos (validator.js).
controllers/,  "Lógica de negocio (interacción directa con Firestore, operaciones CRUD)."
routes/,       Definición de rutas (mapeo de HTTP verbs a Controllers).