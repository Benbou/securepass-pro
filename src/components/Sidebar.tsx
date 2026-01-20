import { 
  Shield, 
  Key, 
  Star, 
  Briefcase, 
  Share2, 
  CreditCard, 
  ShoppingBag, 
  Play,
  FolderOpen,
  Settings,
  LogOut,
  Chrome
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { BlinkUser } from '@blinkdotnew/sdk'

interface SidebarProps {
  user: BlinkUser
  activeCategory: string
  onCategoryChange: (category: string) => void
  onLogout: () => void
  passwordCounts: Record<string, number>
}

const CATEGORIES = [
  { id: 'all', label: 'All Passwords', icon: Key },
  { id: 'favorites', label: 'Favorites', icon: Star },
  { id: 'work', label: 'Work', icon: Briefcase },
  { id: 'social', label: 'Social Media', icon: Share2 },
  { id: 'finance', label: 'Finance', icon: CreditCard },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
  { id: 'entertainment', label: 'Entertainment', icon: Play },
  { id: 'general', label: 'General', icon: FolderOpen },
]

export function Sidebar({ 
  user, 
  activeCategory, 
  onCategoryChange, 
  onLogout,
  passwordCounts 
}: SidebarProps) {
  return (
    <aside className="w-64 h-screen flex flex-col border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="h-16 px-4 flex items-center gap-2 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-sidebar-foreground flex items-center justify-center">
          <Shield className="w-5 h-5 text-sidebar" />
        </div>
        <span className="font-semibold">SecurePass Pro</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {CATEGORIES.map((category) => {
          const count = category.id === 'all' 
            ? Object.values(passwordCounts).reduce((a, b) => a + b, 0)
            : category.id === 'favorites'
            ? passwordCounts.favorites || 0
            : passwordCounts[category.id] || 0

          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                activeCategory === category.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <category.icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1 text-left truncate">{category.label}</span>
              {count > 0 && (
                <span className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full",
                  activeCategory === category.id
                    ? "bg-sidebar-foreground/10"
                    : "bg-sidebar-accent text-sidebar-foreground/50"
                )}>
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Chrome Extension */}
      <div className="p-3 border-t border-sidebar-border">
        <div className="p-3 rounded-lg bg-sidebar-accent/50">
          <div className="flex items-center gap-2 mb-2">
            <Chrome className="w-4 h-4" />
            <span className="text-sm font-medium">Chrome Extension</span>
          </div>
          <p className="text-xs text-sidebar-foreground/60 mb-2">
            Auto-fill passwords seamlessly in your browser.
          </p>
          <Button size="sm" variant="secondary" className="w-full text-xs">
            Get Extension
          </Button>
        </div>
      </div>

      {/* User */}
      <div className="p-3 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-sm font-medium">
              {user.displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {user.displayName || 'User'}
            </p>
            <p className="text-xs text-sidebar-foreground/50 truncate">
              {user.email}
            </p>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Settings className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </aside>
  )
}
