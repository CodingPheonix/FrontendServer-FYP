
import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
 
// Same look as before for the desktop links
const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative py-1 text-md font-medium transition-colors duration-200 ${isActive
    ? 'text-green-600 after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-green-600'
    : 'text-white hover:text-green-600'
  }`
 
// Links inside the phone menu
const drawerLink = ({ isActive }: { isActive: boolean }) =>
  `block px-6 py-3 text-lg font-medium transition-colors duration-200 ${isActive
    ? 'text-green-600'
    : 'text-white hover:text-green-600'
  }`
 
const Navbar = () => {
  const [open, setOpen] = useState(false)
  const { user, isLoading, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    setOpen(false)
    await logout()
    navigate('/login')
  }
 
  // lock page scroll while the phone menu is open, close it with the Escape key
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])
 
  const close = () => setOpen(false)
 
  return (
    <>
      <nav className="fixed top-0 md:top-1 left-0 right-0 mx-auto
        w-full md:w-[60%] px-4 md:px-6 py-1
        flex justify-between items-center
        bg-[#001c12]
        rounded-none md:rounded-full z-50">
 
        {/* Left: hamburger (phone only) + logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="md:hidden grid h-10 w-10 place-items-center rounded-full text-white
                       hover:text-green-600 transition-colors duration-200"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
 
          {/* Logo / Website Name */}
          <NavLink to="/" className="flex items-center">
            <img
              src="/imagelogo.png"
              alt="Flora"
              className="h-10 w-auto rounded-3xl"
            />
          </NavLink>
        </div>
 
        {/* Navigation Links (desktop only) */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8">
          <NavLink to="/" className={desktopLink}>Home</NavLink>
          <NavLink to="/store" className={desktopLink}>Store</NavLink>
          <NavLink to="/plantscan" className={desktopLink}>PlantScan</NavLink>
        </div>
 
        {/* Right Side */}
        <div className="flex items-center gap-4 md:gap-6">
          {!isLoading && (
            user ? (
              <>
                <span className="hidden md:block text-sm font-medium text-white/90 truncate max-w-[140px]">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 md:px-5 py-1 rounded-3xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors duration-200 cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Login (desktop only; on phone it is inside the menu) */}
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `hidden md:block font-medium transition-colors duration-200 ${isActive
                      ? 'text-green-600'
                      : 'text-white hover:text-green-600'
                    }`
                  }
                >
                  Login
                </NavLink>

                {/* Signup */}
                <NavLink
                  to="/signup"
                  className="px-4 md:px-5 py-1 rounded-3xl bg-[#42d369] text-white font-medium hover:bg-green-700 transition-colors duration-200"
                >
                  Signup
                </NavLink>
              </>
            )
          )}
        </div>
      </nav>
 
      {/* Phone menu: dark backdrop + panel that slides in from the left */}
      <div
        onClick={close}
        aria-hidden="true"
        className={`md:hidden fixed inset-0 z-[55] bg-black/60 transition-opacity duration-300
          ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      />
      <aside
        aria-label="Menu"
        className={`md:hidden fixed top-0 left-0 z-[60] h-screen w-64 bg-[#001c12]
          transition-transform duration-300 ease-out
          ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-4 py-1">
          <NavLink to="/" onClick={close} className="flex items-center">
            <img src="/imagelogo.png" alt="Flora" className="h-10 w-auto rounded-3xl" />
          </NavLink>
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center rounded-full text-white hover:text-green-600"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
 
        <nav className="mt-4 flex flex-col">
          <NavLink to="/" onClick={close} className={drawerLink}>Home</NavLink>
          <NavLink to="/store" onClick={close} className={drawerLink}>Store</NavLink>
          <NavLink to="/plantscan" onClick={close} className={drawerLink}>PlantScan</NavLink>
          {!isLoading && (
            user ? (
              <>
                <span className="px-6 pt-4 pb-1 text-sm font-medium text-[#42d369] truncate">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-left px-6 py-3 text-lg font-medium text-white hover:text-green-600 transition-colors duration-200 cursor-pointer"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink to="/login" onClick={close} className={drawerLink}>Login</NavLink>
            )
          )}
        </nav>
      </aside>
    </>
  )
}
 
export default Navbar
 