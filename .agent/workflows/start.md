---
description: How to start up the CalPal app for demo/development
---

## Starting CalPal After a Reboot

### Prerequisites
- PostgreSQL 18 must be running (it auto-starts with Windows by default)

### Step 1: Verify PostgreSQL is running
Open a terminal and run:
```
Get-Service postgresql-x64-18
```
If status shows **Running**, you're good. If not, run:
```
Start-Service postgresql-x64-18
```

// turbo
### Step 2: Start the backend server
```
cd c:\Users\rishi\calpal-project\server
npm run dev
```
This starts the Express API on **http://localhost:3000**. You should see:
`🚀 CalPal server running on http://localhost:3000`

// turbo
### Step 3: Start the frontend (in a NEW terminal)
```
cd c:\Users\rishi\calpal-project\client
npx vite
```
This starts the Vite dev server on **http://localhost:5173**. You should see:
`VITE ready`

### Step 4: Open in browser
Go to **http://localhost:5173** — the CalPal login page will load.

### Demo Flow
1. **Register** a new account (or login with existing)
2. **Setup** — enter age, gender, height, weight, activity level
3. **Dashboard** — shows macro ring, calorie progress, hydration preview
4. **Food Log** — press ⌘K to search foods, log meals
5. **Hydration** — add water intake, watch the ring fill
6. **History** — calendar heatmap shows green/amber/red days
