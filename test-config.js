// Test script to verify configuration
console.log('🧪 Testing Configuration...');

// Test environment detection
console.log('Environment:', process.env.NODE_ENV);
console.log('Current Env:', typeof currentEnv !== 'undefined' ? currentEnv : 'undefined');

// Test URL configuration
console.log('API Base URL:', typeof URL_CONFIG !== 'undefined' ? URL_CONFIG.API_BASE_URL : 'undefined');
console.log('Socket URL:', typeof URL_CONFIG !== 'undefined' ? URL_CONFIG.SOCKET_URL : 'undefined');

// Test config object
console.log('Config object:', typeof config !== 'undefined' ? 'loaded' : 'undefined');

if (typeof config !== 'undefined') {
  console.log('Is Development:', config.isDevelopment());
  console.log('Is Production:', config.isProduction());
  console.log('API URL:', config.API_BASE_URL);
  console.log('Socket URL:', config.SOCKET_URL);
}

console.log('✅ Configuration test completed!'); 