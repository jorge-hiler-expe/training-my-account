# training-my-account (session 6)

Extends VTEX My Account from our own app, without touching the theme.

| Block | What it does |
| --- | --- |
| `my-account-link.contact-info` | Adds "Mis datos de contacto" to the My Account menu |
| `my-account-page.contact-info` | Page at `/account#/contact-info`: profile data (GraphQL `profile` of `vtex.store-graphql`) and a preferred contact channel |
| `my-orders-extra-actions.order-help` | "Copiar n.º de pedido" button in each order of My Orders |

The blocks are plugged into My Account by `store/plugins.json`: installing or linking the app is enough.

```powershell
vtex whoami
```

```powershell
vtex link
```

Open `https://{workspace}--{account}.myvtex.com/account#/contact-info` logged in as a shopper.

## Workshop S7: "Mis regalos"

Starting point for the session 7 workshop (block 6). Look for the `WORKSHOP · Bloque 6` comments.

| File | What is added |
| --- | --- |
| `react/components/GiftList/index.tsx` | The "Mis regalos" page. |
| `react/ContactInfoLink.tsx` | One more link (`/gifts`). |
| `react/ContactInfoPage.tsx` | One more route (`/gifts`). |
| `messages/*.json` | `store/my-account.gifts.*` in `es`, `en`, `pt` and `context` (pure JSON: no comments there). |

`store/plugins.json` does not change.

## App settings

`manifest.json` declares a `settingsSchema` (`"access": "public"`) with basic options:

| Setting | Default | Effect |
| --- | --- | --- |
| `showContactInfo` | `true` | Link and page "Mis datos de contacto" (`/account#/contact-info`) |
| `showGifts` | `true` | Link and page "Mis regalos" (`/account#/gifts`) |
| `giftOrdersToCheck` | `10` | Recent orders checked by "Mis regalos" (1 to 30) |
| `showOrderHelp` | `true` | "Copiar n.º de pedido" button in My Orders |

They are edited in the Admin (Apps › training-my-account › Settings, in the workspace) and read in
React with `useAppSettings()` (`react/shared/useAppSettings.ts`), a `publicSettingsForApp` query of
`vtex.apps-graphql`. Public settings reach the browser: never put keys or tokens there.
