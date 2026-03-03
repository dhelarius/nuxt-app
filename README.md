# Nuxt App - MS SQL Server Integration

Este proyecto es una aplicación de Nuxt.js configurada para interactuar con una base de datos Microsoft SQL Server.

## Requisitos Previos

- Node.js (versión recomendada por Nuxt)
- [pnpm](https://pnpm.io/) (utilizado como gestor de paquetes)
- Una instancia de MS SQL Server accesible

## Instalación

Instala las dependencias del proyecto:

```bash
pnpm install
```

## Configuración

Para que la conexión a la base de datos funcione, debes configurar el archivo `.env` en la raíz del proyecto con tus credenciales. El archivo ya cuenta con la estructura necesaria:

```env
DB_SERVER="localhost" # Cambia esto si tu servidor de base de datos no está en localhost
DB_PORT="" # Puerto por defecto para SQL Server (1433)
DB_USER=""
DB_PASSWORD=""
DB_NAME=""
```

> **Nota:** En `db/mssql.ts`, si `DB_PORT` se deja vacío, se utilizará el puerto por defecto `1433`. La configuración también tiene `trustServerCertificate: true`, lo cual es necesario para desarrollo local.

## Servidor de Desarrollo

Inicia el servidor de desarrollo en `http://localhost:3000`:

```bash
pnpm dev
```

## Probar el Endpoint de Base de Datos

El proyecto incluye un endpoint de prueba para verificar la conexión con SQL Server.

1. Asegúrate de que tu servidor de SQL Server esté corriendo y que las credenciales en el archivo `.env` sean correctas.
2. Inicia el servidor de desarrollo (`pnpm dev`).
3. Accede a la siguiente URL en tu navegador o mediante una herramienta como Postman:

   `http://localhost:3000/api/test-db`

### Funcionamiento del Endpoint

El archivo `@server/api/test-db.get.ts` realiza una consulta simple:
```sql
SELECT 1 AS Number, GETDATE() AS CurrentDateTime
```
Si la conexión es exitosa, recibirás un JSON con el resultado de la consulta. En caso contrario, se mostrará un error 500 con los detalles de la falla.

## Producción

Para construir la aplicación para producción:

```bash
pnpm build
```

Para previsualizar la construcción de producción localmente:

```bash
pnpm preview
```
