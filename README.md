# Finance Tracker

A simple full-stack web application to track your income and expenses.

## Features
- Add, view, and manage financial transactions
- User-friendly interface
- Responsive design

## Project Structure
```
index.js           # Main server file (Node.js/Express)
package.json       # Project metadata and dependencies
views/
  index.html       # Main frontend page
  style.css        # Styles for the frontend
```

## Getting Started

### Prerequisites
- Node.js installed

### Installation
1. Clone the repository or download the source code.
2. Install dependencies:
   ```
npm install
   ```
3. (Optional) For development, install nodemon:
   ```
npm i -D nodemon
   ```

### Running the App
Start the server:
```
npm start
```
Or, for development with auto-reload:
```
npm run dev
```

Open your browser and go to `http://localhost:3000` (or the port specified in your environment).

## Usage
- Use the web interface to add income or expense entries.
- View your transaction history and current balance.

## Customization
- Edit `views/index.html` to change the UI.
- Update `views/style.css` for custom styles.
- Extend backend logic in `index.js` as needed.

## License
This project is open source and available under the MIT License.
