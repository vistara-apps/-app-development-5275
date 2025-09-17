export const mockCloudAccounts = [
  {
    accountId: 'aws-001',
    provider: 'AWS',
    credentials: 'arn:aws:iam::123456789012:role/CloudScanrRole',
    region: 'us-east-1',
    monitorStatus: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z'
  },
  {
    accountId: 'azure-001',
    provider: 'Azure',
    credentials: 'sp-cloudscanr-prod',
    region: 'eastus',
    monitorStatus: 'active',
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-20T12:00:00Z'
  },
  {
    accountId: 'gcp-001',
    provider: 'GCP',
    credentials: 'cloudscanr-sa@project.iam.gserviceaccount.com',
    region: 'us-central1',
    monitorStatus: 'active',
    createdAt: '2024-01-12T14:00:00Z',
    updatedAt: '2024-01-20T16:45:00Z'
  }
]

export const mockResources = [
  {
    resourceId: 'res-001',
    accountId: 'aws-001',
    providerResourceId: 'i-0123456789abcdef0',
    type: 'EC2 Instance',
    name: 'web-server-01',
    region: 'us-east-1',
    status: 'running',
    tags: { Environment: 'production', Team: 'frontend' },
    performanceMetrics: { cpu: 45, memory: 62, network: 23 },
    utilizationMetrics: { avgCpu: 35, avgMemory: 58 },
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z'
  },
  {
    resourceId: 'res-002',
    accountId: 'aws-001',
    providerResourceId: 'rds-prod-001',
    type: 'RDS Database',
    name: 'production-db',
    region: 'us-east-1',
    status: 'available',
    tags: { Environment: 'production', Team: 'backend' },
    performanceMetrics: { cpu: 28, memory: 45, connections: 12 },
    utilizationMetrics: { avgCpu: 25, avgMemory: 42 },
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-20T14:20:00Z'
  },
  {
    resourceId: 'res-003',
    accountId: 'azure-001',
    providerResourceId: 'vm-staging-001',
    type: 'Virtual Machine',
    name: 'staging-server',
    region: 'eastus',
    status: 'stopped',
    tags: { Environment: 'staging', Team: 'devops' },
    performanceMetrics: { cpu: 0, memory: 0, network: 0 },
    utilizationMetrics: { avgCpu: 5, avgMemory: 15 },
    createdAt: '2024-01-08T12:00:00Z',
    updatedAt: '2024-01-19T10:00:00Z'
  }
]

export const mockAlerts = [
  {
    alertId: 'alert-001',
    resourceId: 'res-001',
    accountId: 'aws-001',
    type: 'anomaly',
    severity: 'warning',
    message: 'CPU utilization spike detected - 85% for 15+ minutes',
    status: 'open',
    timestamp: '2024-01-20T14:30:00Z',
    resolvedAt: null
  },
  {
    alertId: 'alert-002',
    resourceId: 'res-003',
    accountId: 'azure-001',
    type: 'cost',
    severity: 'info',
    message: 'Resource has been idle for 7+ days - potential cost savings',
    status: 'open',
    timestamp: '2024-01-20T08:00:00Z',
    resolvedAt: null
  }
]

export const mockCostData = [
  { date: '2024-01-14', service: 'EC2', cost: 145.67, accountId: 'aws-001' },
  { date: '2024-01-15', service: 'EC2', cost: 142.34, accountId: 'aws-001' },
  { date: '2024-01-16', service: 'EC2', cost: 148.91, accountId: 'aws-001' },
  { date: '2024-01-17', service: 'EC2', cost: 156.78, accountId: 'aws-001' },
  { date: '2024-01-18', service: 'EC2', cost: 139.45, accountId: 'aws-001' },
  { date: '2024-01-19', service: 'EC2', cost: 143.22, accountId: 'aws-001' },
  { date: '2024-01-20', service: 'EC2', cost: 147.89, accountId: 'aws-001' },
]

export const mockRecommendations = [
  {
    recommendationId: 'rec-001',
    accountId: 'aws-001',
    resourceId: 'res-001',
    type: 'cost',
    description: 'Downsize EC2 instance from t3.large to t3.medium based on utilization patterns',
    estimatedSavings: 42.50,
    actionableLink: 'https://console.aws.amazon.com/ec2/v2/home?region=us-east-1#Instances',
    status: 'suggested',
    createdAt: '2024-01-20T10:00:00Z'
  },
  {
    recommendationId: 'rec-002',
    accountId: 'azure-001',
    resourceId: 'res-003',
    type: 'utilization',
    description: 'Stop or delete idle VM that has been unused for 7+ days',
    estimatedSavings: 89.99,
    actionableLink: 'https://portal.azure.com/#blade/HubsExtension/BrowseResource/resourceType/Microsoft.Compute%2FvirtualMachines',
    status: 'suggested',
    createdAt: '2024-01-19T15:30:00Z'
  },
  {
    recommendationId: 'rec-003',
    accountId: 'aws-001',
    resourceId: 'res-002',
    type: 'performance',
    description: 'Enable RDS Performance Insights for better database monitoring',
    estimatedSavings: 0,
    actionableLink: 'https://console.aws.amazon.com/rds/home?region=us-east-1#databases:',
    status: 'suggested',
    createdAt: '2024-01-18T09:15:00Z'
  }
]

export const dashboardMetrics = {
  totalResources: 47,
  totalCost: 2847.65,
  costTrend: -8.3,
  activeAlerts: 3,
  alertsTrend: 12.5,
  recommendations: 8,
  recommendationsSavings: 342.78
}