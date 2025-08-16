// 🔧 Quick Configuration Switcher
// সহজে environment পরিবর্তন করার জন্য

import config from './config.js';

// ========================================
// 🚀 QUICK SWITCH FUNCTIONS
// ========================================

// Switch to local development
export const switchToLocal = () => {
  console.log('🔄 Switching to LOCAL development...');
  localStorage.setItem('NODE_ENV', 'local');
  window.location.reload();
};

// Switch to production
export const switchToProduction = () => {
  console.log('🔄 Switching to PRODUCTION...');
  localStorage.setItem('NODE_ENV', 'production');
  window.location.reload();
};

// Switch to development
export const switchToDevelopment = () => {
  console.log('🔄 Switching to DEVELOPMENT...');
  localStorage.setItem('NODE_ENV', 'development');
  window.location.reload();
};

// Switch to Render
export const switchToRender = () => {
  console.log('🔄 Switching to RENDER...');
  localStorage.setItem('NODE_ENV', 'render');
  window.location.reload();
};

// Get current environment
export const getCurrentEnv = () => {
  return localStorage.getItem('NODE_ENV') || 'production';
};

// Display current configuration
export const showCurrentConfig = () => {
  const env = getCurrentEnv();
  const currentConfig = config[env] || config.production;
  
  console.log('🔧 Current Configuration:');
  console.log('Environment:', env);
  console.log('API URL:', currentConfig.API_BASE_URL);
  console.log('Socket URL:', currentConfig.SOCKET_URL);
  
  return {
    environment: env,
    config: currentConfig
  };
};

// Test current API
export const testCurrentAPI = async () => {
  const env = getCurrentEnv();
  const currentConfig = config[env] || config.production;
  
  try {
    const response = await fetch(`${currentConfig.API_BASE_URL}/get_channel_invite_link`);
    const data = await response.json();
    console.log('✅ API Test Successful:', data);
    return { success: true, data };
  } catch (error) {
    console.error('❌ API Test Failed:', error);
    return { success: false, error: error.message };
  }
};

// ========================================
// 🎯 USAGE EXAMPLES
// ========================================

// Add these buttons to your React component:
/*
<button onClick={switchToLocal}>Local Development</button>
<button onClick={switchToProduction}>Production</button>
<button onClick={switchToDevelopment}>Development</button>
<button onClick={() => showCurrentConfig()}>Show Config</button>
<button onClick={() => testCurrentAPI()}>Test API</button>
*/

export default {
  switchToLocal,
  switchToProduction,
  switchToDevelopment,
  getCurrentEnv,
  showCurrentConfig,
  testCurrentAPI
}; 