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
 * my-account-link block: adds "Mis datos de contacto" to the My Account menu.
 * The path must match a <Route> declared in ContactInfoPage.
 */
function ContactInfoLink({ render }: Props) {
  const intl = useIntl()

  return render([
    {
      name: intl.formatMessage({ id: 'store/my-account.contact-info.link' }),
      path: '/contact-info',
    },
    // WORKSHOP · Bloque 6: add the "Mis regalos" link here
    // (message id store/my-account.gifts.link, path /gifts)
  ])
}

export default ContactInfoLink
