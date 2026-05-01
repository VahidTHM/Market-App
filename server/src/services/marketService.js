const axios = require("axios");

let cachedPrices = null;
let cachedAt = null;

const CACHE_DURATION_MS = 60 * 1000;

async function getCryptoPrices() {
  const now = Date.now();

  if (cachedPrices && cachedAt && now - cachedAt < CACHE_DURATION_MS) {
    return cachedPrices;
  }

  try {
    const url = "https://api.coingecko.com/api/v3/simple/price";

    const response = await axios.get(url, {
      params: {
        ids: "bitcoin,ethereum,solana,ripple,cardano",
        vs_currencies: "usd",
        include_24hr_change: "true",
        include_last_updated_at: "true",
      },
      timeout: 10000,
    });

    const coins = response.data;

    const prices = [
      {
        symbol: "BTC",
        name: "Bitcoin",
        price: coins.bitcoin.usd,
        currency: "USD",
        changePercent: Number(coins.bitcoin.usd_24h_change?.toFixed(2)),
        category: "crypto",
      },
      {
        symbol: "ETH",
        name: "Ethereum",
        price: coins.ethereum.usd,
        currency: "USD",
        changePercent: Number(coins.ethereum.usd_24h_change?.toFixed(2)),
        category: "crypto",
      },
      {
        symbol: "SOL",
        name: "Solana",
        price: coins.solana.usd,
        currency: "USD",
        changePercent: Number(coins.solana.usd_24h_change?.toFixed(2)),
        category: "crypto",
      },
      {
        symbol: "XRP",
        name: "XRP",
        price: coins.ripple.usd,
        currency: "USD",
        changePercent: Number(coins.ripple.usd_24h_change?.toFixed(2)),
        category: "crypto",
      },
      {
        symbol: "ADA",
        name: "Cardano",
        price: coins.cardano.usd,
        currency: "USD",
        changePercent: Number(coins.cardano.usd_24h_change?.toFixed(2)),
        category: "crypto",
      },
    ];

    cachedPrices = prices;
    cachedAt = now;

    return prices;
  } catch (error) {
    console.error("CoinGecko request failed:", error.message);

    if (cachedPrices) {
      return cachedPrices;
    }

    throw error;
  }
}

async function getMarketPrices() {
  const cryptoPrices = await getCryptoPrices();

  const mockCommodities = [
    {
      symbol: "XAU",
      name: "Gold",
      price: 2320.45,
      currency: "USD",
      changePercent: 0.42,
      category: "metals",
    },
    {
      symbol: "XAG",
      name: "Silver",
      price: 27.55,
      currency: "USD",
      changePercent: -0.18,
      category: "metals",
    },
    {
      symbol: "BRENT",
      name: "Brent Oil",
      price: 86.3,
      currency: "USD",
      changePercent: -0.31,
      category: "energy",
    },
  ];

  return [...cryptoPrices, ...mockCommodities];
}

module.exports = {
  getMarketPrices,
};