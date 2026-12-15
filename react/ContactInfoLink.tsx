import { useIntl } from 'react-intl'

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
 */
function ContactInfoLink({ render }: Props) {
  const intl = useIntl()

  return render([
    {
      name: intl.formatMessage({ id: 'store/my-account.contact-info.link' }),
      path: '/contact-info',
    },
    // WORKSHOP · Bloque 6: same block, one more link
    {
      name: intl.formatMessage({ id: 'store/my-account.gifts.link' }),
      path: '/gifts',
    },
  ])
}

export default ContactInfoLink
