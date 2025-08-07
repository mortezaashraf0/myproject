
// This service will manage the interval and dispatch custom events
// similar to how your Angular service dispatches CustomEvent

const instruments = ['IRO1MSMI0001', 'IRO1FOLD0001', 'IRO1KMND0001', 'IRO1KTEK0001', 'IRO1MOBN0001', 'IRO1PTEH0001', 'IRO1TEST0001'];
let intervalId = null;

// Function to generate a random price
const getRandomPrice = () => {
  return Math.floor(Math.random() * (3e3 - 1e3 + 1)) + 1e3;
};

// Function to select a random instrument
const getRandomInstrument = () => {
  const randomIndex = Math.floor(Math.random() * instruments.length);
  return instruments[randomIndex];
};

// Function to start the price updates
export const startPriceUpdates = () => {
  if (intervalId) {
    // If already running, do nothing or reset it if preferred
    return;
  }

  intervalId = setInterval(() => {
    const instrument = getRandomInstrument();
    const price = getRandomPrice();

    // Dispatch a custom event
    // In a Vue context, you might also use a Vue event bus or provide/inject pattern
    // for better integration, but CustomEvent is a standard browser API.
    const event = new CustomEvent('mw-change', {
      detail: { instrument: instrument, price: price }
    });
    window.dispatchEvent(event);
    // console.log(`Dispatched: ${instrument} - ${price}`); // For debugging
  }, 5000); // 5 seconds
};

// Function to stop the price updates (important for cleanup)
export const stopPriceUpdates = () => {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
};

// It's good practice to also offer the instruments array if needed elsewhere
export const getInstruments = () => instruments;