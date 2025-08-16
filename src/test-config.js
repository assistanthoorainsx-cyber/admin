// 🔧 Test Configuration
// API configuration test

import apiConfig from './apiConfig.js';

console.log('🔧 Current API Configuration:');
console.log('Base URL:', apiConfig.baseUrl);
console.log('Socket URL:', apiConfig.socketUrl);
console.log('Media URL:', apiConfig.mediaUrl);

console.log('\n📋 Test API Endpoints:');
console.log('Dashboard Users:', apiConfig.getDashboardUsers(1, 10));
console.log('Dashboard Stats:', apiConfig.getDashboardStats());
console.log('Channel Invite Link:', apiConfig.getChannelInviteLink());
console.log('Send Broadcast:', apiConfig.sendBroadcast());

// Test API health
console.log('\n🏥 Testing API Health...');
apiConfig.checkApiHealth()
  .then(isHealthy => {
    console.log('API Health Check:', isHealthy ? '✅ Healthy' : '❌ Unhealthy');
  })
  .catch(error => {
    console.error('API Health Check Error:', error);
  });

export default apiConfig; 