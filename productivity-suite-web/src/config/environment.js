// Environment configuration
const config = {
  development: {
    API_URL: process.env.REACT_APP_API_URL || 'http://localhost:3000/dev',
    STAGE: process.env.REACT_APP_STAGE || 'dev',
    DEBUG: true,
    LOG_LEVEL: 'debug'
  },
  production: {
    API_URL: process.env.REACT_APP_API_URL || 'https://api.productivitysuite.com',
    STAGE: process.env.REACT_APP_STAGE || 'prod',
    DEBUG: false,
    LOG_LEVEL: 'error'
  },
  test: {
    API_URL: 'http://localhost:3000/dev',
    STAGE: 'test',
    DEBUG: true,
    LOG_LEVEL: 'debug'
  }
};

// Get current environment
const environment = process.env.NODE_ENV || 'development';

// Export current config
export const env = config[environment];

// Export all configs for testing
export const configs = config;

// Helper functions
export const isDevelopment = () => environment === 'development';
export const isProduction = () => environment === 'production';
export const isTest = () => environment === 'test';

// API configuration
export const apiConfig = {
  baseURL: env.API_URL,
  timeout: 10000,
  retries: 3,
  retryDelay: 1000
};

// Feature flags
export const features = {
  analytics: isProduction(),
  errorReporting: isProduction(),
  performanceMonitoring: isProduction(),
  debugMode: isDevelopment()
};

export default env;
