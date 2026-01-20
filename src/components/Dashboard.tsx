import { useState, useMemo } from 'react'
import { Plus, Search, Grid3X3, List, Wand2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Sidebar } from './Sidebar'
import { PasswordCard } from './PasswordCard'
import { PasswordDialog } from './PasswordDialog'
import { PasswordGenerator } from './PasswordGenerator'
import { ChromeExtensionGuide } from './ChromeExtensionGuide'
import { Empty } from '@/components/ui/empty'
import { Spinner } from '@/components/ui/spinner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { usePasswords } from '@/hooks/usePasswords'
import type { BlinkUser } from '@blinkdotnew/sdk'
import type { Password, PasswordFormData } from '@/types'

interface DashboardProps {
  user: BlinkUser
  onLogout: () => void
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const { passwords, loading, addPassword, updatePassword, deletePassword, toggleFavorite } = usePasswords(user.id)
  
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [generatorOpen, setGeneratorOpen] = useState(false)
  const [chromeGuideOpen, setChromeGuideOpen] = useState(false)
  const [editingPassword, setEditingPassword] = useState<Password | null>(null)
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

  // Calculate counts for sidebar
  const passwordCounts = useMemo(() => {
    const counts: Record<string, number> = { favorites: 0 }
    passwords.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1
      if (Number(p.favorite) > 0) {
        counts.favorites++
      }
    })
    return counts
  }, [passwords])

  // Filter passwords
  const filteredPasswords = useMemo(() => {
    let filtered = [...passwords]

    // Filter by category
    if (activeCategory === 'favorites') {
      filtered = filtered.filter((p) => Number(p.favorite) > 0)
    } else if (activeCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === activeCategory)
    }

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.username.toLowerCase().includes(query) ||
          p.website?.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [passwords, activeCategory, searchQuery])

  const handleSavePassword = async (data: PasswordFormData) => {
    if (editingPassword) {
      await updatePassword(editingPassword.id, data)
    } else {
      await addPassword(data)
    }
    setEditingPassword(null)
  }

  const handleEdit = (password: Password) => {
    setEditingPassword(password)
    setDialogOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (deleteConfirmId) {
      await deletePassword(deleteConfirmId)
      setDeleteConfirmId(null)
    }
  }

  const handleOpenDialog = () => {
    setEditingPassword(null)
    setDialogOpen(true)
  }

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      all: 'All Passwords',
      favorites: 'Favorites',
      work: 'Work',
      social: 'Social Media',
      finance: 'Finance',
      shopping: 'Shopping',
      entertainment: 'Entertainment',
      general: 'General',
    }
    return labels[category] || 'Passwords'
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        user={user}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onLogout={onLogout}
        passwordCounts={passwordCounts}
      />

      {/* Main Content */}
      <main className="flex-1 h-screen flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 px-6 flex items-center justify-between border-b border-border bg-card">
          <h1 className="text-xl font-semibold">{getCategoryLabel(activeCategory)}</h1>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => setGeneratorOpen(true)}
            >
              <Wand2 className="w-4 h-4" />
              Generator
            </Button>
            <Button size="sm" className="gap-2" onClick={handleOpenDialog}>
              <Plus className="w-4 h-4" />
              Add Password
            </Button>
          </div>
        </header>

        {/* Toolbar */}
        <div className="px-6 py-4 flex items-center gap-4 border-b border-border bg-card/50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search passwords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-1 border border-border rounded-lg p-1">
            <Button
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'secondary' : 'ghost'}
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewMode('list')}
            >
              <List className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Spinner size="lg" />
            </div>
          ) : filteredPasswords.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <Empty
                title={searchQuery ? 'No results found' : 'No passwords yet'}
                description={
                  searchQuery
                    ? 'Try adjusting your search terms'
                    : 'Add your first password to get started'
                }
              />
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                  : 'space-y-3'
              }
            >
              {filteredPasswords.map((password) => (
                <PasswordCard
                  key={password.id}
                  password={password}
                  onEdit={handleEdit}
                  onDelete={(id) => setDeleteConfirmId(id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Password Dialog */}
      <PasswordDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        password={editingPassword}
        onSave={handleSavePassword}
      />

      {/* Generator Dialog */}
      <Dialog open={generatorOpen} onOpenChange={setGeneratorOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wand2 className="w-5 h-5" />
              Password Generator
            </DialogTitle>
          </DialogHeader>
          <PasswordGenerator />
        </DialogContent>
      </Dialog>

      {/* Chrome Extension Guide */}
      <ChromeExtensionGuide open={chromeGuideOpen} onOpenChange={setChromeGuideOpen} />

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteConfirmId} onOpenChange={() => setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Password?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The password will be permanently deleted
              from your vault.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
