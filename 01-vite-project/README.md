# React with Vite

This project serves as a foundational setup for building modern web applications using [Vite.js](https://vitejs.dev/) with React. Vite is a next-generation frontend tooling that offers an extremely fast development experience, focusing on performance and developer efficiency.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
  - [Development Server](#development-server)
  - [Building for Production](#building-for-production)
  - [Previewing Production Build](#previewing-production-build)
- [Project Structure](#project-structure)
- [Example: Counter App](#example-counter-app)
- [Contributing](#contributing)
- [License](#license)

## Features

-   **Blazing Fast Development Server**: Leverages native ES modules for instant server start and Hot Module Replacement (HMR).
-   **Optimized Production Builds**: Utilizes Rollup for highly optimized and minified production bundles.
-   **React Support**: Seamless integration with React via `@vitejs/plugin-react`.
-   **TypeScript Support**: Out-of-the-box support for TypeScript (if configured).
-   **CSS Pre-processor Support**: Easy integration with Sass, Less, and Stylus (via official Vite plugins).
-   **Asset Handling**: Efficient handling of static assets like images, fonts, and SVGs.
-   **Counter Application Example**: A simple counter application demonstrating the `useState` hook.

## Technologies Used

-   Vite.js
-   React
-   JavaScript (ES Modules)
-   HTML
-   CSS (with PostCSS support)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Make sure you have Node.js (v14.18+, v16+) and npm (or Yarn/pnpm) installed on your system.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/01-vite-project.git # Replace with your actual repo URL
    cd 01-vite-project
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or yarn install
    # or pnpm install
    ```

## Usage

### Development Server

To start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
# or yarn dev
# or pnpm dev
```

This will typically open the application in your browser at `http://localhost:5173`.

### Building for Production

To build the application for production, which compiles and bundles all assets into the `dist/` directory:

```bash
npm run build
# or yarn build
# or pnpm build
```

### Previewing Production Build

After building, you can serve the `dist/` directory locally to test the production build:

```bash
npm run preview
# or yarn preview
# or pnpm preview
```

## Project Structure

A typical Vite React project structure looks like this:

```text
01-vite-project/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   └── Counter.jsx # Example component
│   ├── App.jsx
│   ├── main.jsx (or main.tsx)
│   └── index.css
├── index.html
├── package.json
├── vite.config.js (or vite.config.ts)
└── README.md
```

## Example: Counter App

This project includes a simple counter application to demonstrate the fundamental usage of React's `useState` hook. The app features three buttons: **increase**, **decrease**, and **reset**, allowing users to manipulate a numerical state. This example highlights how `useState` provides a robust mechanism for managing component-specific state, addressing challenges faced in earlier approaches to UI development.

## Contributing

Contributions are welcome! If you have suggestions for improvements or new features, please feel free to open an issue or submit a pull request.

## License

This project is open-source and available under the MIT License.