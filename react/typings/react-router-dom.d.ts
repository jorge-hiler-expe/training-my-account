// Minimal types: vtex.my-account-commons/Router re-exports react-router-dom v4/v5.
declare module 'react-router-dom' {
  import type { ComponentType } from 'react'

  export const Route: ComponentType<{
    path: string
    exact?: boolean
    component: ComponentType
  }>
  export const Link: ComponentType<{ to: string; className?: string }>
  export const Switch: ComponentType
  export const Redirect: ComponentType<{ to: string }>
}
