import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, TrendingUp } from 'lucide-react';

const CurrencyConverter = () => {
  const [selectedCurrency, setSelectedCurrency] = useState('SGD');
  const [exchangeRates, setExchangeRates] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const API_KEY = '586df024ae53c8980cfa6f43'; // This should be environment variable
  const BASE_CURRENCY = 'SGD';
  
  const CURRENCY_SYMBOLS = {
    SGD: 'S$',
    USD: '$',
    INR: '₹'
  };

  const FLAG_URLS = {
    SGD: 'https://flagcdn.com/w20/sg.png',
    USD: 'https://flagcdn.com/w20/us.png',
    INR: 'https://flagcdn.com/w20/in.png'
  };

  // Get cached rates from localStorage
  const getCachedRates = () => {
    const cached = localStorage.getItem('exchangeRates');
    if (!cached) return null;
    
    const parsed = JSON.parse(cached);
    const ageMinutes = (Date.now() - parsed.timestamp) / 60000;
    
    return ageMinutes < 30 ? parsed.rates : null;
  };

  // Save rates to localStorage
  const setCachedRates = (rates) => {
    localStorage.setItem('exchangeRates', JSON.stringify({
      rates,
      timestamp: Date.now()
    }));
  };

  // Convert currency function
  const convertCurrency = async (toCurrency) => {
    try {
      setIsLoading(true);
      
      // Load from cache if available
      let currentRates = exchangeRates;
      if (!currentRates) {
        currentRates = getCachedRates();
      }

      // Fetch if cache expired
      if (!currentRates || !currentRates.conversion_rates) {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${BASE_CURRENCY}`);
        if (!response.ok) throw new Error('Failed to fetch exchange rates');
        currentRates = await response.json();
        setCachedRates(currentRates);
      }

      setExchangeRates(currentRates);
      
      // Update prices on page
      const rate = toCurrency === BASE_CURRENCY ? 1 : currentRates.conversion_rates[toCurrency];
      if (!rate) {
        console.error(`No rate for ${toCurrency}`);
        return;
      }

      document.querySelectorAll('.price').forEach(el => {
        const basePrice = parseFloat(el.dataset.price);
        if (!isNaN(basePrice)) {
          const amountSpan = el.querySelector('.amount');
          const labelSpan = el.querySelector('.per-person');
          
          let converted;
          let labelText;

          if (toCurrency === 'INR') {
            converted = Math.round((basePrice * rate) / 100) * 100;
            labelText = 'Per Adult*';
          } else if (toCurrency === 'USD') {
            converted = Math.round(basePrice * rate);
            labelText = 'Per Person*';
          } else {
            converted = basePrice;
            labelText = 'Per Adult*';
          }

          const symbol = CURRENCY_SYMBOLS[toCurrency] || toCurrency;

          if (amountSpan) amountSpan.textContent = `${symbol} ${converted.toLocaleString()}`;
          if (labelSpan) labelSpan.textContent = labelText;
        }
      });
    } catch (err) {
      console.error('Conversion error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Initialize on component mount
  useEffect(() => {
    const savedCurrency = localStorage.getItem('selectedCurrency');
    if (savedCurrency && CURRENCY_SYMBOLS[savedCurrency]) {
      setSelectedCurrency(savedCurrency);
      convertCurrency(savedCurrency);
    }
  }, []);

  const currencies = [
    { code: 'SGD', name: 'Singapore Dollar', flag: FLAG_URLS.SGD },
    { code: 'USD', name: 'US Dollar', flag: FLAG_URLS.USD },
    { code: 'INR', name: 'Indian Rupee', flag: FLAG_URLS.INR }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="fixed top-20 right-4 z-40 bg-white rounded-lg shadow-xl p-4 border border-gray-200"
    >
      <div className="flex items-center gap-3">
        <Globe className="w-5 h-5 text-blue-600" />
        <select
          value={selectedCurrency}
          onChange={(e) => {
            const currency = e.target.value;
            setSelectedCurrency(currency);
            localStorage.setItem('selectedCurrency', currency);
            convertCurrency(currency);
          }}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 font-medium"
        >
          {currencies.map((currency) => (
            <option key={currency.code} value={currency.code}>
              {currency.name}
            </option>
          ))}
        </select>
        
        {isLoading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-5 h-5 text-blue-600"
          >
            <TrendingUp className="w-4 h-4" />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default CurrencyConverter;
