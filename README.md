# Servidor HTTP Nativo con Node.js - CRUD de Productos y Clientes

**Estudiante:** Jancarlo Ramos  
**Repositorio:** [Servidor_HTTP_Nativo_JancarloRamos](https://github.com/jramos-2025162/Servidor_HTTP_Nativo_JancarloRamos.git)

---

## Parte I. Investigación

### • ¿Qué es Node.js?
Node.js es un entorno de ejecución de JavaScript del lado del servidor, construido sobre el motor V8 de Google Chrome. Permite ejecutar JavaScript fuera del navegador mediante un modelo de I/O no bloqueante y orientado a eventos.

### • ¿Qué es un servidor HTTP?
Es un programa informático que procesa peticiones web bajo el protocolo HTTP enviadas por un cliente (como un navegador o Postman) y responde con los recursos solicitados o mensajes en formato JSON, HTML, etc.

### • ¿Cuál es la diferencia entre Node.js y Express?
- **Node.js:** Es el entorno de ejecución que proporciona las herramientas nativas del sistema.
- **Express:** Es un framework minimalista creado para Node.js que simplifica el enrutamiento, middlewares y manejo de solicitudes HTTP.

### • ¿Qué hace el módulo `http`?
Es el módulo nativo de Node.js para crear servidores web y recibir/responder peticiones de red sin instalar librerías externas.

### • ¿Qué significa REST?
REST (*Representational State Transfer*) es una arquitectura estándar para el diseño de servicios web que utiliza URIs para identificar recursos y los métodos HTTP (`GET`, `POST`, `PUT`, `DELETE`) para manipularlos.

### • ¿Qué es una API?
Una API (*Application Programming Interface*) es un conjunto de reglas y protocolos que permite la comunicación programática entre diferentes sistemas de software.

### • ¿Qué diferencia existe entre GET y POST?
- **GET:** Utilizado para consultar o recuperar datos. No modifica el estado del servidor y los datos viajan en la URL.
- **POST:** Utilizado para enviar información en el cuerpo de la petición (*body*) y crear un nuevo recurso en el servidor.

### • ¿Qué diferencia existe entre PUT y PATCH?
- **PUT:** Modifica o reemplaza un recurso completo con los datos provistos.
- **PATCH:** Aplica cambios o actualizaciones parciales sobre un recurso.

### • ¿Qué hace DELETE?
Elimina permanentemente un recurso específico del servidor según la dirección o ID provisto.

### • ¿Qué es JSON?
JSON (*JavaScript Object Notation*) es un formato de texto ligero y legible para el intercambio estructurado de datos entre clientes y servidores.

---

## Pruebas de Endpoints

### Productos
GET http://localhost:3000/productos/1
POST http://localhost:3000/productos
{
    "id": "2",
    "nombre": "Teclado",
    "descripcion": "Teclado mecánico",
    "precio": 350,
    "stock": 8,
    "categoria": "Tecnología",
    "estado": "DISPONIBLE"
}
PUT http://localhost:3000/productos/2
{
    "nombre": "Teclado RGB",
    "precio": 400
}
DELETE http://localhost:3000/productos/2

### Clientes
GET URL:http://localhost:3000/clientes
POST URL:http://localhost:3000/clientes
{
    "id": "2",
    "nombre": "Jancarlo",
    "apellido": "Ramos",
    "correo": "jancarlo@gmail.com",
    "telefono": "12345678",
    "estado": "ACTIVO"
}
GET URL:http://localhost:3000/clientes/2
PUT URL:http://localhost:3000/clientes/1
{
    "nombre": "Antonio",
    "telefono": "55554444"
}
DELETE URL:http://localhost:3000/clientes/1