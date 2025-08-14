// ==================== Basic Types ====================

export type BrowserName = 'chromium' | 'firefox' | 'webkit';
export type TestEnvironment = 'local' | 'dev' | 'qa' | 'staging' | 'prod';
export type TestStatus = 'passed' | 'failed' | 'skipped' | 'flaky';
export type TestPriority = 'low' | 'medium' | 'high' | 'critical';
export type TestType = 'ui' | 'api' | 'performance' | 'security' | 'accessibility';

// ==================== Configuration Types ====================

export interface TestConfig {
  browser: BrowserName;
  environment: TestEnvironment;
  headless: boolean;
  slowMo?: number;
  timeout?: number;
  retries?: number;
}

export interface BrowserConfig {
  name: BrowserName;
  headless: boolean;
  slowMo: number;
  viewport: {
    width: number;
    height: number;
  };
  userAgent?: string;
}

export interface EnvironmentConfig {
  name: TestEnvironment;
  baseUrl: string;
  apiBaseUrl: string;
  database: DatabaseConfig;
  credentials: CredentialsConfig;
  timeouts: TimeoutConfig;
  features: FeatureConfig;
}

export interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  connectionTimeout?: number;
  queryTimeout?: number;
}

export interface CredentialsConfig {
  admin: UserCredentials;
  user: UserCredentials;
  guest: UserCredentials;
}

export interface UserCredentials {
  username: string;
  password: string;
}

export interface TimeoutConfig {
  pageLoad: number;
  elementWait: number;
  apiRequest: number;
  databaseQuery: number;
}

export interface FeatureConfig {
  enableScreenshots: boolean;
  enableVideos: boolean;
  enableTraces: boolean;
  enablePerformance: boolean;
  enableSecurity: boolean;
}

// ==================== Test Data Types ====================

export interface TestUser {
  username: string;
  password: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: 'admin' | 'user' | 'guest';
  permissions?: string[];
}

export interface TestProduct {
  id?: number;
  name: string;
  price: number;
  description?: string;
  category?: string;
  sku?: string;
  inStock?: boolean;
}

export interface TestOrder {
  id?: number;
  customerId: number;
  items: OrderItem[];
  total: number;
  status?: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt?: Date;
}

export interface OrderItem {
  productId: number;
  quantity: number;
  price: number;
}

export interface TestData {
  users: TestUser[];
  products: TestProduct[];
  orders: TestOrder[];
  scenarios: TestScenario[];
}

export interface TestScenario {
  name: string;
  description: string;
  data: Record<string, any>;
  expectedResult: any;
}

// ==================== API Types ====================

export interface ApiRequest {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  headers?: Record<string, string>;
  body?: any;
  params?: Record<string, string>;
}

export interface ApiResponse {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: any;
  url: string;
  ok: boolean;
}

export interface ApiTestData {
  request: ApiRequest;
  expectedResponse: Partial<ApiResponse>;
  description?: string;
}

// ==================== Performance Types ====================

export interface PerformanceMetrics {
  loadTime: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  cumulativeLayoutShift: number;
  firstInputDelay: number;
  timeToInteractive: number;
  domContentLoaded: number;
  windowLoad: number;
}

export interface LighthouseMetrics {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  firstInputDelay: number;
  cumulativeLayoutShift: number;
}

export interface NetworkMetrics {
  totalRequests: number;
  totalSize: number;
  averageResponseTime: number;
  slowestRequest: {
    url: string;
    time: number;
  };
  failedRequests: number;
}

// ==================== Security Types ====================

export interface SecurityTest {
  type: 'sql-injection' | 'xss' | 'csrf' | 'authentication-bypass';
  payload: string;
  expectedResult: 'blocked' | 'allowed' | 'error';
  description: string;
}

export interface VulnerabilityReport {
  vulnerabilities: Vulnerability[];
  recommendations: string[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

export interface Vulnerability {
  type: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  payload?: string;
}

// ==================== Report Types ====================

export interface TestReport {
  testRunId: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  totalTests: number;
  passedTests: number;
  failedTests: number;
  skippedTests: number;
  flakyTests: number;
  tests: TestResult[];
  summary: TestSummary;
}

export interface TestResult {
  name: string;
  status: TestStatus;
  duration: number;
  error?: string;
  screenshot?: string;
  video?: string;
  trace?: string;
  logs: string[];
  metadata: Record<string, any>;
}

export interface TestSummary {
  successRate: number;
  averageDuration: number;
  slowestTest: string;
  fastestTest: string;
  categories: Record<string, number>;
}

// ==================== Element Types ====================

export interface ElementInfo {
  selector: string;
  text?: string;
  value?: string;
  attributes?: Record<string, string>;
  isVisible: boolean;
  isEnabled: boolean;
  isSelected?: boolean;
  isChecked?: boolean;
}

export interface FormData {
  [fieldName: string]: string | number | boolean | File;
}

export interface TableData {
  headers: string[];
  rows: Record<string, string>[];
}

// ==================== Utility Types ====================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type ExcludeFields<T, K extends keyof T> = Omit<T, K>;

// ==================== Function Types ====================

export type AsyncFunction<T = void> = () => Promise<T>;
export type TestFunction = () => Promise<void>;
export type SetupFunction = () => Promise<void>;
export type TeardownFunction = () => Promise<void>;

export interface TestHooks {
  beforeAll?: SetupFunction;
  beforeEach?: SetupFunction;
  afterEach?: TeardownFunction;
  afterAll?: TeardownFunction;
}

// ==================== Event Types ====================

export interface TestEvent {
  type: 'test-start' | 'test-end' | 'test-fail' | 'test-pass' | 'test-skip';
  testName: string;
  timestamp: Date;
  data?: any;
}

export interface PerformanceEvent {
  type: 'page-load' | 'element-interaction' | 'api-call' | 'database-query';
  name: string;
  duration: number;
  timestamp: Date;
  metadata?: Record<string, any>;
}

// ==================== Error Types ====================

export interface TestError {
  type: 'element-not-found' | 'timeout' | 'assertion-failed' | 'network-error' | 'validation-error';
  message: string;
  stack?: string;
  screenshot?: string;
  context?: Record<string, any>;
}

export interface ValidationError {
  field: string;
  value: any;
  expected: any;
  message: string;
}

// ==================== Generic Response Types ====================

export interface ApiResponse<T = any> {
  status: number;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ==================== Filter and Sort Types ====================

export interface FilterCriteria {
  field: string;
  operator: 'equals' | 'contains' | 'starts-with' | 'ends-with' | 'greater-than' | 'less-than';
  value: any;
}

export interface SortCriteria {
  field: string;
  direction: 'asc' | 'desc';
}

export interface QueryOptions {
  filters?: FilterCriteria[];
  sort?: SortCriteria[];
  page?: number;
  limit?: number;
  search?: string;
}



