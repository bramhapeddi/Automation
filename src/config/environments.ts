export interface EnvironmentConfig {
  name: string;
  baseUrl: string;
  apiBaseUrl: string;
  database: {
    host: string;
    port: number;
    database: string;
    username: string;
    password: string;
  };
  credentials: {
    admin: {
      username: string;
      password: string;
    };
    user: {
      username: string;
      password: string;
    };
    guest: {
      username: string;
      password: string;
    };
  };
  timeouts: {
    pageLoad: number;
    elementWait: number;
    apiRequest: number;
    databaseQuery: number;
  };
  features: {
    enableScreenshots: boolean;
    enableVideos: boolean;
    enableTraces: boolean;
    enablePerformance: boolean;
    enableSecurity: boolean;
  };
}

export const environments: Record<string, EnvironmentConfig> = {
  local: {
    name: 'local',
    baseUrl: 'http://localhost:3000',
    apiBaseUrl: 'http://localhost:3000/api',
    database: {
      host: 'localhost',
      port: 5432,
      database: 'testdb',
      username: 'postgres',
      password: 'password'
    },
    credentials: {
      admin: {
        username: 'admin',
        password: 'admin123'
      },
      user: {
        username: 'user',
        password: 'user123'
      },
      guest: {
        username: 'guest',
        password: 'guest123'
      }
    },
    timeouts: {
      pageLoad: 30000,
      elementWait: 10000,
      apiRequest: 15000,
      databaseQuery: 10000
    },
    features: {
      enableScreenshots: true,
      enableVideos: true,
      enableTraces: true,
      enablePerformance: true,
      enableSecurity: true
    }
  },

  dev: {
    name: 'dev',
    baseUrl: 'https://dev.example.com',
    apiBaseUrl: 'https://dev.example.com/api',
    database: {
      host: 'dev-db.example.com',
      port: 5432,
      database: 'devdb',
      username: 'devuser',
      password: process.env.DB_PASSWORD || 'devpass'
    },
    credentials: {
      admin: {
        username: 'devadmin',
        password: process.env.ADMIN_PASSWORD || 'devadmin123'
      },
      user: {
        username: 'devuser',
        password: process.env.USER_PASSWORD || 'devuser123'
      },
      guest: {
        username: 'guest',
        password: 'guest123'
      }
    },
    timeouts: {
      pageLoad: 30000,
      elementWait: 10000,
      apiRequest: 15000,
      databaseQuery: 10000
    },
    features: {
      enableScreenshots: true,
      enableVideos: false,
      enableTraces: true,
      enablePerformance: true,
      enableSecurity: true
    }
  },

  qa: {
    name: 'qa',
    baseUrl: 'https://qa.example.com',
    apiBaseUrl: 'https://qa.example.com/api',
    database: {
      host: 'qa-db.example.com',
      port: 5432,
      database: 'qadb',
      username: 'qauser',
      password: process.env.QA_DB_PASSWORD || 'qapass'
    },
    credentials: {
      admin: {
        username: 'qaadmin',
        password: process.env.QA_ADMIN_PASSWORD || 'qaadmin123'
      },
      user: {
        username: 'qauser',
        password: process.env.QA_USER_PASSWORD || 'qauser123'
      },
      guest: {
        username: 'guest',
        password: 'guest123'
      }
    },
    timeouts: {
      pageLoad: 30000,
      elementWait: 10000,
      apiRequest: 15000,
      databaseQuery: 10000
    },
    features: {
      enableScreenshots: true,
      enableVideos: true,
      enableTraces: true,
      enablePerformance: true,
      enableSecurity: true
    }
  },

  staging: {
    name: 'staging',
    baseUrl: 'https://staging.example.com',
    apiBaseUrl: 'https://staging.example.com/api',
    database: {
      host: 'staging-db.example.com',
      port: 5432,
      database: 'stagingdb',
      username: 'staginguser',
      password: process.env.STAGING_DB_PASSWORD || 'stagingpass'
    },
    credentials: {
      admin: {
        username: 'stagingadmin',
        password: process.env.STAGING_ADMIN_PASSWORD || 'stagingadmin123'
      },
      user: {
        username: 'staginguser',
        password: process.env.STAGING_USER_PASSWORD || 'staginguser123'
      },
      guest: {
        username: 'guest',
        password: 'guest123'
      }
    },
    timeouts: {
      pageLoad: 30000,
      elementWait: 10000,
      apiRequest: 15000,
      databaseQuery: 10000
    },
    features: {
      enableScreenshots: true,
      enableVideos: true,
      enableTraces: true,
      enablePerformance: true,
      enableSecurity: true
    }
  },

  prod: {
    name: 'prod',
    baseUrl: 'https://example.com',
    apiBaseUrl: 'https://example.com/api',
    database: {
      host: 'prod-db.example.com',
      port: 5432,
      database: 'proddb',
      username: 'produser',
      password: process.env.PROD_DB_PASSWORD || 'prodpass'
    },
    credentials: {
      admin: {
        username: 'prodadmin',
        password: process.env.PROD_ADMIN_PASSWORD || 'prodadmin123'
      },
      user: {
        username: 'produser',
        password: process.env.PROD_USER_PASSWORD || 'produser123'
      },
      guest: {
        username: 'guest',
        password: 'guest123'
      }
    },
    timeouts: {
      pageLoad: 30000,
      elementWait: 10000,
      apiRequest: 15000,
      databaseQuery: 10000
    },
    features: {
      enableScreenshots: false,
      enableVideos: false,
      enableTraces: false,
      enablePerformance: true,
      enableSecurity: true
    }
  }
};

export function getEnvironment(envName?: string): EnvironmentConfig {
  const environment = envName || process.env.NODE_ENV || 'local';
  const config = environments[environment];
  
  if (!config) {
    throw new Error(`Environment '${environment}' not found`);
  }
  
  return config;
}

export function getCurrentEnvironment(): EnvironmentConfig {
  return getEnvironment();
}

export function isProduction(): boolean {
  return getCurrentEnvironment().name === 'prod';
}

export function isStaging(): boolean {
  return getCurrentEnvironment().name === 'staging';
}

export function isQA(): boolean {
  return getCurrentEnvironment().name === 'qa';
}

export function isDev(): boolean {
  return getCurrentEnvironment().name === 'dev';
}

export function isLocal(): boolean {
  return getCurrentEnvironment().name === 'local';
}

export function getBaseUrl(): string {
  return getCurrentEnvironment().baseUrl;
}

export function getApiBaseUrl(): string {
  return getCurrentEnvironment().apiBaseUrl;
}

export function getDatabaseConfig() {
  return getCurrentEnvironment().database;
}

export function getCredentials(role: 'admin' | 'user' | 'guest') {
  return getCurrentEnvironment().credentials[role];
}

export function getTimeouts() {
  return getCurrentEnvironment().timeouts;
}

export function getFeatures() {
  return getCurrentEnvironment().features;
}

