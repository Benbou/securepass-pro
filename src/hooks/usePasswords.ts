import { useState, useEffect, useCallback } from 'react'
import { blink } from '@/lib/blink'
import type { Password, PasswordFormData } from '@/types'
import toast from 'react-hot-toast'

export function usePasswords(userId: string | undefined) {
  const [passwords, setPasswords] = useState<Password[]>([])
  const [loading, setLoading] = useState(true)

  const fetchPasswords = useCallback(async () => {
    if (!userId) return
    try {
      setLoading(true)
      const data = await blink.db.passwords.list({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      })
      setPasswords(data as Password[])
    } catch (error) {
      console.error('Failed to fetch passwords:', error)
      toast.error('Failed to load passwords')
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchPasswords()
  }, [fetchPasswords])

  const addPassword = async (data: PasswordFormData) => {
    if (!userId) return
    try {
      const newPassword = await blink.db.passwords.create({
        ...data,
        userId,
        favorite: 0,
      })
      setPasswords((prev) => [newPassword as Password, ...prev])
      toast.success('Password saved securely')
      return newPassword
    } catch (error) {
      console.error('Failed to add password:', error)
      toast.error('Failed to save password')
      throw error
    }
  }

  const updatePassword = async (id: string, data: Partial<PasswordFormData>) => {
    try {
      const updated = await blink.db.passwords.update(id, {
        ...data,
        updatedAt: new Date().toISOString(),
      })
      setPasswords((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updated } as Password : p))
      )
      toast.success('Password updated')
      return updated
    } catch (error) {
      console.error('Failed to update password:', error)
      toast.error('Failed to update password')
      throw error
    }
  }

  const deletePassword = async (id: string) => {
    try {
      await blink.db.passwords.delete(id)
      setPasswords((prev) => prev.filter((p) => p.id !== id))
      toast.success('Password deleted')
    } catch (error) {
      console.error('Failed to delete password:', error)
      toast.error('Failed to delete password')
      throw error
    }
  }

  const toggleFavorite = async (id: string, currentFavorite: boolean | string | number) => {
    const isFavorite = Number(currentFavorite) > 0
    try {
      await blink.db.passwords.update(id, {
        favorite: isFavorite ? 0 : 1,
      })
      setPasswords((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, favorite: isFavorite ? 0 : 1 } : p
        )
      )
    } catch (error) {
      console.error('Failed to toggle favorite:', error)
      toast.error('Failed to update favorite')
    }
  }

  return {
    passwords,
    loading,
    addPassword,
    updatePassword,
    deletePassword,
    toggleFavorite,
    refetch: fetchPasswords,
  }
}
