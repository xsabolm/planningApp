# Running Planning Frontend

This is a React frontend application for a running planning project, intended to be hosted on Firebase Hosting.

## Project Structure

```
running-planning-frontend
├── public
│   └── index.html
├── src
│   ├── App.tsx
│   ├── index.tsx
│   ├── components
│   │   └── ExampleComponent.tsx
│   ├── pages
│   │   └── Home.tsx
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
├── firebase.json
└── README.md
```

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd running-planning-frontend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

4. **Build for production:**
   ```
   npm run build
   ```

5. **Deploy to Firebase Hosting:**
   Make sure you have the Firebase CLI installed and configured. Then run:
   ```
   firebase deploy
   ```

## Features

- Main application component with routing setup.
- Home page with various UI elements.
- Example component demonstrating props and state management.
- TypeScript for type safety throughout the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.