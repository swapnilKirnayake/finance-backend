# Finance Backend API

## Setup
npm install
node src/server.js

## Features
- JWT Authentication
- Role-Based Access Control (ADMIN, ANALYST, VIEWER)
- Financial Records CRUD
- Filtering (type, category)
- Dashboard Summary

## APIs

### Auth
POST /auth/register  
POST /auth/login  

### Records
POST /records  
GET /records  
GET /records/:id  
PATCH /records/:id  
DELETE /records/:id  

### Dashboard
GET /dashboard