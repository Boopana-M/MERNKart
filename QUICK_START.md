# Quick Start Guide - Testing Locally

## 🚀 Setup (First Time Only)

### 1. Backend Setup

```bash
cd backend
npm install  # Install dependencies if not done
```

### 2. Frontend Setup

```bash
cd reactpractice
npm install  # Install dependencies if not done
```

### 3. Verify .env files

**backend/.env:**

```
PORT=3000
SECRETKEY=boopanasecret
MONGODBURL=mongodb+srv://Boopana:123@cluster0.xddmzra.mongodb.net/mycart
```

**reactpractice/.env.local:**

```
VITE_API_URL=http://localhost:3000
```

---

## ⚡ Running Locally

### Terminal 1 - Start Backend

```bash
cd backend
npm start
```

**Expected Output:**

```
[dotenv@17.2.3] injecting env (3) from .env
🚀 Server running on port 3000
✅ MongoDB Connected
```

### Terminal 2 - Start Frontend

```bash
cd reactpractice
npm run dev
```

**Expected Output:**

```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

---

## ✅ Testing CRUD Operations

### 1. Test Signup

- Go to http://localhost:5173/
- Click "Sign Up"
- Fill form: username, email, password, role
- Click Submit
- **Expected:** Should see "Registration successful"

### 2. Test Signin

- Click "Sign In"
- Use credentials from signup
- Click Submit
- **Expected:** Should redirect to buyer/seller dashboard

### 3. Test ADD Product (CREATE)

- Go to Seller Dashboard (if logged in as seller)
- Click "Add Product"
- Fill: title, price, image URL
- Submit
- **Expected:** Alert "Product added successfully!", redirect to products page

### 4. Test READ Products

- Go to Products page
- **Expected:** All products display with their details

### 5. Test UPDATE Product

- In Seller Dashboard, click "Edit" on a product
- **Expected:** Form pre-fills with current data, can modify and save

### 6. Test DELETE Product

- In Seller Dashboard, click "Delete" on a product
- **Expected:** Product disappears from list

---

## 🔍 DevTools - Network Tab Testing

1. Open DevTools (F12)
2. Go to "Network" tab
3. Perform CRUD operation (e.g., add product)
4. Look for request in Network tab

**What to check:**

✅ **Request:**

- URL: `http://localhost:3000/products` (for POST)
- Method: `POST`
- Headers: `Content-Type: application/json`
- Body: `{ title, price, img }`

✅ **Response:**

- Status: `201` (for POST) or `200` (for GET)
- Body: `{ msg: "..." }` or `{ products: [...] }`

---

## 🐛 If Something Doesn't Work

### Check 1: Is Backend Running?

```bash
# In a new terminal, test backend:
curl http://localhost:3000/products
```

**Should return:** `{"products":[...]}`

### Check 2: Is MongoDB Connected?

- Look at Backend terminal output
- Should see: `✅ MongoDB Connected`
- If not, check:
  - MONGODBURL in .env is correct
  - Your IP is whitelisted in MongoDB Atlas
  - Cluster is active

### Check 3: Is Frontend Using Correct API URL?

- In browser DevTools Console, paste:

```javascript
console.log(import.meta.env.VITE_API_URL);
```

- Should show: `http://localhost:3000` (local) or your Render URL (production)

### Check 4: CORS Issues?

- Error in DevTools: "CORS error" or "Access-Control-Allow-Origin"
- Solution: Backend CORS is already configured ✅

---

## 📊 Example Test Sequence

```
1. Start Backend ✓
   └─ See: "✅ MongoDB Connected"

2. Start Frontend ✓
   └─ See: "Local: http://localhost:5173/"

3. Sign Up
   └─ User created in MongoDB

4. Sign In
   └─ Get JWT token

5. Add Product
   └─ Product created in MongoDB
   └─ See in Products page

6. Edit Product
   └─ Product updated in MongoDB

7. Delete Product
   └─ Product removed from MongoDB
```

---

## 💡 Pro Tips

- **Keep DevTools Network tab open** while testing - see all API calls
- **Check Backend terminal** for any error messages
- **Frontend auto-refreshes** when you save files
- **Backend needs restart** if you change app.js
- **Clear browser cache** (Ctrl+Shift+Delete) if seeing old data

---

## 📝 Sample Data for Testing

### User (Signup)

```
Username: john_seller
Email: john@example.com
Password: 123456
Role: seller
```

### Product (Add)

```
Title: Wireless Headphones
Price: 59.99
Image: https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80
```

---

## ✨ When Everything Works

You should be able to:

- ✅ Create accounts
- ✅ Sign in
- ✅ Add products
- ✅ View products
- ✅ Edit products
- ✅ Delete products
- ✅ All data persists in MongoDB
- ✅ No errors in console

🎉 **You have a working MERN app!**
