# Vibe Commerce – MERN Shopping Cart  

**GitHub (for cloning):** https://github.com/shaz-code/vibe-commerce-cart  

---

```## Project Structure  
 vibe-commerce-cart/
├─ backend/
│   ├─ controllers/   # API logic
│   ├─ models/        # MongoDB schemas
│   ├─ routes/        # Express routes
│   └─ server.js      # Express + static image serving
├─ frontend/
│   ├─ public/
│   │   ├─ images/    # ← Real product images
│   │   └─ screenshots/ # ← Demo screenshots
│   ├─ src/
│   │   ├─ components/ # ProductCard, CartItem, ReceiptModal
│   │   ├─ pages/      # Home, Cart
│   │   └─ context/    # CartContext
│   └─ App.jsx
├─ .gitignore
└─ README.md
```


---

## How to Clone & Run (Setup)

bash
# 1. Clone the repo
git clone https://github.com/shaz-code/vibe-commerce-cart.git
cd vibe-commerce-cart

# 2. Backend (MongoDB + Express)
cd backend
npm install
npm run dev
# → http://localhost:5000

# 3. Frontend (React + Vite) – open a new terminal
cd ../frontend
npm install
npm run dev
# → http://localhost:5173
------

SCREEN SHOTS----

Product Grid – Mobile
<img width="1842" height="958" alt="image" src="https://github.com/user-attachments/assets/40bf29d6-58eb-43a6-92c4-f1177f968cd3" />

Cart with Items
<img width="1834" height="960" alt="image" src="https://github.com/user-attachments/assets/785d8a2c-6554-4d3c-a17e-d37b18dde0d1" />

Checkout Form
<img width="1812" height="403" alt="image" src="https://github.com/user-attachments/assets/801e3852-f5ba-42a3-b60c-8544b011a233" />

Receipt Modal
<img width="1801" height="884" alt="image" src="https://github.com/user-attachments/assets/58a626b6-b6b1-4b15-b413-45cdc08efa47" />


ARCHITECTUE and EXPLAINATION

<img width="673" height="419" alt="image" src="https://github.com/user-attachments/assets/c0c405e3-502c-4b62-bb14-001d711c76eb" />


```
Frontend: React + Context API + Tailwind + Vite
Backend: Node.js + Express + Mongoose
Persistence: Cart stored in MongoDB (userId: "guest")
Images: Served via express.static() from frontend/public/images/
State: Global cart via React Context
```


```Method        Endpoint                   Body
GET           /products              ---–------------
POST          /cart                 { productId, qty }
GET           /cart                 -------------------
DELETE        /cart/:id             -------------------–
POST          /cart/checkout       { name, email, cartItems }

```
**Tech Stack**
```
Layer                 --->Tools
Frontend              --->React, Vite, Tailwind CSS, React Router, Axios
Backend               --->Node.js, Express
Database              --->MongoDB
State                 --->React Context API
```








