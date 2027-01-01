<p align="center">
  <img src="assets/images/splash-icon.png" height="200" alt="Smiling paper bag with groceries" />
</p>

<h1 align="center">Food delivery app</h1>

Mobile app for ordering food. I built it with React Native and Expo. The backend is in a [separate repository](https://github.com/Nancyiok/food-delivery-app).

## Screenshots

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/home.png" width="250" alt="Home screen with a banner, categories and products" /><br /><b>Home</b></td>
    <td align="center" width="33%"><img src="docs/screenshots/search.png" width="250" alt="Search results for pizza" /><br /><b>Search</b></td>
    <td align="center" width="33%"><img src="docs/screenshots/product.png" width="250" alt="Product page of a pepperoni pizza" /><br /><b>Product</b></td>
  </tr>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/favorites.png" width="250" alt="List of favorite products" /><br /><b>Favorites</b></td>
    <td align="center" width="33%"><img src="docs/screenshots/cart.png" width="250" alt="Cart with three products and a total" /><br /><b>Cart</b></td>
    <td align="center" width="33%"><img src="docs/screenshots/thanks.png" width="250" alt="Thank you screen after an order" /><br /><b>Order placed</b></td>
  </tr>
</table>

You can sign up, browse products by category, search, save favorites, fill the cart and pay for the order with Stripe.

## Tech stack

<table>
  <tr>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=ts" width="48" height="48" alt="TypeScript" /><br /><sub><b>TypeScript</b></sub></td>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React Native" /><br /><sub><b>React Native</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/expo/4630EB" width="48" height="48" alt="Expo" /><br /><sub><b>Expo</b></sub></td>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=tailwind" width="48" height="48" alt="NativeWind" /><br /><sub><b>NativeWind</b></sub></td>
    <td align="center" width="90"><img src="https://skillicons.dev/icons?i=redux" width="48" height="48" alt="Redux Toolkit" /><br /><sub><b>Redux Toolkit</b></sub></td>
  </tr>
  <tr>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/reactquery/FF4154" width="48" height="48" alt="TanStack Query" /><br /><sub><b>TanStack Query</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/reacthookform/EC5990" width="48" height="48" alt="React Hook Form" /><br /><sub><b>React Hook Form</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/zod/3E67B1" width="48" height="48" alt="Zod" /><br /><sub><b>Zod</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/axios/5A29E4" width="48" height="48" alt="Axios" /><br /><sub><b>Axios</b></sub></td>
    <td align="center" width="90"><img src="https://cdn.simpleicons.org/stripe/635BFF" width="48" height="48" alt="Stripe" /><br /><sub><b>Stripe</b></sub></td>
  </tr>
</table>

## How to run it

You need Node.js and the [backend](https://github.com/Nancyiok/food-delivery-app) running on your computer.

Install the packages:

```bash
npm install
```

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_SERVER_URL=http://192.168.0.10:4200
STRIPE_KEY=publishable key from your Stripe dashboard
```

Use the local IP address of your computer instead of `192.168.0.10`. `localhost` will not work on a phone.

Start the app:

```bash
npx expo start
```

Scan the QR code with [Expo Go](https://expo.dev/go) or press `a` to open the Android emulator.
