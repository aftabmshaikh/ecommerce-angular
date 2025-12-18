# 🛍️ E-Commerce Angular Frontend

A modern, responsive e-commerce frontend built with Angular, designed to work with the e-commerce microservices backend.

## 🚀 Features

- **Modern UI/UX**: Built with Angular and Angular Material
- **Responsive Design**: Works on desktop and mobile devices
- **State Management**: NgRx for predictable state management
- **Performance Optimized**: Lazy loading, AOT compilation
- **API Integration**: Seamless integration with backend microservices
- **Authentication**: JWT-based authentication flow
- **Progressive Web App**: Offline capabilities and installable

## 📋 Prerequisites

- Node.js 16+ (LTS recommended)
- npm 8+ or Yarn
- Angular CLI (latest version)

## 🛠️ Tech Stack

- **Framework**: Angular 15+
- **UI Components**: Angular Material, Flex Layout
- **State Management**: NgRx
- **HTTP Client**: Angular HttpClient
- **Forms**: Reactive Forms
- **Routing**: Angular Router with lazy loading
- **Testing**: Jasmine, Karma, and Protractor
- **Linting**: ESLint, Prettier
- **Build**: Angular CLI

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd ecommerce-microservices/ecommerce-angular
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure environment

Create an environment file based on the example:

```bash
cp src/environments/environment.example.ts src/environments/environment.ts
```

Update the environment variables in `src/environments/environment.ts` with your backend API URLs and other configuration.

### 4. Start the development server

```bash
ng serve
```

The application will be available at [http://localhost:4200/](http://localhost:4200/)

## 🏗️ Project Structure

```
ecommerce-angular/
├── src/
│   ├── app/
│   │   ├── core/               # Core module (singleton services, auth guard, interceptors)
│   │   ├── shared/             # Shared module (components, directives, pipes)
│   │   ├── features/           # Feature modules (lazy-loaded)
│   │   │   ├── products/       # Product listing and details
│   │   │   ├── cart/           # Shopping cart
│   │   │   ├── checkout/       # Checkout process
│   │   │   ├── auth/           # Authentication
│   │   │   └── user/           # User profile and orders
│   │   ├── app.component.*     # Root component
│   │   ├── app.module.ts       # Root module
│   │   └── app-routing.module.ts # Main routing
│   ├── assets/                # Static assets
│   ├── environments/          # Environment configurations
│   └── styles/                # Global styles
├── .browserslistrc
├── angular.json
├── package.json
└── tsconfig.json
```

## 🧪 Running Tests

### Unit Tests

```bash
ng test
```

### End-to-End Tests

```bash
ng e2e
```

## 🛠️ Build for Production

```bash
# Build for production
ng build --configuration production

# The build artifacts will be stored in the `dist/` directory
```

## 📚 API Integration

The frontend communicates with the following backend services:

- **Authentication**: JWT-based authentication
- **Products API**: Fetch product catalog and details
- **Cart API**: Manage shopping cart
- **Orders API**: Create and manage orders
- **User API**: User profile and order history

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Angular Team
- Angular Material Team
- NgRx Team
- All contributors
