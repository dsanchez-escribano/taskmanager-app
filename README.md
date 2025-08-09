# TaskManagerApp - Gestor de Tareas Colaborativas

✅ **APLICACIÓN CREADA EXITOSAMENTE**

Aplicación web completa para gestión colaborativa de tareas estilo Trello con Spring Boot + React + PostgreSQL.

## 🎯 Características Implementadas

### 🔐 Backend (Spring Boot)
- ✅ Autenticación JWT completa
- ✅ Modelos de datos (User, Board, TaskList, Task, Comment)
- ✅ Repositorios JPA
- ✅ Configuración de seguridad
- ✅ Controlador de autenticación
- ✅ Migraciones de base de datos con Flyway
- ✅ Documentación con Swagger

### 🎨 Frontend (React + TypeScript)
- ✅ Configuración con Vite
- ✅ Tailwind CSS para estilos
- ✅ Sistema de autenticación
- ✅ Context API para manejo de estado
- ✅ Páginas de Login y Register
- ✅ Dashboard principal
- ✅ Componentes reutilizables
- ✅ Rutas protegidas

## 🛠️ Stack Tecnológico

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Security + JWT
- JPA + Hibernate
- PostgreSQL
- Flyway
- Swagger/OpenAPI

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router

## 🚀 Instalación y Uso

### Prerrequisitos
- Java 17
- Node.js 18+
- PostgreSQL
- Maven

### 1. Configurar Base de Datos
```sql
-- Crear base de datos
CREATE DATABASE taskmanager;
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE taskmanager TO postgres;
```

### 2. Backend (Spring Boot)
```bash
cd taskmanager-app/backend

# Compilar y ejecutar
mvn spring-boot:run
```

El backend estará disponible en: http://localhost:8080

### 3. Frontend (React)
```bash
cd taskmanager-app/frontend

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

El frontend estará disponible en: http://localhost:5173

## 📚 Documentación API

Una vez iniciado el backend, la documentación Swagger estará disponible en:
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs**: http://localhost:8080/api-docs

## 🔗 Endpoints Principales

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario

## 🎨 Características de UI

- ✅ Diseño responsive con Tailwind CSS
- ✅ Formularios de login/registro
- ✅ Dashboard principal
- ✅ Header con navegación
- ✅ Rutas protegidas
- ✅ Estados de carga

## 🗃️ Estructura de Base de Datos

```sql
users (id, username, email, password, first_name, last_name, role, created_at, updated_at)
boards (id, title, description, owner_id, created_at, updated_at)
task_lists (id, title, position, board_id, created_at, updated_at)
tasks (id, title, description, due_date, position, priority, task_list_id, created_at, updated_at)
task_users (task_id, user_id) -- Tabla de unión para asignaciones
comments (id, content, task_id, author_id, created_at, updated_at)
```

## 🔧 Próximos Pasos para Desarrollo

### Funcionalidades Pendientes
1. **Gestión de Tableros**
   - CRUD de tableros
   - Lista de tableros del usuario

2. **Gestión de Listas**
   - CRUD de listas dentro de tableros
   - Reordenamiento drag & drop

3. **Gestión de Tareas**
   - CRUD de tareas
   - Asignación de usuarios
   - Mover tareas entre listas

4. **Sistema de Comentarios**
   - Comentarios en tareas
   - Historial de actividades

5. **Mejoras de UI/UX**
   - Drag & drop para tareas
   - Filtros y búsquedas
   - Notificaciones en tiempo real

## 📂 Estructura del Proyecto

```
taskmanager-app/
├── backend/                    # Spring Boot API
│   ├── src/main/java/com/example/taskmanager/
│   │   ├── controller/         # Controladores REST
│   │   ├── service/           # Lógica de negocio
│   │   ├── repository/        # Repositorios JPA
│   │   ├── model/            # Entidades
│   │   ├── dto/              # DTOs
│   │   └── config/           # Configuración
│   └── src/main/resources/
│       ├── application.properties
│       └── db/migration/      # Migraciones Flyway
└── frontend/                   # React Frontend
    ├── src/
    │   ├── components/        # Componentes reutilizables
    │   ├── pages/            # Páginas principales
    │   ├── contexts/         # Context API
    │   ├── services/         # Servicios HTTP
    │   └── styles.css        # Estilos globales
    ├── index.html
    └── vite.config.ts
```

## 🔒 Seguridad

- Autenticación JWT
- Contraseñas hasheadas con BCrypt
- CORS configurado
- Validación de datos
- Rutas protegidas

## 📝 Notas de Desarrollo

- La aplicación usa JWT con expiración de 24 horas
- Las migraciones de Flyway se ejecutan automáticamente
- El frontend está configurado para hacer proxy a `/api/**` → `http://localhost:8080`
- Todas las rutas requieren autenticación excepto `/auth/**`

¡La aplicación está lista para ser desarrollada y extendida! 🎉
