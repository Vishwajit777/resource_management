# LabourLink App

LabourLink App is a React application designed for managing resources effectively. This project uses TypeScript for type safety and a simple Basic Auth (client-side) flow for authentication during development.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (version 14 or higher)
- npm (version 5.6 or higher)

### Installation

1. Clone the repo
   ```bash
   git clone https://github.com/yourusername/labourlink-app.git
   ```
2. Navigate to the project directory
   ```bash
   cd labourlink-app
   ```
3. Install the dependencies
   ```bash
   npm install
   ```

### Usage

To start the application, run the following command:

```bash
npm start
```

This will start the development server and open the application in your default web browser.

### Build

To create a production build of the application, use:

```bash
npm run build
```

This will generate a `build` folder containing the optimized application.

### Notes

- Authentication: The project currently implements a simple Basic Auth approach for development purposes. Credentials are stored in localStorage as a Base64 token and sent in an Authorization header. This is NOT secure for production — implement a server-side auth/token flow before deploying.
- Styling: Tailwind CSS utilities are available via the Tailwind CDN included in `public/index.html`. This avoids build-time PostCSS configuration and is intended for quick prototyping.

### Running Tests

To run the tests, use:

```bash
npm test
```

### Contributing

Contributions are welcome! Please feel free to submit a pull request.

### License

This project is licensed under the MIT License. See the LICENSE file for details.