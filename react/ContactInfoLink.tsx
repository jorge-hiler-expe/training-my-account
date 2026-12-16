import { useIntl } from 'react-intl'

import { useAppSettings } from './shared/useAppSettings'

interface Link {
  name: string
  path: string
}

interface Props {
  // Injected by vtex.my-account: call it with the links this app adds to the menu
  render: (links: Link[]) => JSX.Element
}

/**
 * my-account-link block: adds "Mis datos de contacto" and "Mis regalos" to the
 * My Account menu. Each path must match a <Route> declared in ContactInfoPage.
 * The app settings (Admin › Apps) decide which links are shown.
 */
function ContactInfoLink({ render }: Props) {
  const intl = useIntl()
  const { settings, loading } = useAppSettings()
  const links: Link[] = []

  // Wait for the settings: a disabled link should never flash in the menu
  if (loading) return render(links)

  if (settings.showContactInfo) {
    links.push({
      name: intl.formatMessage({ id: 'store/my-account.contact-info.link' }),
      path: '/contact-info',
    })
  }

  // WORKSHOP · Bloque 6: same block, one more link
  if (settings.showGifts) {
    links.push({
      name: intl.formatMessage({ id: 'store/my-account.gifts.link' }),
      path: '/gifts',
    })
  }

  return render(links)
}

export default ContactInfoLink
