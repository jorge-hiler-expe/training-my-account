// WORKSHOP · Bloque 6: "Mis regalos" page, at /account#/gifts.
//
// What goes here:
// - Data: the orders of the logged-in shopper from the VTEX API
//   /api/oms/user/orders and the detail of each order, called from the
//   browser with credentials: 'same-origin'. No custom endpoints.
// - Only orders whose customData has the app sirena-gift with isGift 'true'.
// - For each gift: recipient name, masked recipient email, order number,
//   date and message.
// - Layout: ContentWrapper of vtex.my-account-commons (namespace
//   vtex-account__gifts, title store/my-account.gifts.title).
// - Three states: loading (Spinner of vtex.styleguide), error and empty.
// - Texts: store/my-account.gifts.* in messages/ (es, en, pt and context).

// TODO (WORKSHOP · Bloque 6): render the gift list
function GiftList() {
  return null
}

export default GiftList
