import { useState } from 'react';
import apiClient from '../utils/api';

const DebugPanel = () => {
  const [testResults, setTestResults] = useState([]);

  const addResult = (message, data = null) => {
    setTestResults(prev => [...prev, { message, data, timestamp: new Date().toLocaleTimeString() }]);
  };

  const testBackendConnection = async () => {
    try {
      addResult('Testing backend connection...');
      const response = await apiClient.testEndpoint();
      addResult('Backend connection successful:', response);
    } catch (error) {
      addResult('Backend connection failed:', error.message);
    }
  };

  const testHealthCheck = async () => {
    try {
      addResult('Testing health check...');
      const response = await apiClient.healthCheck();
      addResult('Health check successful:', response);
    } catch (error) {
      addResult('Health check failed:', error.message);
    }
  };

  const testToken = () => {
    const token = apiClient.getToken();
    addResult('Current token:', token);
  };

  const testLogin = async () => {
    try {
      addResult('Testing login with test credentials...');
      const response = await apiClient.login({ email: 'test@example.com', password: 'password123' });
      addResult('Login response:', response);
    } catch (error) {
      addResult('Login failed:', error.message);
    }
  };

  const clearResults = () => {
    setTestResults([]);
  };

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      width: '400px', 
      maxHeight: '500px', 
      backgroundColor: '#f0f0f0', 
      border: '1px solid #ccc', 
      padding: '10px', 
      borderRadius: '5px',
      overflow: 'auto',
      zIndex: 1000
    }}>
      <h3>Debug Panel</h3>
      <div style={{ marginBottom: '10px' }}>
        <button onClick={testBackendConnection} style={{ margin: '2px' }}>Test Backend</button>
        <button onClick={testHealthCheck} style={{ margin: '2px' }}>Health Check</button>
        <button onClick={testToken} style={{ margin: '2px' }}>Check Token</button>
        <button onClick={testLogin} style={{ margin: '2px' }}>Test Login</button>
        <button onClick={clearResults} style={{ margin: '2px' }}>Clear</button>
      </div>
      <div style={{ fontSize: '12px', maxHeight: '300px', overflow: 'auto' }}>
        {testResults.map((result, index) => (
          <div key={index} style={{ marginBottom: '5px', padding: '5px', backgroundColor: '#fff', borderRadius: '3px' }}>
            <div><strong>{result.timestamp}</strong></div>
            <div>{result.message}</div>
            {result.data && <pre style={{ fontSize: '10px', margin: '5px 0' }}>{JSON.stringify(result.data, null, 2)}</pre>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DebugPanel;
