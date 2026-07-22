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

##Fotos de evidencia de funcionalidad

<img width="501" height="352" alt="Captura de pantalla 2026-07-22 143043" src="https://github.com/user-attachments/assets/dc456f14-7a56-4229-866c-fd077260c842" />
<img width="470" height="410" alt="Captura de pantalla 2026-07-22 143102" src="https://github.com/user-attachments/assets/971803fd-982f-45f6-a25a-228e143cfc4b" />
<img width="512" height="465" alt="Captura de pantalla 2026-07-22 143114" src="https://github.com/user-attachments/assets/edd1c011-2820-43ed-8d86-64b0129aa7dc" />
<img width="510" height="550" alt="Captura de pantalla 2026-07-22 143123" src="https://github.com/user-attachments/assets/721274a8-2342-42c2-8905-7ff87744db06" />
<img width="660" height="477" alt="Captura de pantalla 2026-07-22 143134" src="https://github.com/user-attachments/assets/ff0736bd-c829-4519-8a26-4f33206edf76" />
<img width="597" height="520" alt="Captura de pantalla 2026-07-22 143141" src="https://github.com/user-attachments/assets/5b6d7d04-100d-4095-b61f-88fd4f0f08f3" />
<img width="702" height="726" alt="Captura de pantalla 2026-07-22 143159" src="https://github.com/user-attachments/assets/6ee9fd48-561a-482d-9015-c09989ae9d6d" />
<img width="745" height="772" alt="Captura de pantalla 2026-07-22 143207" src="https://github.com/user-attachments/assets/18e23297-1d46-424a-948f-2dd32ca6ef33" />







