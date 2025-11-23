# Crypto Dashboard

A modern, responsive cryptocurrency dashboard built with React and Vite. This application allows users to track real-time cryptocurrency prices, view detailed market data, and analyze price trends with interactive charts.

## Features

- **Real-time Market Data**: View current prices, market cap, and 24h changes for top cryptocurrencies.
- **Interactive Charts**: Visualize price history (7 days) using Chart.js.
- **Search & Filter**: Easily find specific coins by name or symbol.
- **Sorting**: Sort coins by market cap, price, or 24h change.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Coin Details**: Deep dive into individual coin statistics, including supply, all-time highs/lows, and official links.

## Tech Stack

- **Frontend**: React (v19), Vite
- **Styling**: CSS (Vanilla)
- **Charting**: Chart.js, react-chartjs-2
- **API**: CoinGecko API (Free Tier)
- **Routing**: React Router
- **Utilities**: date-fns, react-spinners

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd crypto-dashboard
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Setup:**
    Create a `.env` file in the root directory and add the following:
    ```env
    VITE_API_URL="https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
    VITE_COIN_API_URL="https://api.coingecko.com/api/v3/coins"
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

## Usage

- **Dashboard**: The home page lists top cryptocurrencies. Use the search bar to filter coins or the dropdown to change the number of coins displayed.
- **Sorting**: Click the sort options to organize the list by your preferred metric.
- **Details**: Click on any coin card to view its detailed page, including the 7-day price chart and market stats.

## License

This project is open source and available under the [MIT License](LICENSE).
