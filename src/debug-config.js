// Debug configuration
import environmentConfig from './environment.js';

console.log('🔍 Debug Configuration:');
console.log('Environment:', environmentConfig.ENVIRONMENT);
console.log('API Base URL:', environmentConfig.API_BASE_URL);
console.log('Socket URL:', environmentConfig.SOCKET_URL);
console.log('Media URL:', environmentConfig.MEDIA_BASE_URL);
console.log('Frontend URL:', environmentConfig.FRONTEND_URL);

// Test URL generation
const testUrls = {
  dashboardStats: `${environmentConfig.API_BASE_URL}/dashboard-stats`,
  dashboardUsers: `${environmentConfig.API_BASE_URL}/dashboard-users`,
  trackingStats: `${environmentConfig.API_BASE_URL}/tracking-stats`,
  channelInviteLink: `${environmentConfig.API_BASE_URL}/get_channel_invite_link`
};

console.log('🔗 Test URLs:');
Object.entries(testUrls).forEach(([key, url]) => {
  console.log(`${key}: ${url}`);
});

export default environmentConfig; 