/**
 * Simple test script to verify connection between frontend and backend
 * Run with: node test-connection.js
 */

// Using CommonJS syntax for compatibility
const nodeFetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const BACKEND_URL = 'http://localhost:5002/api/demo';

async function testBackendConnection() {
  console.log('🧪 Testing connection to backend API...');
  try {
    const response = await nodeFetch(BACKEND_URL);
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Successfully connected to backend!');
      console.log(`Status: ${response.status}`);
      console.log(`Response data: ${JSON.stringify(data, null, 2)}`);
      return true;
    } else {
      console.log(`❌ Failed to connect to backend. Status: ${response.status}`);
      return false;
    }
  } catch (error) {
    console.error('❌ Error connecting to backend:', error.message);
    return false;
  }
}

// Run the test
testBackendConnection();