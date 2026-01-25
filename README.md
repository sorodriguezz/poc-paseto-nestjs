# POC PASETO + NestJS

Prueba de concepto de autenticación con **PASETO v4 (public)** en una API mínima hecha con NestJS. La app genera un token en `/login` y protege `/me` con un `Guard` que valida el token y expone el payload en `req.user`.

## Qué hace este código

- Firma tokens PASETO v4 usando `paseto-ts/v4`.
- Valida tokens desde el header `Authorization: Bearer <token>`.
- Expone endpoints de ejemplo:
  - `GET /login` genera un token con un payload fijo.
  - `GET /me` devuelve el usuario decodificado del token.

## Estructura relevante

- `src/app.service.ts`: firma y verifica tokens PASETO.
- `src/paseto.guard.ts`: valida el Bearer token y adjunta `req.user`.
- `src/app.controller.ts`: endpoints `/login` y `/me`.
- `src/scripts/gen-paseto-keys.ts`: genera llaves PASETO v4.

## Variables de entorno

Crea un archivo `.env` con:

```
PASETO_V4_SECRET=...
PASETO_V4_PUBLIC=...
PASETO_ISS=...
PASETO_AUD=...
PASETO_ACCESS_TTL=10m
```

Notas:
- `PASETO_V4_SECRET` y `PASETO_V4_PUBLIC` son obligatorias para firmar/verificar.
- `PASETO_ISS` y `PASETO_AUD` son requeridas por el servicio aunque hoy no se usan en la firma/verificación.
- `PASETO_ACCESS_TTL` tiene valor por defecto `10m` y actualmente no se aplica en la firma.

## Generar llaves PASETO

```
npm run gen:keys
```

El script imprime las variables listas para pegar en tu `.env`.

## Cómo correr

```
npm install
npm run start:dev
```

## Probar la API

```
# Obtener token
curl http://localhost:3000/login

# Usar token para acceder a /me
curl -H "Authorization: Bearer <TOKEN>" http://localhost:3000/me
```

## Limitaciones

Este repositorio es una POC; no incluye persistencia de usuarios, refresh tokens, rotación de llaves ni validaciones adicionales de `iss`/`aud`.
