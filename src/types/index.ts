export interface Password {
  id: string
  userId: string
  title: string
  username: string
  password: string
  website?: string
  category: string
  notes?: string
  favorite: boolean | string | number
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  userId: string
  name: string
  icon: string
  color: string
  createdAt: string
}

export interface PasswordFormData {
  title: string
  username: string
  password: string
  website?: string
  category: string
  notes?: string
}
