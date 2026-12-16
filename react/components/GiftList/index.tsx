import React, { useEffect, useState } from 'react'
import { FormattedDate, FormattedMessage, defineMessages } from 'react-intl'
import { ContentWrapper } from 'vtex.my-account-commons'
import { Spinner } from 'vtex.styleguide'
import { useCssHandles } from 'vtex.css-handles'

import { useAppSettings } from '../../shared/useAppSettings'

// WORKSHOP · Bloque 6: "Mis regalos" page, at /account#/gifts

const APP_ID = 'sirena-gift'
const CSS_HANDLES = ['giftList', 'giftListItem'] as const

// Ids declared statically so the react builder can extract them (see S5)
const messages = defineMessages({
  title: { id: 'store/my-account.gifts.title' },
  empty: { id: 'store/my-account.gifts.empty' },
  error: { id: 'store/my-account.gifts.error' },
})

// Only the fields this page reads from the Orders API
interface CustomApp {
  id: string
  fields?: Record<string, string>
}

interface OrderDetail {
  orderId: string
  creationDate: string
  customData?: { customApps?: CustomApp[] } | null
}

interface OrderList {
  list?: Array<{ orderId: string }>
}

interface GiftOrder {
  orderId: string
  creationDate: string
  recipientName: string
  recipientEmail: string
  giftMessage: string
}

// The browser sends the shopper session: VTEX validates it and applies its permissions
const REQUEST: RequestInit = {
  credentials: 'same-origin',
  headers: { Accept: 'application/json' },
}

// "ana@mail.com" -> "a***@mail.com": the recipient is a third party
function maskEmail(email: string) {
  const [user, domain] = email.split('@')

  return domain ? `${user.charAt(0)}***@${domain}` : ''
}

function toGiftOrder(order: OrderDetail | null): GiftOrder | null {
  const apps = order?.customData?.customApps ?? []
  const app = apps.find(function isGiftApp(item) {
    return item.id === APP_ID
  })
  const fields = app?.fields

  if (!order || fields?.isGift !== 'true') return null

  return {
    orderId: order.orderId,
    creationDate: order.creationDate,
    recipientName: fields.recipientName ?? '',
    recipientEmail: maskEmail(fields.recipientEmail ?? ''),
    giftMessage: fields.giftMessage ?? '',
  }
}

async function fetchOrderDetail(orderId: string): Promise<OrderDetail | null> {
  const response = await fetch(
    `/api/oms/user/orders/${encodeURIComponent(orderId)}`,
    REQUEST
  )

  return response.ok ? response.json() : null
}

// The user orders API only returns the orders of the logged-in shopper.
// The list does not bring customData: it comes in the detail of each order.
async function fetchGiftOrders(limit: number): Promise<GiftOrder[]> {
  // limit = giftOrdersToCheck in the app settings: one detail request per order
  const response = await fetch(
    `/api/oms/user/orders?page=1&per_page=${limit}`,
    REQUEST
  )

  if (!response.ok) throw new Error(`Orders API answered ${response.status}`)

  const orders: OrderList = await response.json()
  const details = await Promise.all(
    (orders.list ?? []).map(function getDetail(item) {
      return fetchOrderDetail(item.orderId)
    })
  )

  return details
    .map(toGiftOrder)
    .filter(function isGift(gift): gift is GiftOrder {
      return gift !== null
    })
}

function GiftListContent() {
  const { handles } = useCssHandles(CSS_HANDLES)
  const [gifts, setGifts] = useState<GiftOrder[] | null>(null)
  const [failed, setFailed] = useState(false)
  const { settings, loading } = useAppSettings()
  const limit = settings.giftOrdersToCheck

  useEffect(function loadGifts() {
    if (loading) return undefined

    let active = true

    fetchGiftOrders(limit)
      .then(function onGifts(result) {
        if (active) setGifts(result)
      })
      .catch(function onError(error) {
        console.error('[GiftList] orders request failed', error)
        if (active) setFailed(true)
      })

    return function cancel() {
      active = false
    }
  }, [loading, limit])

  if (failed) {
    return (
      <p className="c-danger">
        <FormattedMessage {...messages.error} />
      </p>
    )
  }

  if (!gifts) return <Spinner size={20} />

  if (!gifts.length) {
    return (
      <p>
        <FormattedMessage {...messages.empty} />
      </p>
    )
  }

  return (
    <ul className={`${handles.giftList} list pa0 ma0`}>
      {gifts.map((gift) => (
        <li
          key={gift.orderId}
          className={`${handles.giftListItem} pa5 mb4 ba b--muted-4 br3`}
        >
          <p className="t-heading-6 mt0 mb2">
            {gift.recipientName} · {gift.recipientEmail}
          </p>
          <p className="t-small c-muted-1 mt0 mb3">
            {gift.orderId} · <FormattedDate value={gift.creationDate} />
          </p>
          {/* React escapes the text: the message is written by the shopper */}
          {gift.giftMessage && <p className="i ma0">“{gift.giftMessage}”</p>}
        </li>
      ))}
    </ul>
  )
}

/**
 * Page rendered at /account#/gifts. Same layout as "Mis datos de contacto".
 */
function GiftList() {
  return (
    <ContentWrapper namespace="vtex-account__gifts" titleId={messages.title.id}>
      {() => <GiftListContent />}
    </ContentWrapper>
  )
}

export default GiftList
