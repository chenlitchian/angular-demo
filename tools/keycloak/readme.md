# 🔐 Keycloak Identity Provider (Local Setup)

This directory contains the Dockerized configuration for **Keycloak**, used as the primary Identity and Access Management (IAM) provider for the Angular application. It includes a dedicated **PostgreSQL** instance for robust data persistence.

## 🚀 Quick Start

1. **Start the containers:**

   ```bash
   docker compose up -d
   ```

2. **Access the Admin Console:**
   - **URL**: [http://localhost:8080/admin](http://localhost:8080/admin)
   - **Username**: `admin`
   - **Password**: `admin`

---

## ⚙️ Initial Configuration Sequence

Following these steps in order will ensure the Angular application can authenticate correctly.

### 1️⃣ Create a Realm

A Realm is a space where you manage your users, applications, and roles.

- Click the **Master** realm dropdown and select **Create Realm**.
- **Realm Name**: `demo-realm`

### 2️⃣ Create the Angular Client

A Client represents the application that will be requesting authentication.

- **Client ID**: `angular-app`
- **Client Type**: `OpenID Connect` (Standard)
- **Root URL**: `http://localhost:4200`
- **Settings**:
  - ✅ **Standard Flow** (Authorization Code + PKCE)
  - ❌ **Direct Access Grants** (Recommended: OFF for SPAs)

### 3️⃣ Configure Redirect URIs & CORS

Crucial for security and successful login flow.

- **Valid Redirect URIs**: `http://localhost:4200/*`
- **Web Origins**: `http://localhost:4200` (Required for CORS)

### 4️⃣ Create a Test User

- **Username**: `demo`
- **Credentials**:
  - **Password**: `demo`
  - **Temporary**: `OFF` (Prevents mandated change on first login)

### 5️⃣ (Optional) Roles & Permissions

Manage access levels for your application features:

- **Create REALM Roles**: `admin`, `trader`, `viewer`.
  These roles are defined at the realm level and can be assigned to users or clients.
  For this demo, we'll assign them directly to users.
- Assign these to your users via the **Role Mapping** tab in the user details view.
  **Note**: For the sandbox validation, only the `admin` role is strictly necessary for the `demo` user.
**Walkthrough Done!**

---
You have successfully configured Keycloak for local development. The Angular application can now be configured to use this Keycloak instance for authentication.

> [!IMPORTANT]
> **Database Persistence**: The PostgreSQL data is stored in the `pg_data` docker volume. To reset the entire environment (wiping the database), run:
>
> ```bash
> docker compose down -v
> ```

---
