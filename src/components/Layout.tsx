import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, BookOpen, Instagram, Twitter, Facebook } from 'lucide-react'
import Sheet from './ui/Sheet'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/team', label: 'Meet the Team' },
  { to: '/volumes', label: 'Volumes' },
  { to: '/reviews', label: 'Reviews & Spotlights' },
]

function Navbar() {
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#4A1D88] flex items-center justify-center">
              <BookOpen size={16} className="text-white" />
            </div>
            <span className="font-heading font-bold text-[#4A1D88] text-lg hidden sm:block">
              The Nonsense Realm
            </span>
          </NavLink>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 font-body text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#1CA3C4]' : 'text-[#1E293B] hover:text-[#1CA3C4]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#1CA3C4] rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setSheetOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 text-[#1E293B] transition-colors"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
        <nav className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setSheetOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-lg font-body text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#e8f8fc] text-[#1CA3C4]'
                    : 'text-[#1E293B] hover:bg-gray-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </Sheet>
    </>
  )
}

function Footer() {
  return (
    <footer className="bg-[#4A1D88] text-white/80 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
              <BookOpen size={18} className="text-white" />
            </div>
            <div>
              <p className="font-heading text-white font-semibold text-lg leading-tight">The Nonsense Realm</p>
              <p className="text-xs text-white/50">A Digital Fantasy Magazine</p>
            </div>
          </div>
          <p className="font-body text-sm text-white/50 text-center">© 2024 The Nonsense Realm. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Instagram" className="text-white/50 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" aria-label="Twitter" className="text-white/50 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" aria-label="Facebook" className="text-white/50 hover:text-white transition-colors"><Facebook size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export default function Layout() {
  const location = useLocation()
  return (
    <div className="min-h-screen bg-[#F8F7FA] flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
    </div>
  )
}
