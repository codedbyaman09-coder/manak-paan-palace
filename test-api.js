const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';

async function testAPI() {
  console.log('🧪 Testing API endpoints...\n');

  try {
    // Test 1: Get products
    console.log('1️⃣ Testing GET /api/products');
    const productsResponse = await axios.get(`${BASE_URL}/products`);
    console.log(`✅ Products API: ${productsResponse.status} - Found ${productsResponse.data.data.products.length} products`);

    // Test 2: Get categories
    console.log('\n2️⃣ Testing GET /api/categories');
    const categoriesResponse = await axios.get(`${BASE_URL}/categories`);
    console.log(`✅ Categories API: ${categoriesResponse.status} - Found ${categoriesResponse.data.data.length} categories`);

    // Test 3: Test user registration
    console.log('\n3️⃣ Testing POST /api/auth/register');
    try {
      const registerResponse = await axios.post(`${BASE_URL}/auth/register`, {
        name: 'Test User',
        email: 'test@example.com',
        phone: '9876543212',
        password: 'test123'
      });
      console.log(`✅ Registration API: ${registerResponse.status} - User registered successfully`);
    } catch (error) {
      if (error.response?.status === 409) {
        console.log(`✅ Registration API: 409 - User already exists (expected)`);
      } else {
        throw error;
      }
    }

    // Test 4: Test user login
    console.log('\n4️⃣ Testing POST /api/auth/login');
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'admin@manakpaanpalace.com',
      password: 'admin123'
    });
    console.log(`✅ Login API: ${loginResponse.status} - Admin login successful`);
    const authToken = loginResponse.data.token;

    // Test 5: Test protected route
    console.log('\n5️⃣ Testing GET /api/auth/verify (protected)');
    const verifyResponse = await axios.get(`${BASE_URL}/auth/verify`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    console.log(`✅ Verify API: ${verifyResponse.status} - Token verified for ${verifyResponse.data.user.role}`);

    // Test 6: Test admin analytics
    console.log('\n6️⃣ Testing GET /api/admin/analytics (admin only)');
    const analyticsResponse = await axios.get(`${BASE_URL}/admin/analytics`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    console.log(`✅ Analytics API: ${analyticsResponse.status} - Analytics data retrieved`);

    console.log('\n🎉 All API tests passed successfully!');
    console.log('\n📊 API Test Summary:');
    console.log('   ✅ Products endpoint working');
    console.log('   ✅ Categories endpoint working');
    console.log('   ✅ User registration working');
    console.log('   ✅ User authentication working');
    console.log('   ✅ Protected routes working');
    console.log('   ✅ Admin endpoints working');

  } catch (error) {
    console.error('❌ API test failed:', error.response?.data || error.message);
    process.exit(1);
  }
}

testAPI();