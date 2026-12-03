import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import ProductDetailModal from './components/ProductDetailModal'
import StickyCartBar from './components/StickyCartBar'
import Footer from './components/Footer'
import { CartProvider } from './lib/cart'
import { normalizePath, RouterProvider, useRouter } from './lib/router'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import CheckoutPage from './pages/CheckoutPage'

interface AppProps {
  path?: string
}

function AppShell() {
  const { path } = useRouter()

  let page = <HomePage />
  if (path === '/shop') {
    page = <ShopPage />
  } else if (path === '/checkout') {
    page = <CheckoutPage />
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] btn-gold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">{page}</main>
      <Footer />
      <StickyCartBar />
      <CartDrawer />
      <ProductDetailModal />
    </>
  )
}

export default function App({ path = '/' }: AppProps) {
  return (
    <RouterProvider initialPath={normalizePath(path)}>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </RouterProvider>
  )
}
