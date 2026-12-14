import React from 'react'
import { Route } from 'vtex.my-account-commons/Router'

import ContactInfo from './components/ContactInfo'

/**
 * my-account-page block: declares the routes this app adds to My Account.
 * My Account uses a hash router, so the URL is /account#/contact-info.
 */
function ContactInfoPage() {
  return <Route path="/contact-info" exact component={ContactInfo} />
}

export default ContactInfoPage
