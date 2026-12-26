# FarmBazaar - Capstone Agri Platform

A full-stack web application where farmers can sell their crops directly to buyers without middlemen. Built with Spring Boot and React.

## Live Demo
- Frontend: (mee Vercel link ikkada paste cheyandi)
- Backend API: https://capstone-agri-platform-2300030762.onrender.com/api/crops

## Features
- View crops with search and district filter
- Add / sell a crop with photo, price and UPI ID
- Crop details page
- Add to cart and place orders
- UPI payment with QR code (PhonePe / GPay) and Cash on Delivery
- Order confirmation through WhatsApp
- Star rating and feedback for farmers
- English / Telugu language toggle
- Admin page to manage crops and orders

## Tech Stack
- Backend: Spring Boot, Java, Spring Data JPA
- Frontend: React (Vite)
- Database: MySQL
- Deployment: Render (backend), Vercel (frontend)

## API Endpoints
- GET /api/crops - Get all crops
- POST /api/crops - Add a crop
- DELETE /api/crops/{id} - Delete a crop
- GET /api/orders - Get all orders
- POST /api/orders - Place an order
- GET /api/cart/{deviceId} - Get cart items
- POST /api/cart - Add to cart
- POST /api/feedback - Submit rating

## Screenshots

## Author
Yerradla Srilaxmi - 2300030762<img width="1600" height="740" alt="home page" src="https://github.com/user-attachments/assets/c3a9b81e-e848-4ac7-ab9e-81da0e886dfb" />
<img width="1600" height="741" alt="sell crop page" src="https://github.com/user-attachments/assets/009f2c19-6b79-469e-a0e3-50cee859e7fc" />
