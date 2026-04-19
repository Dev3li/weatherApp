# 🌤️ Weather App

A visually appealing and responsive Weather Application built with React. It provides real-time weather updates, including current temperature, conditions, and daily highs/lows. The application features a clean user interface and seamless internationalization, supporting both English and Arabic with dynamic RTL/LTR layout transitions.

## ✨ Features

- **Real-time Weather Data**: Fetches accurate and up-to-date weather information using the Visual Crossing Weather API.
- **Internationalization (i18n)**: Built-in support for English and Arabic languages.
- **Dynamic RTL/LTR Support**: Automatically adjusts the layout direction based on the selected language for native Arabic support.
- **Modern UI**: Built with Material UI (MUI) and styled using Tailwind CSS for a premium and clean design.
- **Responsive Design**: Flawless experience across mobile, tablet, and desktop screens.

## 🛠️ Tech Stack

- **React 19** - UI Library
- **Vite** - Frontend Tooling
- **Tailwind CSS v4** - Utility-first CSS framework
- **Material UI (MUI)** - Component Library & Icons
- **i18next / react-i18next** - Internationalization
- **Axios** - Promise-based HTTP client

## 🚀 Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/weatherapp.git
   cd weatherapp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up the Environment Variables:**
   - Note: The API key is currently hardcoded for demonstration, but it's recommended to move it to a `.env` file in a production environment.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 💻 Usage

- Open the local server URL provided by Vite (usually `http://localhost:5173`) in your browser.
- View the current weather conditions, including max and min temperatures.
- Click the language toggle button at the bottom right to switch between **English (LTR)** and **Arabic (RTL)**.

## 📂 Project Structure

```text
weatherapp/
├── public/
├── src/
│   ├── i18n.js         # Internationalization configuration (English & Arabic)
│   ├── App.jsx         # Main application component & weather logic
│   ├── main.jsx        # React application entry point
│   └── index.css       # Global styles and Tailwind imports
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 📸 Screenshots

*(Replace these placeholders with actual screenshots of your project)*

| English Layout (LTR) | Arabic Layout (RTL) |
| :---: | :---: |
| ![English UI](https://via.placeholder.com/400x250?text=English+Layout) | ![Arabic UI](https://via.placeholder.com/400x250?text=Arabic+Layout) |

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the issues page if you want to contribute.

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📝 License

This project is licensed under the MIT License.
