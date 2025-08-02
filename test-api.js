const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test functions
async function testHealth() {
  try {
    const response = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check:', response.data);
  } catch (error) {
    console.error('❌ Health check failed:', error.message);
  }
}

async function testFetchAndStore() {
  try {
    const response = await axios.post(`${BASE_URL}/api/fetch-and-store`, {
      apiUrl: 'https://jsonplaceholder.typicode.com/posts/1',
      title: 'Sample Post',
      description: 'Fetched from JSONPlaceholder API'
    });
    console.log('✅ Fetch and store:', response.data);
    return response.data.id; // This will now be a MongoDB ObjectId
  } catch (error) {
    console.error('❌ Fetch and store failed:', error.message);
    return null;
  }
}

async function testGetAllData() {
  try {
    const response = await axios.get(`${BASE_URL}/api/data`);
    console.log('✅ Get all data:', response.data);
  } catch (error) {
    console.error('❌ Get all data failed:', error.message);
  }
}

async function testGetDataById(id) {
  try {
    const response = await axios.get(`${BASE_URL}/api/data/${id}`);
    console.log('✅ Get data by ID:', response.data);
  } catch (error) {
    console.error('❌ Get data by ID failed:', error.message);
  }
}

async function testUpdateData(id) {
  try {
    const response = await axios.put(`${BASE_URL}/api/data/${id}`, {
      title: 'Updated Title',
      description: 'Updated description',
      data: { key: 'updated_value', timestamp: new Date().toISOString() }
    });
    console.log('✅ Update data:', response.data);
  } catch (error) {
    console.error('❌ Update data failed:', error.message);
  }
}

async function testDeleteData(id) {
  try {
    const response = await axios.delete(`${BASE_URL}/api/data/${id}`);
    console.log('✅ Delete data:', response.data);
  } catch (error) {
    console.error('❌ Delete data failed:', error.message);
  }
}

// Run all tests
async function runTests() {
  console.log('🚀 Starting API tests...\n');
  
  await testHealth();
  console.log('');
  
  const id = await testFetchAndStore();
  console.log('');
  
  if (id) {
    await testGetAllData();
    console.log('');
    
    await testGetDataById(id);
    console.log('');
    
    await testUpdateData(id);
    console.log('');
    
    await testDeleteData(id);
    console.log('');
  }
  
  console.log('🏁 Tests completed!');
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = {
  testHealth,
  testFetchAndStore,
  testGetAllData,
  testGetDataById,
  testUpdateData,
  testDeleteData
}; 