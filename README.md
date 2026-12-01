# Mi Equipo – Gestión de Fútbol Infantil

Aplicación web para gestionar un equipo de fútbol infantil: plantilla, calendario, estadísticas y comunicación. Pensada para quitar carga administrativa a los entrenadores y mantener a los padres informados.

## Funcionalidades

### 1. Gestión de plantilla y jugadores
- **Fichas personales**: foto, fecha de nacimiento, posición, contactos de padres/tutores.
- **Información médica**: alergias, condiciones especiales, contacto de emergencia.
- **Control de pagos**: cuota mensual, uniforme, inscripciones a torneos (estado pagado/pendiente/vencido).

### 2. Calendario y asistencia
- **Entrenamientos y partidos**: fechas, horarios y enlace a Google Maps.
- **RSVP**: espacio preparado para que los padres confirmen asistencia a partidos.
- **Puntualidad**: base para registro futuro.

### 3. Seguimiento deportivo (gamificación)
- **Estadísticas**: goles, asistencias, minutos jugados, porterías a cero.
- **Pentágono de habilidades**: técnica, velocidad, pase, tiro, compañerismo (gráfico radar).
- **Premios digitales**: jugador del partido, compañero de la semana, etc.

### 4. Comunicación y logística
- **Muro de avisos**: noticias importantes (ej. entrenamiento cancelado).
- **Car pooling**: ofertas de plazas en coche con origen y contacto.
- **Galería**: fotos y vídeos de partidos (espacio privado del equipo).

## Roles

| Rol              | Permisos |
|------------------|----------|
| Administrador/Entrenador | Crear eventos, editar estadísticas, ver pagos, gestionar plantilla. |
| Padre/Tutor      | Confirmar asistencia, ver perfil de su hijo, recibir avisos.       |
| Jugador (niño)   | Ver sus estadísticas y próximos partidos.                          |

## Tecnologías

- **Frontend**: React 18 + TypeScript + Vite.
- **Estilos**: CSS modules, variables CSS (tema oscuro).
- **Backend/Datos**: Firebase (Auth, Firestore, Storage).
- **Gráficos**: Recharts (radar de habilidades).
- **Iconos**: Lucide React.

## Cómo ejecutar

### Sin Firebase (modo demostración)

1. Instalar dependencias y arrancar:
   ```bash
   npm install
   npm run dev
   ```
2. En la pantalla de login, pulsar **"Entrar en modo demostración"**.
3. Se cargarán datos de ejemplo (plantilla, calendario, estadísticas, avisos, galería).

### Con Firebase (uso real)

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com).
2. Activar **Authentication** (proveedor Email/Password).
3. Crear una base de datos **Firestore** en modo producción o pruebas.
4. Opcional: configurar **Storage** para fotos de jugadores y galería.
5. Copiar `.env.example` a `.env` y rellenar las variables con la configuración de tu proyecto.
6. Ejecutar:
   ```bash
   npm install
   npm run dev
   ```
7. Registrar el primer usuario (por ejemplo, entrenador) desde la consola de Firebase o implementando una pantalla de registro.

## Estructura de datos Firestore (referencia)

- `teams`: equipos (nombre, categoría, temporada).
- `players`: jugadores por equipo (teamId, nombre, posición, contactos, medicalInfo).
- `users`: perfiles de usuario (uid, email, displayName, role, playerId o childrenIds).
- `events`: entrenamientos y partidos (teamId, start, end, location, locationUrl).
- `payments`: pagos por jugador (playerId, type, amount, status, dueDate).
- `playerStats`, `playerSkills`, `awards`: estadísticas y premios.
- `notices`, `carPool`, `gallery`: comunicación.

## Scripts

- `npm run dev` – Servidor de desarrollo.
- `npm run build` – Build de producción.
- `npm run preview` – Vista previa del build.

## Próximos pasos sugeridos

- Pantalla de registro para nuevos usuarios y asignación de rol.
- RSVP real por evento y notificaciones (push o WhatsApp).
- Subida de fotos a Firebase Storage (jugadores y galería).
- Reglas de seguridad Firestore por rol (solo entrenador edita X, etc.).
