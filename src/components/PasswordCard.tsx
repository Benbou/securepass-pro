import { useState } from 'react'
import { 
  Eye, 
  EyeOff, 
  Copy, 
  Star, 
  MoreHorizontal, 
  ExternalLink,
  Pencil,
  Trash2,
  Globe
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import type { Password } from '@/types'
import toast from 'react-hot-toast'

interface PasswordCardProps {
  password: Password
  onEdit: (password: Password) => void
  onDelete: (id: string) => void
  onToggleFavorite: (id: string, currentFavorite: boolean | string | number) => void
}

export function PasswordCard({ password, onEdit, onDelete, onToggleFavorite }: PasswordCardProps) {
  const [showPassword, setShowPassword] = useState(false)
  const isFavorite = Number(password.favorite) > 0

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success(`${type} copied to clipboard`)
    } catch {
      toast.error('Failed to copy')
    }
  }

  const getFaviconUrl = (website: string | undefined) => {
    if (!website) return null
    try {
      const url = new URL(website.startsWith('http') ? website : `https://${website}`)
      return `https://www.google.com/s2/favicons?domain=${url.hostname}&sz=64`
    } catch {
      return null
    }
  }

  const faviconUrl = getFaviconUrl(password.website)

  return (
    <div className="group p-4 rounded-xl border border-border bg-card hover:border-border/80 hover:shadow-md transition-all duration-200 animate-fade-in">
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
          {faviconUrl ? (
            <img 
              src={faviconUrl} 
              alt="" 
              className="w-6 h-6"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
                ;(e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden')
              }}
            />
          ) : null}
          <Globe className={cn("w-5 h-5 text-muted-foreground", faviconUrl && "hidden")} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium truncate">{password.title}</h3>
            {isFavorite && (
              <Star className="w-3.5 h-3.5 fill-foreground text-foreground flex-shrink-0" />
            )}
          </div>
          <p className="text-sm text-muted-foreground truncate">{password.username}</p>
          
          {/* Password field */}
          <div className="flex items-center gap-2 mt-3">
            <code className="flex-1 text-sm font-mono bg-muted px-2 py-1 rounded truncate">
              {showPassword ? password.password : '••••••••••••'}
            </code>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 flex-shrink-0"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 flex-shrink-0"
              onClick={() => copyToClipboard(password.password, 'Password')}
            >
              <Copy className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Actions */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => copyToClipboard(password.username, 'Username')}>
              <Copy className="w-4 h-4 mr-2" />
              Copy Username
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => copyToClipboard(password.password, 'Password')}>
              <Copy className="w-4 h-4 mr-2" />
              Copy Password
            </DropdownMenuItem>
            {password.website && (
              <DropdownMenuItem 
                onClick={() => window.open(
                  password.website?.startsWith('http') ? password.website : `https://${password.website}`,
                  '_blank'
                )}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open Website
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onToggleFavorite(password.id, password.favorite)}>
              <Star className={cn("w-4 h-4 mr-2", isFavorite && "fill-current")} />
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit(password)}>
              <Pencil className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => onDelete(password.id)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
