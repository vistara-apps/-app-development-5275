import React from 'react'
import { AlertTriangle, Info, XCircle, CheckCircle } from 'lucide-react'

const AlertNotification = ({ 
  type = 'info',
  title,
  message,
  timestamp,
  onDismiss
}) => {
  const types = {
    info: {
      icon: Info,
      bgClass: 'bg-blue-50 border-blue-200',
      iconClass: 'text-blue-400',
      titleClass: 'text-blue-800',
      messageClass: 'text-blue-700'
    },
    warning: {
      icon: AlertTriangle,
      bgClass: 'bg-yellow-50 border-yellow-200',
      iconClass: 'text-yellow-400',
      titleClass: 'text-yellow-800',
      messageClass: 'text-yellow-700'
    },
    danger: {
      icon: XCircle,
      bgClass: 'bg-red-50 border-red-200',
      iconClass: 'text-red-400',
      titleClass: 'text-red-800',
      messageClass: 'text-red-700'
    },
    success: {
      icon: CheckCircle,
      bgClass: 'bg-green-50 border-green-200',
      iconClass: 'text-green-400',
      titleClass: 'text-green-800',
      messageClass: 'text-green-700'
    }
  }

  const config = types[type]
  const Icon = config.icon

  return (
    <div className={`border rounded-lg p-4 ${config.bgClass}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 ${config.iconClass}`} />
        </div>
        <div className="ml-3 flex-1">
          <h3 className={`text-sm font-medium ${config.titleClass}`}>
            {title}
          </h3>
          <div className={`mt-1 text-sm ${config.messageClass}`}>
            {message}
          </div>
          {timestamp && (
            <div className="mt-2 text-xs text-gray-500">
              {new Date(timestamp).toLocaleString()}
            </div>
          )}
        </div>
        {onDismiss && (
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button
                onClick={onDismiss}
                className={`inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:bg-opacity-20 hover:bg-gray-600`}
              >
                <span className="sr-only">Dismiss</span>
                <XCircle className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AlertNotification