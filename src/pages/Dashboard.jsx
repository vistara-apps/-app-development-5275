import React from 'react'
import { 
  Cloud, 
  DollarSign, 
  AlertTriangle, 
  TrendingUp,
  Server,
  Activity
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import AlertNotification from '../components/AlertNotification'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { dashboardMetrics, mockCostData, mockAlerts, mockRecommendations } from '../data/mockData'

const Dashboard = () => {
  const costChartData = mockCostData.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    cost: item.cost
  }))

  const providerDistribution = [
    { name: 'AWS', resources: 24, cost: 1547.32 },
    { name: 'Azure', resources: 15, cost: 892.45 },
    { name: 'GCP', resources: 8, cost: 407.88 }
  ]

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-base font-normal leading-7 text-muted mt-2">
          Real-time insights into your cloud infrastructure across all providers
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Resources"
          value={dashboardMetrics.totalResources}
          subtitle="Across all cloud providers"
          icon={Server}
          variant="metric"
        />
        <DashboardCard
          title="Monthly Cost"
          value={`$${dashboardMetrics.totalCost.toLocaleString()}`}
          trend={dashboardMetrics.costTrend}
          icon={DollarSign}
          variant="metric"
        />
        <DashboardCard
          title="Active Alerts"
          value={dashboardMetrics.activeAlerts}
          trend={dashboardMetrics.alertsTrend}
          icon={AlertTriangle}
          variant="metric"
        />
        <DashboardCard
          title="Cost Savings"
          value={`$${dashboardMetrics.recommendationsSavings}`}
          subtitle="Potential monthly savings"
          icon={TrendingUp}
          variant="metric"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Trend Chart */}
        <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
          <h3 className="text-2xl font-semibold text-foreground mb-4">Cost Trend (7 Days)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={costChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 30%, 25%)" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(210, 10%, 90%)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(210, 10%, 90%)"
                  fontSize={12}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(210, 30%, 15%)',
                    border: '1px solid hsl(210, 30%, 25%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 10%, 90%)'
                  }}
                  formatter={(value) => [`$${value}`, 'Cost']}
                />
                <Line 
                  type="monotone" 
                  dataKey="cost" 
                  stroke="hsl(210, 80%, 50%)" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(210, 80%, 50%)', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Provider Distribution Chart */}
        <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
          <h3 className="text-2xl font-semibold text-foreground mb-4">Provider Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={providerDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 30%, 25%)" />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(210, 10%, 90%)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(210, 10%, 90%)"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(210, 30%, 15%)',
                    border: '1px solid hsl(210, 30%, 25%)',
                    borderRadius: '8px',
                    color: 'hsl(210, 10%, 90%)'
                  }}
                />
                <Bar dataKey="resources" fill="hsl(160, 60%, 50%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Alerts and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
          <h3 className="text-2xl font-semibold text-foreground mb-4">Recent Alerts</h3>
          <div className="space-y-4">
            {mockAlerts.slice(0, 3).map((alert) => (
              <AlertNotification
                key={alert.alertId}
                type={alert.severity === 'warning' ? 'warning' : 'info'}
                title={alert.type.charAt(0).toUpperCase() + alert.type.slice(1) + ' Alert'}
                message={alert.message}
                timestamp={alert.timestamp}
              />
            ))}
          </div>
        </div>

        {/* Top Recommendations */}
        <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
          <h3 className="text-2xl font-semibold text-foreground mb-4">Top Recommendations</h3>
          <div className="space-y-4">
            {mockRecommendations.slice(0, 3).map((rec) => (
              <div key={rec.recommendationId} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-foreground">
                      {rec.type.charAt(0).toUpperCase() + rec.type.slice(1)} Optimization
                    </h4>
                    <p className="text-sm text-muted mt-1">{rec.description}</p>
                    {rec.estimatedSavings > 0 && (
                      <p className="text-sm font-medium text-accent mt-2">
                        Potential Savings: ${rec.estimatedSavings}/month
                      </p>
                    )}
                  </div>
                  <div className="ml-4">
                    <div className={`w-3 h-3 rounded-full ${
                      rec.type === 'cost' ? 'bg-green-400' : 
                      rec.type === 'utilization' ? 'bg-yellow-400' : 'bg-blue-400'
                    }`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard