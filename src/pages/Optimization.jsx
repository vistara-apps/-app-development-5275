import React, { useState } from 'react'
import { TrendingUp, DollarSign, Clock, ExternalLink, CheckCircle } from 'lucide-react'
import { mockRecommendations } from '../data/mockData'
import Button from '../components/Button'

const Optimization = () => {
  const [selectedType, setSelectedType] = useState('all')
  const [appliedRecs, setAppliedRecs] = useState(new Set())

  const types = ['all', 'cost', 'utilization', 'performance']

  const filteredRecommendations = mockRecommendations.filter(rec => 
    selectedType === 'all' || rec.type === selectedType
  )

  const totalSavings = mockRecommendations
    .filter(rec => rec.estimatedSavings > 0)
    .reduce((sum, rec) => sum + rec.estimatedSavings, 0)

  const handleApplyRecommendation = (recId) => {
    setAppliedRecs(prev => new Set([...prev, recId]))
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'cost':
        return <DollarSign className="w-5 h-5 text-green-400" />
      case 'utilization':
        return <Clock className="w-5 h-5 text-yellow-400" />
      case 'performance':
        return <TrendingUp className="w-5 h-5 text-blue-400" />
      default:
        return <TrendingUp className="w-5 h-5 text-muted" />
    }
  }

  const getTypeBadge = (type) => {
    const badges = {
      cost: 'bg-green-100 text-green-800',
      utilization: 'bg-yellow-100 text-yellow-800',
      performance: 'bg-blue-100 text-blue-800'
    }
    return badges[type] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-semibold text-foreground">Cost Optimization</h1>
        <p className="text-base font-normal leading-7 text-muted mt-2">
          AI-powered recommendations to optimize your cloud spend and resource utilization
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
          <div className="flex items-center">
            <DollarSign className="w-8 h-8 text-green-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-muted">Potential Savings</p>
              <p className="text-2xl font-semibold text-foreground">${totalSavings.toFixed(2)}</p>
              <p className="text-xs text-muted">per month</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-blue-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-muted">Active Recommendations</p>
              <p className="text-2xl font-semibold text-foreground">{filteredRecommendations.length}</p>
              <p className="text-xs text-muted">across all accounts</p>
            </div>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
          <div className="flex items-center">
            <CheckCircle className="w-8 h-8 text-green-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-muted">Applied This Month</p>
              <p className="text-2xl font-semibold text-foreground">{appliedRecs.size}</p>
              <p className="text-xs text-muted">recommendations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1">
            <label className="block text-sm font-medium text-foreground mb-2">Recommendation Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {types.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              Export Report
            </Button>
            <Button variant="primary" size="sm">
              Bulk Apply
            </Button>
          </div>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="bg-surface border border-border rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-xl font-semibold text-foreground">
            Recommendations ({filteredRecommendations.length})
          </h3>
        </div>
        
        <div className="divide-y divide-border">
          {filteredRecommendations.map((rec) => {
            const isApplied = appliedRecs.has(rec.recommendationId)
            
            return (
              <div key={rec.recommendationId} className="p-6 hover:bg-bg transition-smooth">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="flex-shrink-0 mt-1">
                      {getTypeIcon(rec.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeBadge(rec.type)}`}>
                          {rec.type.charAt(0).toUpperCase() + rec.type.slice(1)}
                        </span>
                        {isApplied && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Applied
                          </span>
                        )}
                      </div>
                      
                      <h4 className="text-lg font-medium text-foreground mb-2">
                        {rec.type.charAt(0).toUpperCase() + rec.type.slice(1)} Optimization
                      </h4>
                      
                      <p className="text-base text-muted mb-3">{rec.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          {rec.estimatedSavings > 0 && (
                            <div className="text-sm">
                              <span className="text-muted">Estimated Savings: </span>
                              <span className="font-semibold text-green-400">
                                ${rec.estimatedSavings}/month
                              </span>
                            </div>
                          )}
                          <div className="text-sm text-muted">
                            Created {new Date(rec.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0 ml-4 space-y-2">
                    {!isApplied ? (
                      <>
                        <Button 
                          variant="primary" 
                          size="sm"
                          onClick={() => handleApplyRecommendation(rec.recommendationId)}
                          className="w-full"
                        >
                          Apply
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => window.open(rec.actionableLink, '_blank')}
                          className="w-full"
                        >
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Console
                        </Button>
                      </>
                    ) : (
                      <div className="flex items-center text-green-400 text-sm">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Applied
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {filteredRecommendations.length === 0 && (
          <div className="p-8 text-center">
            <TrendingUp className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No recommendations found</h3>
            <p className="text-muted">All resources are optimally configured, or try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Optimization