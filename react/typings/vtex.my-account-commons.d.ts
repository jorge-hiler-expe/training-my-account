declare module 'vtex.my-account-commons' {
  import type { ComponentType, ReactNode } from 'react'

  interface ContentWrapperProps {
    namespace: string
    titleId: string
    backButton?: { titleId: string; path: string }
    headerContent?: ReactNode
    children: () => ReactNode
  }

  export const ContentWrapper: ComponentType<ContentWrapperProps>
}

declare module 'vtex.my-account-commons/Router' {
  export { Route, Link, Switch, Redirect } from 'react-router-dom'
}
