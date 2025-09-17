import React, { useState } from 'react'
import { Cloud, Plus, Settings, CheckCircle, AlertCircle, Trash2 } from 'lucide-react'
import { mockCloudAccounts } from '../data/mockData'
import Button from '../components/Button'

const CloudAccounts = () => {
  const [accounts, setAccounts] = useState(mockCloudAccounts)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newAccount, setNewAccount] = useState({
    provider: 'AWS',
    credentials: '',
    region: '',
  })

  const handleAddAccount = (e) => {
    e.preventDefault()
    const account = {
      accountId: `${newAccount.provider.toLowerCase()}-${Date.now()}`,
      provider: newAccount.provider,
      credentials: newAccount.credentials,
      region: newAccount.region,
      monitorStatus: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setAccounts([...accounts, account])
    setNewAccount({ provider: 'AWS', credentials: '', region: '' })
    setShowAddForm(false)
  }

  const handleDeleteAccount = (accountId) => {
    setAccounts(accounts.filter(acc => acc.accountId !== accountId))
  }

  const getProviderIcon = (provider) => {
    return <Cloud className="w-6 h-6 text-primary" />
  }

  const getStatusIcon = (status) => {
    return status === 'active' 
      ? <CheckCircle className="w-5 h-5 text-green-400" />
      : <AlertCircle className="w-5 h-5 text-yellow-400" />
  }

  const getProviderColor = (provider) => {
    const colors = {
      AWS: 'bg-orange-100 text-orange-800',
      Azure: 'bg-blue-100 text-blue-800',
      GCP: 'bg-green-100 text-green-800'
    }
    return colors[provider] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-foreground">Cloud Accounts</h1>
          <p className="text-base font-normal leading-7 text-muted mt-2">
            Manage your cloud provider connections and monitoring settings
          </p>
        </div>
        <Button 
          variant="primary"
          onClick={() => setShowAddForm(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Account
        </Button>
      </div>

      {/* Add Account Form */}
      {showAddForm && (
        <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
          <h3 className="text-xl font-semibold text-foreground mb-4">Add Cloud Account</h3>
          <form onSubmit={handleAddAccount} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Cloud Provider
                </label>
                <select
                  value={newAccount.provider}
                  onChange={(e) => setNewAccount({...newAccount, provider: e.target.value})}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="AWS">Amazon Web Services (AWS)</option>
                  <option value="Azure">Microsoft Azure</option>
                  <option value="GCP">Google Cloud Platform (GCP)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Credentials/Role ARN
                </label>
                <input
                  type="text"
                  value={newAccount.credentials}
                  onChange={(e) => setNewAccount({...newAccount, credentials: e.target.value})}
                  placeholder="arn:aws:iam::123456789012:role/CloudScanrRole"
                  className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Primary Region
                </label>
                <input
                  type="text"
                  value={newAccount.region}
                  onChange={(e) => setNewAccount({...newAccount, region: e.target.value})}
                  placeholder="us-east-1"
                  className="w-full px-3 py-2 bg-bg border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
            
            <div className="flex space-x-4">
              <Button type="submit" variant="primary">
                Connect Account
              </Button>
              <Button 
                type="button" 
                variant="outline"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Accounts List */}
      <div className="bg-surface border border-border rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-xl font-semibold text-foreground">
            Connected Accounts ({accounts.length})
          </h3>
        </div>
        
        <div className="divide-y divide-border">
          {accounts.map((account) => (
            <div key={account.accountId} className="p-6 hover:bg-bg transition-smooth">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                      {getProviderIcon(account.provider)}
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-lg font-medium text-foreground">
                        {account.provider} Account
                      </h4>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getProviderColor(account.provider)}`}>
                        {account.provider}
                      </span>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(account.monitorStatus)}
                        <span className="text-sm text-muted capitalize">{account.monitorStatus}</span>
                      </div>
                    </div>
                    
                    <div className="text-sm text-muted space-y-1">
                      <p><span className="font-medium">Account ID:</span> {account.accountId}</p>
                      <p><span className="font-medium">Region:</span> {account.region}</p>
                      <p><span className="font-medium">Connected:</span> {new Date(account.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-1" />
                    Configure
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => handleDeleteAccount(account.accountId)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {accounts.length === 0 && (
          <div className="p-8 text-center">
            <Cloud className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No cloud accounts connected</h3>
            <p className="text-muted mb-4">Connect your first cloud provider account to start monitoring.</p>
            <Button 
              variant="primary"
              onClick={() => setShowAddForm(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Account
            </Button>
          </div>
        )}
      </div>

      {/* Setup Instructions */}
      <div className="bg-surface border border-border rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-foreground mb-4">Setup Instructions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-lg font-medium text-foreground mb-2">AWS Setup</h4>
            <div className="text-sm text-muted space-y-1">
              <p>1. Create IAM role with CloudWatch and Cost Explorer permissions</p>
              <p>2. Allow external ID access for CloudScanr</p>
              <p>3. Copy the Role ARN and paste it above</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-medium text-foreground mb-2">Azure Setup</h4>
            <div className="text-sm text-muted space-y-1">
              <p>1. Create service principal in Azure AD</p>
              <p>2. Grant Monitor Reader and Cost Management Reader roles</p>
              <p>3. Use the application ID as credentials</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-medium text-foreground mb-2">GCP Setup</h4>
            <div className="text-sm text-muted space-y-1">
              <p>1. Create service account with Monitoring Viewer role</p>
              <p>2. Enable Cloud Monitoring and Billing APIs</p>
              <p>3. Use the service account email as credentials</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CloudAccounts