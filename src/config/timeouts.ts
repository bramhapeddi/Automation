export interface TimeoutConfig {
  // Page and navigation timeouts
  pageLoad: number;
  navigation: number;
  domContentLoaded: number;
  networkIdle: number;

  // Element interaction timeouts
  elementWait: number;
  elementVisible: number;
  elementClickable: number;
  elementHidden: number;

  // Form and input timeouts
  inputFill: number;
  formSubmit: number;
  fileUpload: number;

  // API and network timeouts
  apiRequest: number;
  apiResponse: number;
  download: number;
  upload: number;

  // Database timeouts
  databaseConnection: number;
  databaseQuery: number;
  databaseTransaction: number;

  // Performance timeouts
  performanceMeasurement: number;
  lighthouseAudit: number;
  coreWebVitals: number;

  // Security testing timeouts
  securityScan: number;
  vulnerabilityCheck: number;

  // Custom action timeouts
  customAction: number;
  retryDelay: number;
  maxRetries: number;
}

export const defaultTimeouts: TimeoutConfig = {
  // Page and navigation timeouts
  pageLoad: 30000,
  navigation: 30000,
  domContentLoaded: 30000,
  networkIdle: 10000,

  // Element interaction timeouts
  elementWait: 10000,
  elementVisible: 10000,
  elementClickable: 10000,
  elementHidden: 10000,

  // Form and input timeouts
  inputFill: 5000,
  formSubmit: 15000,
  fileUpload: 30000,

  // API and network timeouts
  apiRequest: 15000,
  apiResponse: 30000,
  download: 60000,
  upload: 60000,

  // Database timeouts
  databaseConnection: 10000,
  databaseQuery: 10000,
  databaseTransaction: 30000,

  // Performance timeouts
  performanceMeasurement: 60000,
  lighthouseAudit: 120000,
  coreWebVitals: 30000,

  // Security testing timeouts
  securityScan: 60000,
  vulnerabilityCheck: 30000,

  // Custom action timeouts
  customAction: 10000,
  retryDelay: 1000,
  maxRetries: 3
};

export const fastTimeouts: TimeoutConfig = {
  // Page and navigation timeouts
  pageLoad: 15000,
  navigation: 15000,
  domContentLoaded: 15000,
  networkIdle: 5000,

  // Element interaction timeouts
  elementWait: 5000,
  elementVisible: 5000,
  elementClickable: 5000,
  elementHidden: 5000,

  // Form and input timeouts
  inputFill: 3000,
  formSubmit: 10000,
  fileUpload: 20000,

  // API and network timeouts
  apiRequest: 10000,
  apiResponse: 20000,
  download: 30000,
  upload: 30000,

  // Database timeouts
  databaseConnection: 5000,
  databaseQuery: 5000,
  databaseTransaction: 15000,

  // Performance timeouts
  performanceMeasurement: 30000,
  lighthouseAudit: 60000,
  coreWebVitals: 15000,

  // Security testing timeouts
  securityScan: 30000,
  vulnerabilityCheck: 15000,

  // Custom action timeouts
  customAction: 5000,
  retryDelay: 500,
  maxRetries: 2
};

export const slowTimeouts: TimeoutConfig = {
  // Page and navigation timeouts
  pageLoad: 60000,
  navigation: 60000,
  domContentLoaded: 60000,
  networkIdle: 20000,

  // Element interaction timeouts
  elementWait: 20000,
  elementVisible: 20000,
  elementClickable: 20000,
  elementHidden: 20000,

  // Form and input timeouts
  inputFill: 10000,
  formSubmit: 30000,
  fileUpload: 120000,

  // API and network timeouts
  apiRequest: 30000,
  apiResponse: 60000,
  download: 120000,
  upload: 120000,

  // Database timeouts
  databaseConnection: 20000,
  databaseQuery: 20000,
  databaseTransaction: 60000,

  // Performance timeouts
  performanceMeasurement: 120000,
  lighthouseAudit: 300000,
  coreWebVitals: 60000,

  // Security testing timeouts
  securityScan: 120000,
  vulnerabilityCheck: 60000,

  // Custom action timeouts
  customAction: 20000,
  retryDelay: 2000,
  maxRetries: 5
};

export function getTimeouts(speed: 'fast' | 'default' | 'slow' = 'default'): TimeoutConfig {
  switch (speed) {
    case 'fast':
      return fastTimeouts;
    case 'slow':
      return slowTimeouts;
    default:
      return defaultTimeouts;
  }
}

export function getTimeout(key: keyof TimeoutConfig, speed: 'fast' | 'default' | 'slow' = 'default'): number {
  const timeouts = getTimeouts(speed);
  return timeouts[key];
}

export function getEnvironmentTimeouts(): TimeoutConfig {
  const env = process.env.TEST_SPEED as 'fast' | 'default' | 'slow' || 'default';
  return getTimeouts(env);
}

// Utility functions for common timeout scenarios
export function getPageLoadTimeout(): number {
  return getEnvironmentTimeouts().pageLoad;
}

export function getElementWaitTimeout(): number {
  return getEnvironmentTimeouts().elementWait;
}

export function getApiRequestTimeout(): number {
  return getEnvironmentTimeouts().apiRequest;
}

export function getDatabaseQueryTimeout(): number {
  return getEnvironmentTimeouts().databaseQuery;
}

export function getPerformanceTimeout(): number {
  return getEnvironmentTimeouts().performanceMeasurement;
}

export function getSecurityTimeout(): number {
  return getEnvironmentTimeouts().securityScan;
}

// Timeout validation functions
export function validateTimeout(timeout: number, min: number = 1000, max: number = 300000): number {
  if (timeout < min) {
    console.warn(`Timeout ${timeout}ms is too low, using minimum ${min}ms`);
    return min;
  }
  if (timeout > max) {
    console.warn(`Timeout ${timeout}ms is too high, using maximum ${max}ms`);
    return max;
  }
  return timeout;
}

export function calculateTimeout(baseTimeout: number, multiplier: number = 1): number {
  return validateTimeout(Math.round(baseTimeout * multiplier));
}

// Timeout presets for specific scenarios
export const timeoutPresets = {
  // Quick element checks
  quick: {
    elementWait: 2000,
    elementVisible: 2000,
    elementClickable: 2000
  },

  // Form submissions
  form: {
    inputFill: 3000,
    formSubmit: 15000,
    fileUpload: 30000
  },

  // API testing
  api: {
    apiRequest: 10000,
    apiResponse: 20000
  },

  // Database operations
  database: {
    databaseConnection: 5000,
    databaseQuery: 10000,
    databaseTransaction: 30000
  },

  // Performance testing
  performance: {
    performanceMeasurement: 60000,
    lighthouseAudit: 120000,
    coreWebVitals: 30000
  },

  // Security testing
  security: {
    securityScan: 60000,
    vulnerabilityCheck: 30000
  }
};

export function getTimeoutPreset(preset: keyof typeof timeoutPresets): Partial<TimeoutConfig> {
  return timeoutPresets[preset];
}

// Timeout conversion utilities
export function millisecondsToSeconds(ms: number): number {
  return ms / 1000;
}

export function secondsToMilliseconds(seconds: number): number {
  return seconds * 1000;
}

export function formatTimeout(timeout: number): string {
  if (timeout < 1000) {
    return `${timeout}ms`;
  } else if (timeout < 60000) {
    return `${millisecondsToSeconds(timeout)}s`;
  } else {
    return `${Math.round(millisecondsToSeconds(timeout) / 60)}m`;
  }
}

