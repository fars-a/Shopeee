# Online Shopping Website

A fully functional responsive web application for an online shopping site using Bootstrap 5, Material Design, and LocalStorage.

## Features

### Authentication
- **Registration**: Users can sign up with name, email, and password. Validates password match and duplicate emails.
- **Login**: Users can log in. Admin access is available via `admin@gmail.com` / `admin123`.
- **Auth Guard**: Protected pages redirect to login if not authenticated.

### Product Management (Admin)
- **Add Product**: Admin can add new products with name, description, price, and image URL.
- **Edit Product**: Admin can edit existing products.
- **Delete Product**: Admin can delete products.
- **View Products**: All users can view the product list.

### Shopping Cart
- **Add to Cart**: Users can add items to their cart.
- **Update Quantity**: Users can change the quantity of items in the cart.
- **Remove Item**: Users can remove items from the cart.
- **Checkout**: Simulates a checkout process.

## Technologies Used
- **HTML5**: Semantic structure.
- **CSS3**: Custom styles + Bootstrap 5 + Material Design principles.
- **JavaScript (ES6)**: Logic for Auth, CRUD, and DOM manipulation.
- **LocalStorage**: Used as a client-side database.

## Setup & Usage
1. Open `index.html` in your web browser.
2. Register a new account or login as Admin (`admin@gmail.com` / `admin123`).
3. As Admin, go to "Add Product" to populate the store.
4. As a User, go to "Shop" to browse and add items to the cart.
5. Go to "Cart" to view and manage your items.

## File Structure
- `index.html`: Home page.
- `login.html`: Login page.
- `register.html`: Registration page.
- `shop.html`: Product listing page.
- `cart.html`: Shopping cart page.
- `add-product.html`: Admin page for adding/editing products.
- `css/style.css`: Custom styles.
- `js/main.js`: Shared logic (Navbar, Snackbar).
- `js/auth.js`: Authentication logic.
- `js/products.js`: Product management logic.
- `js/cart.js`: Cart logic.
