import { useQuery } from 'react-apollo'

import AppSettingsQuery from '../graphql/appSettings.gql'

// Same fields and defaults as settingsSchema in manifest.json
export interface AppSettings {
  showContactInfo: boolean
  showGifts: boolean
  giftOrdersToCheck: number
  showOrderHelp: boolean
}

export const DEFAULT_SETTINGS: AppSettings = {
  showContactInfo: true,
  showGifts: true,
  giftOrdersToCheck: 10,
  showOrderHelp: true,
}

interface QueryData {
  // The settings saved in the Admin, as a JSON string (null if never saved)
  publicSettingsForApp: { message: string | null } | null
}

// "experimentality.training-my-account@0.0.1" -> app "experimentality.training-my-account", version "0.x".
// Read from the build, so it keeps working when the vendor changes.
const [APP_NAME, APP_VERSION = '0.0.0'] = (process.env.VTEX_APP_ID ?? '').split('@')
const VARIABLES = { app: APP_NAME, version: `${APP_VERSION.split('.')[0]}.x` }

function parseSettings(message: string | null | undefined): Partial<AppSettings> {
  if (!message) return {}

  try {
    return JSON.parse(message)
  } catch (error) {
    console.error('[training-my-account] invalid app settings', error)

    return {}
  }
}

/**
 * Settings of the app, merged over the defaults. While loading (or if the query
 * fails) it returns the defaults, so the pages never break because of settings.
 */
export function useAppSettings(): { settings: AppSettings; loading: boolean } {
  const { data, loading } = useQuery<QueryData>(AppSettingsQuery, {
    variables: VARIABLES,
    ssr: false,
  })

  const saved = parseSettings(data?.publicSettingsForApp?.message)
  const limit = Number(saved.giftOrdersToCheck ?? DEFAULT_SETTINGS.giftOrdersToCheck)

  return {
    loading,
    settings: {
      ...DEFAULT_SETTINGS,
      ...saved,
      // Keep the number inside the range of the schema even if the value is odd
      giftOrdersToCheck: Math.min(30, Math.max(1, Math.round(limit) || 10)),
    },
  }
}
