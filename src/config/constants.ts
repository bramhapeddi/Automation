// ==================== Test Framework Constants ====================

export const TEST_CONSTANTS = {
  // Test execution
  DEFAULT_TIMEOUT: 30000,
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
  
  // Browser configurations
  BROWSER_NAMES: {
    CHROMIUM: 'chromium',
    FIREFOX: 'firefox',
    WEBKIT: 'webkit'
  },
  
  // Viewport sizes
  VIEWPORT_SIZES: {
    DESKTOP: { width: 1920, height: 1080 },
    TABLET: { width: 768, height: 1024 },
    MOBILE: { width: 375, height: 667 }
  },
  
  // Test data
  TEST_USERS: {
    ADMIN: { username: 'admin', password: 'admin123' },
    USER: { username: 'user', password: 'user123' },
    GUEST: { username: 'guest', password: 'guest123' }
  },
  
  // File paths
  PATHS: {
    SCREENSHOTS: 'reports/screenshots',
    VIDEOS: 'reports/videos',
    TRACES: 'reports/traces',
    ALLURE_RESULTS: 'reports/allure-results',
    ALLURE_REPORT: 'reports/allure-report',
    HTML_REPORT: 'reports/html'
  }
};

// ==================== API Constants ====================

export const API_CONSTANTS = {
  // HTTP Methods
  METHODS: {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    PATCH: 'PATCH',
    DELETE: 'DELETE'
  },
  
  // Status Codes
  STATUS_CODES: {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500
  },
  
  // Content Types
  CONTENT_TYPES: {
    JSON: 'application/json',
    XML: 'application/xml',
    FORM: 'application/x-www-form-urlencoded',
    MULTIPART: 'multipart/form-data'
  },
  
  // Headers
  HEADERS: {
    AUTHORIZATION: 'Authorization',
    CONTENT_TYPE: 'Content-Type',
    ACCEPT: 'Accept',
    USER_AGENT: 'User-Agent'
  }
};

// ==================== Database Constants ====================

export const DATABASE_CONSTANTS = {
  // Connection timeouts
  CONNECTION_TIMEOUT: 10000,
  QUERY_TIMEOUT: 10000,
  TRANSACTION_TIMEOUT: 30000,
  
  // Table names
  TABLES: {
    USERS: 'users',
    PRODUCTS: 'products',
    ORDERS: 'orders',
    CUSTOMERS: 'customers'
  },
  
  // Column names
  COLUMNS: {
    ID: 'id',
    USERNAME: 'username',
    EMAIL: 'email',
    PASSWORD: 'password',
    CREATED_AT: 'created_at',
    UPDATED_AT: 'updated_at'
  },
  
  // Data types
  DATA_TYPES: {
    INTEGER: 'INTEGER',
    VARCHAR: 'VARCHAR',
    TEXT: 'TEXT',
    BOOLEAN: 'BOOLEAN',
    TIMESTAMP: 'TIMESTAMP',
    DECIMAL: 'DECIMAL'
  }
};

// ==================== Performance Constants ====================

export const PERFORMANCE_CONSTANTS = {
  // Core Web Vitals thresholds
  CORE_WEB_VITALS: {
    LCP_THRESHOLD: 2500, // Largest Contentful Paint
    FID_THRESHOLD: 100,  // First Input Delay
    CLS_THRESHOLD: 0.1   // Cumulative Layout Shift
  },
  
  // Performance budgets
  PERFORMANCE_BUDGETS: {
    PAGE_LOAD_TIME: 3000,
    FIRST_CONTENTFUL_PAINT: 1800,
    TIME_TO_INTERACTIVE: 5000,
    TOTAL_BLOCKING_TIME: 300
  },
  
  // Lighthouse scores
  LIGHTHOUSE_SCORES: {
    PERFORMANCE: 90,
    ACCESSIBILITY: 90,
    BEST_PRACTICES: 90,
    SEO: 90
  }
};

// ==================== Security Constants ====================

export const SECURITY_CONSTANTS = {
  // SQL Injection patterns
  SQL_INJECTION_PATTERNS: [
    "'; DROP TABLE users; --",
    "' OR '1'='1",
    "' UNION SELECT * FROM users --",
    "'; INSERT INTO users VALUES (1, 'hacked'); --"
  ],
  
  // XSS patterns
  XSS_PATTERNS: [
    "<script>alert('XSS')</script>",
    "<img src=x onerror=alert('XSS')>",
    "javascript:alert('XSS')",
    "<svg onload=alert('XSS')>"
  ],
  
  // Authentication bypass patterns
  AUTH_BYPASS_PATTERNS: [
    "admin'--",
    "admin' OR '1'='1'--",
    "admin' UNION SELECT 1,2,3--"
  ]
};

// ==================== UI Constants ====================

export const UI_CONSTANTS = {
  // Element states
  ELEMENT_STATES: {
    VISIBLE: 'visible',
    HIDDEN: 'hidden',
    ATTACHED: 'attached',
    DETACHED: 'detached'
  },
  
  // Mouse buttons
  MOUSE_BUTTONS: {
    LEFT: 'left',
    RIGHT: 'right',
    MIDDLE: 'middle'
  },
  
  // Keyboard keys
  KEYBOARD_KEYS: {
    ENTER: 'Enter',
    TAB: 'Tab',
    ESCAPE: 'Escape',
    BACKSPACE: 'Backspace',
    DELETE: 'Delete',
    ARROW_UP: 'ArrowUp',
    ARROW_DOWN: 'ArrowDown',
    ARROW_LEFT: 'ArrowLeft',
    ARROW_RIGHT: 'ArrowRight'
  },
  
  // Form validation
  VALIDATION: {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE_REGEX: /^\+?[\d\s\-\(\)]+$/,
    PASSWORD_MIN_LENGTH: 8,
    USERNAME_MIN_LENGTH: 3
  }
};

// ==================== Test Data Constants ====================

export const TEST_DATA_CONSTANTS = {
  // Test user data
  USERS: {
    VALID_USER: {
      username: 'testuser',
      email: 'test@example.com',
      password: 'TestPass123!',
      firstName: 'Test',
      lastName: 'User'
    },
    INVALID_USER: {
      username: '',
      email: 'invalid-email',
      password: '123'
    }
  },
  
  // Product data
  PRODUCTS: {
    VALID_PRODUCT: {
      name: 'Test Product',
      price: 99.99,
      description: 'A test product for automation',
      category: 'Electronics'
    }
  },
  
  // Order data
  ORDERS: {
    VALID_ORDER: {
      customerId: 1,
      items: [
        { productId: 1, quantity: 2, price: 99.99 }
      ],
      total: 199.98
    }
  }
};

// ==================== Report Constants ====================

export const REPORT_CONSTANTS = {
  // Report formats
  FORMATS: {
    HTML: 'html',
    JSON: 'json',
    XML: 'xml',
    CSV: 'csv'
  },
  
  // Report types
  TYPES: {
    ALLURE: 'allure',
    HTML: 'html',
    JUNIT: 'junit',
    JSON: 'json'
  },
  
  // Report categories
  CATEGORIES: {
    FUNCTIONAL: 'functional',
    PERFORMANCE: 'performance',
    SECURITY: 'security',
    ACCESSIBILITY: 'accessibility'
  }
};

// ==================== Environment Constants ====================

export const ENVIRONMENT_CONSTANTS = {
  // Environment names
  ENVIRONMENTS: {
    LOCAL: 'local',
    DEV: 'dev',
    QA: 'qa',
    STAGING: 'staging',
    PROD: 'prod'
  },
  
  // Browser environments
  BROWSER_ENVIRONMENTS: {
    HEADLESS: 'headless',
    HEADED: 'headed',
    DOCKER: 'docker',
    CLOUD: 'cloud'
  }
};

// ==================== Error Constants ====================

export const ERROR_CONSTANTS = {
  // Error types
  TYPES: {
    ELEMENT_NOT_FOUND: 'ElementNotFound',
    TIMEOUT: 'Timeout',
    NETWORK_ERROR: 'NetworkError',
    VALIDATION_ERROR: 'ValidationError',
    ASSERTION_ERROR: 'AssertionError'
  },
  
  // Error messages
  MESSAGES: {
    ELEMENT_NOT_FOUND: 'Element not found on page',
    TIMEOUT: 'Operation timed out',
    NETWORK_ERROR: 'Network request failed',
    VALIDATION_ERROR: 'Validation failed',
    ASSERTION_ERROR: 'Assertion failed'
  }
};

// ==================== Utility Functions ====================

export function getConstant(category: string, key: string): any {
  const constants = {
    TEST: TEST_CONSTANTS,
    API: API_CONSTANTS,
    DATABASE: DATABASE_CONSTANTS,
    PERFORMANCE: PERFORMANCE_CONSTANTS,
    SECURITY: SECURITY_CONSTANTS,
    UI: UI_CONSTANTS,
    TEST_DATA: TEST_DATA_CONSTANTS,
    REPORT: REPORT_CONSTANTS,
    ENVIRONMENT: ENVIRONMENT_CONSTANTS,
    ERROR: ERROR_CONSTANTS
  };
  
  const categoryConstants = constants[category as keyof typeof constants];
  return categoryConstants ? (categoryConstants as any)[key] : undefined;
}

export function getAllConstants(): Record<string, any> {
  return {
    TEST_CONSTANTS,
    API_CONSTANTS,
    DATABASE_CONSTANTS,
    PERFORMANCE_CONSTANTS,
    SECURITY_CONSTANTS,
    UI_CONSTANTS,
    TEST_DATA_CONSTANTS,
    REPORT_CONSTANTS,
    ENVIRONMENT_CONSTANTS,
    ERROR_CONSTANTS
  };
}

