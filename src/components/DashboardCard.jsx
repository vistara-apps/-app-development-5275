import React from 'react'

const DashboardCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend,
  variant = 'default',
  className = '' 
}) => {
  const variants = {
    default: 'bg-surface',
    metric: 'bg-gradient-to-br from-surface to-bg',
  }

  const getTrendColor = (trend) => {
    if (trend > 0) return 'text-green-400'
    if (trend < 0) return 'text-red-400'
    return 'text-muted'
  }

  return (
    <div className={`${variants[variant]} border border-border rounded-lg p-6 shadow-card transition-smooth hover:shadow-lg ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted">{title}</p>
          <p className="text-2xl font-semibold text-foreground mt-1">{value}</p>
          {subtitle && (
            <p className="text-sm text-muted mt-1">{subtitle}</p>
          )}
          {trend !== undefined && (
            <div className="flex items-center mt-2">
              <span className={`text-sm font-medium ${getTrendColor(trend)}`}>
                {trend > 0 ? '+' : ''}{trend}%
              </span>
              <span className="text-xs text-muted ml-1">from last month</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="ml-4">
            <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardCard