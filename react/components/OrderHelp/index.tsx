import React, { useCallback, useState } from 'react'
import { defineMessages, FormattedMessage } from 'react-intl'
import { useCssHandles, applyModifiers } from 'vtex.css-handles'

import { useAppSettings } from '../../shared/useAppSettings'

const CSS_HANDLES = ['orderHelp'] as const

const messages = defineMessages({
  copy: { id: 'store/my-orders.order-help.copy' },
  copied: { id: 'store/my-orders.order-help.copied' },
})

interface Props {
  // Injected by vtex.my-orders-app in each order of the list
  orderId: string
}

/**
 * my-orders-extra-actions block: a button in each order of My Orders that copies
 * the order number, handy when the shopper calls customer service.
 */
function OrderHelp({ orderId }: Props) {
  const { handles } = useCssHandles(CSS_HANDLES)
  const [copied, setCopied] = useState(false)
  const { settings, loading } = useAppSettings()

  const handleClick = useCallback(async () => {
    // Runs only on click, so navigator is always defined here
    await navigator.clipboard.writeText(orderId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [orderId])

  // Turned off in the app settings (and hidden while they load)
  if (loading || !settings.showOrderHelp) return null

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${applyModifiers(
        handles.orderHelp,
        copied ? 'copied' : 'idle'
      )} bg-transparent ba b--action-primary c-action-primary br2 ph4 pv3 pointer t-small mt3`}
    >
      <FormattedMessage {...(copied ? messages.copied : messages.copy)} />
    </button>
  )
}

export default OrderHelp
