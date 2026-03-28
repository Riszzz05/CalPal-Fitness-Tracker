---
description: How to safely stop the CalPal backend, frontend, and database
---

## Stopping CalPal to Save Resources

### Step 1: Stop the Frontend & Backend Servers
In each terminal window where you have a running server:
1. Click inside the terminal window to focus it.
2. Press `Ctrl + C` on your keyboard.
3. If prompted "Terminate batch job (Y/N)?", type `Y` and press Enter.

Do this for both the **client** (frontend) and **server** (backend) terminals.

### Step 2: Stop the Database Service (Optional)
PostgreSQL runs in the background as a Windows service. To stop it and free up memory:

Open a new PowerShell terminal as Administrator (or just use your current one if you have permissions) and run:
```powershell
Stop-Service postgresql-x64-18
```

### Step 3: Verification
To verify everything is stopped:
1. Open your browser and try to go to `http://localhost:5173` -> It should fail to load.
2. Run `Get-Service postgresql-x64-18` -> Status should be **Stopped**.

---

## Restarting later
When you want to work again, just use the start workflow:
1. `Start-Service postgresql-x64-18`
2. `npm run dev` in server folder
3. `npx vite` in client folder
