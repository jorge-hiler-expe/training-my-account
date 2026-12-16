import React from 'react'
import { Route } from 'vtex.my-account-commons/Router'

import ContactInfo from './components/ContactInfo'
import GiftList from './components/GiftList'
import { useAppSettings } from './shared/useAppSettings'

/**
 * my-account-page block: declares the routes this app adds to My Account.
 * My Account uses a hash router, so the URL is /account#/contact-info.
 * A page turned off in the app settings has no route.
 */
function ContactInfoPage() {
  const { settings, loading } = useAppSettings()

  if (loading) return null

  return (
    <>
      {settings.showContactInfo && (
        <Route path="/contact-info" exact component={ContactInfo} />
      )}
      {/* WORKSHOP · Bloque 6: same block, one more route */}
      {settings.showGifts && <Route path="/gifts" exact component={GiftList} />}
    </>
  )
}

export default ContactInfoPage
