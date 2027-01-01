<p align="center">
  <img src="assets/images/splash-icon.png" height="200" alt="Smiling paper bag with groceries" />
</p>

<h1 align="center">Food delivery app</h1>

Mobile app for ordering food. I built it with React Native and Expo. The backend is in a [separate repository](https://github.com/Nancyiok/food-delivery-app).

You can sign up, browse products by category, search, save favorites, fill the cart and pay for the order with Stripe.

## Screenshots

### Start and login

![Splash screen, login and sign up](docs/screenshots/login.png)

![Signing in, server error and form errors](docs/screenshots/login-states.png)

### Catalog

![Home, all products and category](docs/screenshots/catalog.png)

![Loading states of home, products and category](docs/screenshots/loading.png)

### Product

![Product page, product added to cart and loading state](docs/screenshots/product.png)

### Search

![Empty search, results and nothing found](docs/screenshots/search.png)

### Cart

![Cart, empty cart and placed order](docs/screenshots/cart.png)

### Favorites and profile

![Favorites, empty favorites and profile](docs/screenshots/profile.png)

## Tech stack

<table>
  <tr>
    <td align="center" width="220"><img src="https://skillicons.dev/icons?i=ts" width="48" height="48" alt="TypeScript" /><br /><sub><b>TypeScript</b></sub></td>
    <td align="center" width="220"><img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React Native" /><br /><sub><b>React Native</b></sub></td>
    <td align="center" width="220"><img src="https://cdn.simpleicons.org/expo/4630EB" width="48" height="48" alt="Expo" /><br /><sub><b>Expo</b></sub></td>
    <td align="center" width="220"><img src="https://skillicons.dev/icons?i=tailwind" width="48" height="48" alt="NativeWind" /><br /><sub><b>NativeWind</b></sub></td>
    <td align="center" width="220"><img src="https://skillicons.dev/icons?i=redux" width="48" height="48" alt="Redux Toolkit" /><br /><sub><b>Redux Toolkit</b></sub></td>
  </tr>
  <tr>
    <td align="center" width="220"><img src="https://cdn.simpleicons.org/reactquery/FF4154" width="48" height="48" alt="TanStack Query" /><br /><sub><b>TanStack Query</b></sub></td>
    <td align="center" width="220"><img src="https://cdn.simpleicons.org/reacthookform/EC5990" width="48" height="48" alt="React Hook Form" /><br /><sub><b>React Hook Form</b></sub></td>
    <td align="center" width="220"><img src="https://cdn.simpleicons.org/zod/3E67B1" width="48" height="48" alt="Zod" /><br /><sub><b>Zod</b></sub></td>
    <td align="center" width="220"><img src="https://cdn.simpleicons.org/axios/5A29E4" width="48" height="48" alt="Axios" /><br /><sub><b>Axios</b></sub></td>
    <td align="center" width="220"><img src="https://cdn.simpleicons.org/stripe/635BFF" width="48" height="48" alt="Stripe" /><br /><sub><b>Stripe</b></sub></td>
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
