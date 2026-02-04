# 🌤️ React Weather App

![Weather App Banner](https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1000&auto=format&fit=crop)

A modern, responsive, and beautiful weather application built with **React** and **Vite**. This app provides real-time weather updates, a 5-day forecast, and a dynamic user interface that changes based on the weather conditions.

## ✨ Features

- **Real-Time Weather Data**: Get up-to-the-minute weather information for any city worldwide using the OpenWeatherMap API.
- **5-Day Forecast**: Plan your week with a detailed 5-day weather trend.
- **Smart Backgrounds**: The app's background adapts intelligently based on **Weather Description AND Temperature**.
    - *Snow*: Shows if snowing OR if temperature is ≤ 0°C.
    - *Rain*: Rainy, drizzly, or stormy weather.
    - *Haze*: Misty, foggy, or dusty conditions.
    - *Clear/Clouds*: Default beautiful sky backgrounds.
- **Glassmorphism UI**: A sleek, modern user interface with glassmorphism effects, smooth animations, and a blurred overlay for readability.
- **Interactive Graphs**: Visual temperature trends using `recharts`.
- **Detailed Statistics**: View humidity, wind speed & direction, pressure, visibility, and sunrise/sunset times.
- **Secure API Key**: Uses `.env` variables to keep your API key safe.

## 🛠️ Technologies Used

- **Frontend Framework**: [React](https://reactjs.org/) (Vite)
- **Styling**: CSS3 (Variables, Flexbox, Grid, Glassmorphism, Animations)
- **Icons**: [Material UI Icons](https://mui.com/material-ui/material-icons/)
- **Charts**: [Recharts](https://recharts.org/)
- **API**: [OpenWeatherMap API](https://openweathermap.org/api)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

Make sure you have **Node.js** installed.

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/weather-app.git
    cd weather-app
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    - Create a file named `.env` in the root directory.
    - Add your OpenWeatherMap API key:
      ```env
      VITE_API_KEY=your_api_key_here
      ```

4.  **Start the development server**
    ```bash
    npm run dev
    ```

5.  Open your browser and navigate to `http://localhost:5173`.

## 📸 Screenshots

*(Add screenshots of your application here)*

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License.
