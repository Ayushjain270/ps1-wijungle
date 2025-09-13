/**
 * Simple test script for API endpoints
 * Run with: node src/test/api.test.js
 */

const fetch = require('node-fetch');

const API_BASE_URL = 'http://localhost:5000/api';

// Test data
const testDemoRequest = {
  firstName: 'Test',
  lastName: 'User',
  email: 'test@example.com',
  company: 'Test Company',
  employees: '1-10',
  phone: '1234567890',
  interests: {
    endpoint: true,
    network: false,
    cloud: true,
    compliance: false
  }
};

// Test functions
async function testCreateDemoRequest() {
  console.log('\n🧪 Testing POST /api/demo');
  try {
    const response = await fetch(`${API_BASE_URL}/demo`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testDemoRequest),
    });
    
    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log('Response:', data);
    
    if (response.ok) {
      console.log('✅ Create demo request test passed');
      return data.data._id; // Return the ID for further tests
    } else {
      console.log('❌ Create demo request test failed');
      return null;
    }
  } catch (error) {
    console.error('❌ Error testing create demo request:', error);
    return null;
  }
}

async function testGetAllDemoRequests() {
  console.log('\n🧪 Testing GET /api/demo');
  try {
    const response = await fetch(`${API_BASE_URL}/demo`);
    
    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log(`Found ${data.count} demo requests`);
    
    if (response.ok) {
      console.log('✅ Get all demo requests test passed');
    } else {
      console.log('❌ Get all demo requests test failed');
    }
  } catch (error) {
    console.error('❌ Error testing get all demo requests:', error);
  }
}

async function testGetDemoRequestById(id) {
  if (!id) {
    console.log('\n⚠️ Skipping GET /api/demo/:id test (no ID available)');
    return;
  }
  
  console.log(`\n🧪 Testing GET /api/demo/${id}`);
  try {
    const response = await fetch(`${API_BASE_URL}/demo/${id}`);
    
    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log('Response:', data);
    
    if (response.ok) {
      console.log('✅ Get demo request by ID test passed');
    } else {
      console.log('❌ Get demo request by ID test failed');
    }
  } catch (error) {
    console.error('❌ Error testing get demo request by ID:', error);
  }
}

async function testUpdateDemoRequestStatus(id) {
  if (!id) {
    console.log('\n⚠️ Skipping PATCH /api/demo/:id test (no ID available)');
    return;
  }
  
  console.log(`\n🧪 Testing PATCH /api/demo/${id}`);
  try {
    const response = await fetch(`${API_BASE_URL}/demo/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status: 'contacted' }),
    });
    
    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log('Response:', data);
    
    if (response.ok) {
      console.log('✅ Update demo request status test passed');
    } else {
      console.log('❌ Update demo request status test failed');
    }
  } catch (error) {
    console.error('❌ Error testing update demo request status:', error);
  }
}

async function testDeleteDemoRequest(id) {
  if (!id) {
    console.log('\n⚠️ Skipping DELETE /api/demo/:id test (no ID available)');
    return;
  }
  
  console.log(`\n🧪 Testing DELETE /api/demo/${id}`);
  try {
    const response = await fetch(`${API_BASE_URL}/demo/${id}`, {
      method: 'DELETE',
    });
    
    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log('Response:', data);
    
    if (response.ok) {
      console.log('✅ Delete demo request test passed');
    } else {
      console.log('❌ Delete demo request test failed');
    }
  } catch (error) {
    console.error('❌ Error testing delete demo request:', error);
  }
}

// Run all tests
async function runTests() {
  console.log('🚀 Starting API tests...');
  
  // Create a demo request and get its ID
  const demoId = await testCreateDemoRequest();
  
  // Run other tests
  await testGetAllDemoRequests();
  await testGetDemoRequestById(demoId);
  await testUpdateDemoRequestStatus(demoId);
  await testDeleteDemoRequest(demoId);
  
  console.log('\n🏁 API tests completed');
}

// Run the tests
runTests();