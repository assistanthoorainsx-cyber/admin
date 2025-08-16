// 🌐 Environment-based Configuration System
// Development, Staging, ও Production এর জন্য আলাদা URL

import config from './config.js';

// ========================================
// 🔧 ENVIRONMENT DETECTION
// ========================================
const getCurrentEnv = () => {
  // Check if we're on Railway (production)
  if (window.location.hostname.includes('railway.app')) {
    return 'railway';
  }
  
  // Check if we're on Render (production)
  if (window.location.hostname.includes('onrender.com')) {
    return 'production';
  }
  
  // Check localStorage first (for dynamic switching)
  const localEnv = localStorage.getItem('NODE_ENV');
  if (localEnv) {
    return localEnv;
  }

  // Fallback to process.env or default
  return process.env.NODE_ENV || 'development';
};

const currentEnv = getCurrentEnv();

// Get the correct config for current environment
const getConfigForEnv = (env) => {
  return config[env] || config.development; // Default to development
};

// Create the environment configuration object with helper functions
const environmentConfig = {
  ...getConfigForEnv(currentEnv), // Use the correct config for current environment
  ENVIRONMENT: currentEnv,

  // Helper functions
  isDevelopment: () => currentEnv === 'development',
  isProduction: () => currentEnv === 'production',
  isStaging: () => currentEnv === 'staging',
  isRailway: () => currentEnv === 'railway',
  
  // Dynamic environment switching
  setEnvironment: (env) => {
    localStorage.setItem('NODE_ENV', env);
    window.location.reload(); // Reload to apply new config
  },
  
  // Auto-configure for Railway
  autoConfigureRailway: () => {
    if (currentEnv === 'railway') {
      console.log('🚂 Auto-configuring for Railway deployment...');
      
      // Import and use Railway configuration
      import('./config.js').then(configModule => {
        if (configModule.setRailway) {
          const railwayConfig = configModule.setRailway();
          console.log('✅ Railway configuration applied:', railwayConfig);
          
          // Update the current config
          Object.assign(environmentConfig, railwayConfig);
        }
      }).catch(error => {
        console.warn('⚠️ Could not auto-configure Railway:', error);
      });
    }
  }
};

// Auto-configure if on Railway
if (currentEnv === 'railway') {
  environmentConfig.autoConfigureRailway();
}

export default environmentConfig; 