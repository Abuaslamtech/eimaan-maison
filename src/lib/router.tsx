import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

export function normalizePath(p: string): string {
  if (!p) return '/'
  const withoutQueryOrHash = p.split(/[?#]/)[0] || '/'
  if (withoutQueryOrHash.length > 1 && withoutQueryOrHash.endsWith('/')) {
    return withoutQueryOrHash.slice(0, -1)
  }
  return withoutQueryOrHash
}

interface RouterContextValue {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
})

interface RouterProviderProps {
  initialPath: string
  children: ReactNode
}

export function RouterProvider({ initialPath, children }: RouterProviderProps) {
  const [path, setPath] = useState(() => normalizePath(initialPath))

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback(
    (to: string) => {
      if (typeof window === 'undefined') return

      const [rawPath, hash] = to.split('#')
      const targetPath = normalizePath(rawPath || path)

      if (targetPath !== path) {
        window.history.pushState(null, '', to)
        setPath(targetPath)
        if (hash) {
          window.requestAnimationFrame(() => {
            document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
          })
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' })
        }
        return
      }

      if (hash) {
        if (window.location.hash !== `#${hash}`) {
          window.history.pushState(null, '', to)
        }
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        if (window.location.pathname !== targetPath || window.location.hash) {
          window.history.pushState(null, '', targetPath)
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [path]
  )

  const value = useMemo(() => ({ path, navigate }), [path, navigate])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
}

export function Link({ to, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useRouter()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return
    }
    e.preventDefault()
    navigate(to)
  }

  return <a href={to} target={target} onClick={handleClick} {...rest} />
}
