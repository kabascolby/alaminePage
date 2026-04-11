export default {
  log: (message, metadata = {}) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${message}`, metadata);
  },
  error: (err, context = {}) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}]`, err, context);
  },
};