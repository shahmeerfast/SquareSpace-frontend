/**
 * Backend Connection Test Utility
 * Use this to verify the frontend can connect to the backend API
 */

import { API_BASE_URL } from './api';

/**
 * Test backend connection
 * @returns {Promise<object>} Connection test results
 */
export async function testBackendConnection() {
    const results = {
        baseUrl: API_BASE_URL,
        timestamp: new Date().toISOString(),
        tests: [],
    };

    // Test 1: Health check
    try {
        const response = await fetch(API_BASE_URL.replace('/api', '/health'));
        const data = await response.json();
        results.tests.push({
            name: 'Health Check',
            endpoint: '/health',
            status: response.ok ? 'PASS' : 'FAIL',
            statusCode: response.status,
            data,
        });
    } catch (error) {
        results.tests.push({
            name: 'Health Check',
            endpoint: '/health',
            status: 'ERROR',
            error: error.message,
        });
    }

    // Test 2: Get magazines (public endpoint)
    try {
        const response = await fetch(`${API_BASE_URL}/flipbook/magazines`);
        const data = await response.json();
        results.tests.push({
            name: 'Get Magazines',
            endpoint: '/flipbook/magazines',
            status: response.ok ? 'PASS' : 'FAIL',
            statusCode: response.status,
            data,
        });
    } catch (error) {
        results.tests.push({
            name: 'Get Magazines',
            endpoint: '/flipbook/magazines',
            status: 'ERROR',
            error: error.message,
        });
    }

    // Test 3: CORS check
    try {
        const response = await fetch(`${API_BASE_URL}/flipbook/magazines`, {
            method: 'OPTIONS',
        });
        results.tests.push({
            name: 'CORS Check',
            endpoint: '/flipbook/magazines (OPTIONS)',
            status: response.ok ? 'PASS' : 'FAIL',
            statusCode: response.status,
            headers: {
                'access-control-allow-origin': response.headers.get('access-control-allow-origin'),
                'access-control-allow-methods': response.headers.get('access-control-allow-methods'),
            },
        });
    } catch (error) {
        results.tests.push({
            name: 'CORS Check',
            endpoint: '/flipbook/magazines (OPTIONS)',
            status: 'ERROR',
            error: error.message,
        });
    }

    // Calculate overall status
    const allPassed = results.tests.every((test) => test.status === 'PASS');
    const anyError = results.tests.some((test) => test.status === 'ERROR');

    results.overallStatus = anyError ? 'ERROR' : allPassed ? 'PASS' : 'FAIL';
    results.summary = {
        total: results.tests.length,
        passed: results.tests.filter((t) => t.status === 'PASS').length,
        failed: results.tests.filter((t) => t.status === 'FAIL').length,
        errors: results.tests.filter((t) => t.status === 'ERROR').length,
    };

    return results;
}

/**
 * Log connection test results to console
 */
export async function logConnectionTest() {
    console.log('🔍 Testing Backend Connection...');
    console.log('━'.repeat(50));

    const results = await testBackendConnection();

    console.log(`📡 Base URL: ${results.baseUrl}`);
    console.log(`⏰ Timestamp: ${results.timestamp}`);
    console.log('━'.repeat(50));

    results.tests.forEach((test, index) => {
        const icon = test.status === 'PASS' ? '✅' : test.status === 'FAIL' ? '❌' : '⚠️';
        console.log(`\n${icon} Test ${index + 1}: ${test.name}`);
        console.log(`   Endpoint: ${test.endpoint}`);
        console.log(`   Status: ${test.status} (${test.statusCode || 'N/A'})`);
        if (test.error) {
            console.log(`   Error: ${test.error}`);
        }
    });

    console.log('\n' + '━'.repeat(50));
    console.log(`📊 Summary: ${results.summary.passed}/${results.summary.total} tests passed`);
    console.log(`   Overall Status: ${results.overallStatus}`);
    console.log('━'.repeat(50));

    return results;
}

// Make it available globally for easy testing in browser console
if (typeof window !== 'undefined') {
    window.testBackendConnection = testBackendConnection;
    window.logConnectionTest = logConnectionTest;
}
