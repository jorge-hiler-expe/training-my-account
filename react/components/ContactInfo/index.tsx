import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useQuery } from 'react-apollo'
import { defineMessages, FormattedMessage, useIntl } from 'react-intl'
import { ContentWrapper } from 'vtex.my-account-commons'
import { Button, Dropdown, Spinner } from 'vtex.styleguide'
import { useCssHandles } from 'vtex.css-handles'

import ContactProfile from '../../graphql/profile.gql'

const CSS_HANDLES = [
  'contactInfo',
  'contactInfoList',
  'contactInfoRow',
  'contactInfoLabel',
  'contactInfoValue',
  'contactInfoPreference',
] as const

// Demo only: the preference lives in the browser. In a real store it would be
// saved in a Master Data field of the customer (CL entity).
const STORAGE_KEY = 'training.preferredContactChannel'

// Ids declared statically so the react builder can extract them (see S5)
const messages = defineMessages({
  title: { id: 'store/my-account.contact-info.title' },
  empty: { id: 'store/my-account.contact-info.empty' },
  channel: { id: 'store/my-account.contact-info.channel' },
  name: { id: 'store/my-account.contact-info.name' },
  email: { id: 'store/my-account.contact-info.email' },
  phone: { id: 'store/my-account.contact-info.phone' },
  whatsapp: { id: 'store/my-account.contact-info.channel.whatsapp' },
  emailChannel: { id: 'store/my-account.contact-info.channel.email' },
  phoneChannel: { id: 'store/my-account.contact-info.channel.phone' },
})

const CHANNELS = [
  { value: 'whatsapp', message: messages.whatsapp },
  { value: 'email', message: messages.emailChannel },
  { value: 'phone', message: messages.phoneChannel },
]

interface ProfileData {
  profile: {
    firstName: string | null
    lastName: string | null
    email: string
    homePhone: string | null
  } | null
}

function ContactInfoContent() {
  const intl = useIntl()
  const { handles } = useCssHandles(CSS_HANDLES)
  const { data, loading, error } = useQuery<ProfileData>(ContactProfile, {
    ssr: false,
  })

  const [channel, setChannel] = useState('whatsapp')
  const [saved, setSaved] = useState(false)

  // localStorage only exists in the browser: read it after mounting
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)

    if (stored) setChannel(stored)
  }, [])

  const options = useMemo(
    () =>
      CHANNELS.map(({ value, message }) => ({
        value,
        label: intl.formatMessage(message),
      })),
    [intl]
  )

  const handleChange = useCallback(
    (_: unknown, value: string) => {
      setChannel(value)
      setSaved(false)
    },
    []
  )

  const handleSave = useCallback(() => {
    window.localStorage.setItem(STORAGE_KEY, channel)
    setSaved(true)
  }, [channel])

  if (loading) {
    return (
      <div className="flex items-center">
        <Spinner size={20} />
        <span className="ml3">
          <FormattedMessage id="store/my-account.contact-info.loading" />
        </span>
      </div>
    )
  }

  if (error || !data?.profile) {
    return (
      <p className="c-danger">
        <FormattedMessage id="store/my-account.contact-info.error" />
      </p>
    )
  }

  const { firstName, lastName, email, homePhone } = data.profile
  const empty = intl.formatMessage(messages.empty)
  const fullName = [firstName, lastName].filter(Boolean).join(' ')

  const rows = [
    { id: 'name', label: messages.name, value: fullName || empty },
    { id: 'email', label: messages.email, value: email },
    { id: 'phone', label: messages.phone, value: homePhone || empty },
  ]

  return (
    <div className={`${handles.contactInfo} bg-base pa6 br3 ba b--muted-4`}>
      <p className="t-body c-muted-1 mt0 mb5">
        <FormattedMessage id="store/my-account.contact-info.intro" />
      </p>

      <dl className={`${handles.contactInfoList} ma0`}>
        {rows.map((row) => (
          <div key={row.id} className={`${handles.contactInfoRow} flex mb4`}>
            <dt className={`${handles.contactInfoLabel} w-30 c-muted-1`}>
              <FormattedMessage {...row.label} />
            </dt>
            <dd className={`${handles.contactInfoValue} ma0 c-on-base`}>
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className={`${handles.contactInfoPreference} mt6 mw6`}>
        <Dropdown
          label={intl.formatMessage(messages.channel)}
          options={options}
          value={channel}
          onChange={handleChange}
        />
        <div className="mt4 flex items-center">
          <Button size="small" onClick={handleSave}>
            <FormattedMessage id="store/my-account.contact-info.save" />
          </Button>
          {saved && (
            <span className="ml4 c-success t-small">
              <FormattedMessage id="store/my-account.contact-info.saved" />
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Page rendered at /account#/contact-info. ContentWrapper (vtex.my-account-commons)
 * draws the same header and layout as the native My Account pages.
 */
function ContactInfo() {
  return (
    <ContentWrapper
      namespace="vtex-account__contact-info"
      titleId={messages.title.id}
    >
      {() => <ContactInfoContent />}
    </ContentWrapper>
  )
}

export default ContactInfo
