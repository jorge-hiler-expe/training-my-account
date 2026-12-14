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
