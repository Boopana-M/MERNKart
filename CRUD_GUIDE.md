# Complete CRUD Guide: Frontend ↔ Backend ↔ MongoDB

## 📊 System Architecture

```
Frontend (React/Vercel)
    ↓ API Calls
Backend (Node/Express - Render)
    ↓ Mongoose
MongoDB Atlas Cluster
```

---

## ✅ Setup Checklist

### Backend (.env)

```
PORT=3000
SECRETKEY=boopanasecret
MONGODBURL=mongodb+srv://Boopana:123@cluster0.xddmzra.mongodb.net/mycart
```

✅ Already configured!

### Frontend (.env.local)

```
VITE_API_URL=https://ecom-backend-node-1.onrender.com
```

✅ Already configured!

### Backend CORS Configuration

✅ Already updated to allow your Vercel URL!

---

## 🔄 CRUD Operations Flow

### CREATE (Add Product)

```
Frontend Form → POST /products → Backend → MongoDB
   ↓
   Response: { msg: "Product added successfully" }
```

**Frontend Code:**

```javascript
import { productAPI } from "../utils/apiClient";

const result = await productAPI.addProduct({
  title: "Laptop",
  price: 999,
  img: "https://...",
});

if (result.success) {
  console.log("Product created!");
}
```

**Backend (Already implemented):**

```javascript
app.post("/products", async (req, res) => {
  const { title, price, img } = req.body;
  await Product.create({ title, price, img });
  res.status(201).json({ msg: "Product added successfully" });
});
```

---

### READ (Get Products)

```
Frontend → GET /products → Backend → MongoDB Query
   ↓
   Response: { products: [...] }
```

**Frontend Code:**

```javascript
const result = await productAPI.getAll();

if (result.success) {
  const products = result.data.products;
  // Display products
}
```

**Backend (Already implemented):**

```javascript
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json({ products });
});
```

---

### UPDATE (Edit Product)

```
Frontend Form → PUT /products/:id → Backend → MongoDB Update
   ↓
   Response: { msg: "Product updated successfully" }
```

**Frontend Code:**

```javascript
const result = await productAPI.updateProduct(productId, {
  title: "New Title",
  price: 1200,
  img: "https://...",
});

if (result.success) {
  console.log("Product updated!");
}
```

**Backend (Already implemented):**

```javascript
app.put("/products/:id", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ msg: "Product updated successfully" });
});
```

---

### DELETE (Remove Product)

```
Frontend Button → DELETE /products/:id → Backend → MongoDB Delete
   ↓
   Response: { msg: "Product deleted successfully" }
```

**Frontend Code:**

```javascript
const result = await productAPI.deleteProduct(productId);

if (result.success) {
  console.log("Product deleted!");
}
```

**Backend (Already implemented):**

```javascript
app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ msg: "Product deleted successfully" });
});
```

---

## 📝 How to Use the API Client

### Import the API functions:

```javascript
import { productAPI, userAPI } from "../utils/apiClient";
```

### Product Operations:

```javascript
// Create
await productAPI.addProduct({ title, price, img });

// Read All
await productAPI.getAll();

// Read One
await productAPI.getById(productId);

// Update
await productAPI.updateProduct(productId, { title, price, img });

// Delete
await productAPI.deleteProduct(productId);
```

### User Operations:

```javascript
// Sign up
await userAPI.signup({ username, email, password, role });

// Sign in
await userAPI.signin({ email, password });

// Get all users (Admin)
await userAPI.getAllUsers();

// Delete user (Admin)
await userAPI.deleteUser(userId);
```

---

## 🧪 Testing Locally

### Terminal 1 - Backend:

```bash
cd backend
npm start  # or npm run dev
```

Backend runs on `http://localhost:3000`

### Terminal 2 - Frontend:

```bash
cd reactpractice
npm run dev
```

Frontend runs on `http://localhost:5173`

### Test CRUD in Browser:

1. Open DevTools (F12)
2. Go to Network tab
3. Test signup/signin
4. Add a product
5. Verify it appears on Products page
6. Edit/Delete product

**Look at Network tab to see:**

- Request URL should be `http://localhost:3000/...`
- Response should show success/products

---

## ☁️ Testing on Cloud (Render + Vercel)

### 1. Backend on Render

- Push to GitHub
- Render auto-deploys
- Check Render logs for errors

### 2. Frontend on Vercel

- Push to GitHub with `.env.local` properly set
- Vercel auto-deploys
- Network requests go to `https://ecom-backend-node-1.onrender.com`

### 3. MongoDB Atlas

- Cluster is already running
- All data is stored here automatically

---

## 🐛 Troubleshooting

### Problem: "Registration failed" or CORS error

**Solution:**

1. Check backend CORS in app.js includes your Vercel URL
2. Verify MongoDB connection string in .env
3. Check Render logs: `renderctl logs <service-id>`

### Problem: Products don't load

**Solution:**

1. Check if MongoDB is connected (look for "✅ MongoDB Connected" in logs)
2. Verify API URL in frontend .env
3. Check Network tab - what's the full URL being called?

### Problem: Products save but don't appear

**Solution:**

1. Verify GET /products endpoint is returning data
2. Check MongoDB Atlas - Collections > mycart > products
3. Refresh page to fetch fresh data

### Problem: 404 error on product endpoints

**Solution:**

1. Check backend server.js - is it calling `connectDB()`?
2. Verify MongoDB URL is correct
3. Check if service is running on Render

---

## 📚 Your API Endpoints

### Products

- `POST /products` - Add product
- `GET /products` - Get all products
- `GET /products/:id` - Get single product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Auth

- `POST /signup` - Register user
- `POST /signin` - Login user

### Admin

- `GET /users` - Get all users
- `DELETE /users/:id` - Delete user

---

## 🚀 Next Steps

1. ✅ Use `productAPI` in Products.jsx
2. ✅ Use `productAPI` in SellerDashboard.jsx
3. ✅ Use `userAPI` in Signup.jsx & Signin.jsx
4. Test everything locally
5. Deploy to Render + Vercel
6. Test on live site

---

## 💾 Your Database Structure

### Products Collection

```javascript
{
  _id: ObjectId,
  title: String,
  price: Number,
  img: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Users Collection

```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String,
  password: String (hashed),
  role: String (buyer/seller/admin),
  createdAt: Date,
  updatedAt: Date
}
```
