import { Outlet, Link, useLocation } from "react-router-dom"
import { useAuth } from "../../core/auth/AuthContext"
import { useThemeStore } from "../../core/theme/themeStore"
import { useUIStore } from "../../core/store/uiStore"

import {
  LayoutDashboard,
  CalendarDays,
  UserCog,
  Users,
  Scissors,
  Package,
  Store,
  Shield,
  Moon,
  Sun,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  User,
  KeyRound,
  Gift,
  BarChart3
} from "lucide-react"

import { useState, useRef, useEffect } from "react"
import TrialWarningCard from "../ui/TrialWarningCard"

export default function MainLayout() {

  const { logout, user } = useAuth()
  const location = useLocation()

  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  const {
    sidebarOpen,
    collapsed,
    toggleSidebar,
    toggleCollapsed,
    closeSidebar,
  } = useUIStore()

  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {

    function handleClickOutside(event: MouseEvent) {

      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }

    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }

  }, [])

  function navClass(path: string) {

    const active = location.pathname === path

    return `
      flex items-center gap-3 px-3 py-2 rounded-lg transition text-sm
      ${active
        ? "bg-black text-white dark:bg-zinc-200 dark:text-black"
        : "hover:bg-gray-200 dark:hover:bg-zinc-800"
      }
    `

  }

  const sidebarWidth = collapsed ? "w-20" : "w-64"

  const avatarLetter = user?.email?.charAt(0).toUpperCase()

  return (

    <div className="flex h-screen bg-gray-100 dark:bg-zinc-950 transition-colors">

      {/* Overlay Mobile */}

      {sidebarOpen && (

        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={closeSidebar}
        />

      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed md:relative z-50 h-full bg-white dark:bg-zinc-900
          border-r border-gray-200 dark:border-zinc-800
          shadow-sm p-4
          transition-all duration-300
          ${sidebarWidth}
          ${sidebarOpen ? "left-0" : "-left-full"} md:left-0
        `}
      >

        {/* Header Sidebar */}

        <div className="flex items-center justify-between mb-4">

          <div className="flex items-center justify-center flex-1">

            {!collapsed ? (

              <img
                src="/logo.png"
                alt="BarbaAgenda"
                className="h-16 w-auto object-contain"
              />

            ) : (

              <img
                src="/logo-pequena.png"
                alt="BarbaAgenda"
                className="h-8 w-8 object-contain"
              />

            )}

          </div>

          <div className="flex items-center gap-2">

            <button
              onClick={toggleCollapsed}
              className="hidden md:block text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
            >
              {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>

            <button
              onClick={closeSidebar}
              className="md:hidden text-gray-600 dark:text-zinc-400"
            >
              <X size={20} />
            </button>

          </div>

        </div>

        {/* NAV */}

        <nav className="flex flex-col gap-2 text-gray-700 dark:text-zinc-300">

          <Link to="/" className={navClass("/")}>
            <LayoutDashboard size={20} />
            {!collapsed && "Dashboard"}
          </Link>

          <Link to="/agendamentos" className={navClass("/agendamentos")}>
            <CalendarDays size={20} />
            {!collapsed && "Agenda"}
          </Link>

          <Link to="/funcionarios" className={navClass("/funcionarios")}>
            <UserCog size={20} />
            {!collapsed && "Funcionários"}
          </Link>

          <Link to="/clientes" className={navClass("/clientes")}>
            <Users size={20} />
            {!collapsed && "Clientes"}
          </Link>

          <Link to="/servicos" className={navClass("/servicos")}>
            <Scissors size={20} />
            {!collapsed && "Serviços"}
          </Link>

          <Link to="/estoque" className={navClass("/estoque")}>
            <Package size={20} />
            {!collapsed && "Estoque"}
          </Link>

          <Link to="/fidelidade" className={navClass("/fidelidade")}>
            <Gift size={20} />
            {!collapsed && "Fidelidade"}
          </Link>
          
          <Link to="/relatorios" className={navClass("/relatorios")}>
            <BarChart3 size={20} />
            {!collapsed && "Relatórios"}
          </Link>

          {user?.role === "administrador" && (
            <Link to="/usuarios" className={navClass("/usuarios")}>
              <Shield size={20} />
              {!collapsed && "Usuários"}
            </Link>
          )}

        </nav>

      </aside>

      {/* Área Principal */}

      <div className="flex-1 flex flex-col">

        {/* HEADER */}

        <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800 px-6 py-4 flex items-center justify-between">

          <button
            onClick={toggleSidebar}
            className="md:hidden text-gray-700 dark:text-zinc-200"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-4 ml-auto">

            <div className="hidden sm:flex flex-col text-right">

              <span className="text-sm font-medium text-gray-800 dark:text-zinc-200">
                {user?.email}
              </span>

            </div>

            {/* Theme Toggle */}

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-200 dark:bg-zinc-800 hover:scale-105 transition"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* User Menu */}

            <div className="relative" ref={menuRef}>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-[#C89B3C] text-white font-semibold hover:scale-105 transition"
              >
                {avatarLetter ?? <User size={18} />}
              </button>

              {menuOpen && (

                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg shadow-lg overflow-hidden z-50">

                  <Link
                    to="/perfil"
                    className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-zinc-800"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Store size={16} />
                    Perfil
                  </Link>

                  <Link
                    to="/assinatura"
                    className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-zinc-800"
                    onClick={() => setMenuOpen(false)}
                  >
                    <CreditCard size={16} />
                    Assinatura
                  </Link>

                  <Link
                    to="/trocar-senha"
                    className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-zinc-800"
                    onClick={() => setMenuOpen(false)}
                  >
                    <KeyRound size={16} />
                    Trocar senha
                  </Link>

                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      logout()
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-zinc-800"
                  >
                    <LogOut size={16} />
                    Sair
                  </button>

                </div>

              )}

            </div>

          </div>

        </header>

        {/* CONTENT */}

        <main className="flex-1 p-6 overflow-auto text-gray-800 dark:text-zinc-200">

          <TrialWarningCard />
          <Outlet />

        </main>

      </div>

    </div>

  )

}