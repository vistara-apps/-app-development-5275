import React, { useState } from 'react'
import { Server, Activity, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import { mockResources } from '../data/mockData'
import Button from '../components/Button'

const Resources = () => {
  const [selectedProvider, setSelectedProvider] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const providers = ['all', 'AWS', 'Azure', 'GCP']
  const statuses = ['all', 'running', 'stopped', 'available', 'warning']

  const filteredResources = mockResources.filter(resource => {
    const providerMatch = selectedProvider === 'all' || 
      (selectedProvider === 'AWS' && resource.accountId.includes('aws')) ||
      (selectedProvider === 'Azure' && resource.accountId.includes('azure')) ||
      (selectedProvider === 'GCP' && resource.accountId.includes('gcp'))
    
    const statusMatch = selectedStatus === 'all' || resource.status === selectedStatus
    
    return providerMatch && statusMatch
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running':
      case 'available':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'stopped':
        return <Clock className="w-5 h-5 text-yellow-400" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-red-400" />
      default:
        return <Activity className="w-5 h-5 text-muted" />
    }
  }

  const getProviderBadge = (accountId) => {
    if (accountId.includes('aws')) return { name: 'AWS', color: 'bg-orange-100 text-orange-800' }
    if (accountId.includes('azure')) return { name: 'Azure', color: 'bg-blue-100 text-blue-800' }
    if (accountId.includes('gcp')) return { name: 'GCP', color: 'bg-green-100 text-green-800' }
    return { name: 'Unknown', color: 'bg-gray-100 text-gray-800' }
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-semibold text-foreground">Resources</h1>
        <p className="text-base font-normal leading-7 text-muted mt-2">
          Monitor and manage your cloud resources across all providers
        </p>
      </div>

      {/* Filters */}
      <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-foreground mb-2">Provider</label>
            <select
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value)}
              className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {providers.map(provider => (
                <option key={provider} value={provider}>
                  {provider === 'all' ? 'All Providers' : provider}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-foreground mb-2">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Resources List */}
      <div className="bg-surface border border-border rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-xl font-semibold text-foreground">
            Resources ({filteredResources.length})
          </h3>
        </div>
        
        <div className="divide-y divide-border">
          {filteredResources.map((resource) => {
            const provider = getProviderBadge(resource.accountId)
            
            return (
              <div key={resource.resourceId} className="p-6 hover:bg-bg transition-smooth">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                        <Server className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="text-lg font-medium text-foreground">{resource.name}</h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${provider.color}`}>
                          {provider.name}
                        </span>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(resource.status)}
                          <span className="text-sm text-muted capitalize">{resource.status}</span>
                        </div>
                      </div>
                      
                      <div className="text-sm text-muted space-y-1">
                        <p><span className="font-medium">Type:</span> {resource.type}</p>
                        <p><span className="font-medium">Region:</span> {resource.region}</p>
                        <p><span className="font-medium">Resource ID:</span> {resource.providerResourceId}</p>
                      </div>
                      
                      {resource.performanceMetrics && (
                        <div className="mt-3 grid grid-cols-3 gap-4">
                          <div className="text-center">
                            <p className="text-xs text-muted">CPU</p>
                            <p className="text-sm font-medium text-foreground">{resource.performanceMetrics.cpu}%</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-muted">Memory</p>
                            <p className="text-sm font-medium text-foreground">{resource.performanceMetrics.memory}%</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-muted">Network</p>
                            <p className="text-sm font-medium text-foreground">
                              {resource.performanceMetrics.network || resource.performanceMetrics.connections}
                              {resource.performanceMetrics.connections ? ' conn' : '%'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0 ml-4">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {filteredResources.length === 0 && (
          <div className="p-8 text-center">
            <Server className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No resources found</h3>
            <p className="text-muted">Try adjusting your filters or connect a cloud account to see resources.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Resources