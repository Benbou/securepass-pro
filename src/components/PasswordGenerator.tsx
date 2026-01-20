import { useState, useEffect, useCallback } from 'react'
import { RefreshCw, Copy, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

interface PasswordGeneratorProps {
  onGenerate?: (password: string) => void
  initialPassword?: string
}

export function PasswordGenerator({ onGenerate, initialPassword }: PasswordGeneratorProps) {
  const [password, setPassword] = useState(initialPassword || '')
  const [length, setLength] = useState(16)
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  })
  const [copied, setCopied] = useState(false)

  const generatePassword = useCallback(() => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowercase = 'abcdefghijklmnopqrstuvwxyz'
    const numbers = '0123456789'
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'

    let chars = ''
    if (options.uppercase) chars += uppercase
    if (options.lowercase) chars += lowercase
    if (options.numbers) chars += numbers
    if (options.symbols) chars += symbols

    if (!chars) {
      chars = lowercase
    }

    let result = ''
    const array = new Uint32Array(length)
    crypto.getRandomValues(array)
    for (let i = 0; i < length; i++) {
      result += chars[array[i] % chars.length]
    }

    setPassword(result)
    onGenerate?.(result)
    return result
  }, [length, options, onGenerate])

  useEffect(() => {
    if (!initialPassword) {
      generatePassword()
    }
  }, [])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      toast.success('Password copied!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy')
    }
  }

  const getStrength = () => {
    let score = 0
    if (length >= 12) score++
    if (length >= 16) score++
    if (options.uppercase && options.lowercase) score++
    if (options.numbers) score++
    if (options.symbols) score++
    
    if (score <= 2) return { label: 'Weak', color: 'bg-red-500', width: '25%' }
    if (score === 3) return { label: 'Fair', color: 'bg-amber-500', width: '50%' }
    if (score === 4) return { label: 'Good', color: 'bg-emerald-500', width: '75%' }
    return { label: 'Strong', color: 'bg-emerald-600', width: '100%' }
  }

  const strength = getStrength()

  return (
    <div className="space-y-4">
      {/* Generated Password */}
      <div className="relative">
        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg border border-border">
          <code className="flex-1 font-mono text-sm break-all select-all">
            {password}
          </code>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0"
            onClick={copyToClipboard}
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0"
            onClick={generatePassword}
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Strength Indicator */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Password Strength</span>
          <span className={cn(
            "font-medium",
            strength.label === 'Weak' && "text-red-500",
            strength.label === 'Fair' && "text-amber-500",
            strength.label === 'Good' && "text-emerald-500",
            strength.label === 'Strong' && "text-emerald-600",
          )}>
            {strength.label}
          </span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className={cn("h-full transition-all duration-300", strength.color)}
            style={{ width: strength.width }}
          />
        </div>
      </div>

      {/* Length Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-sm">Length</Label>
          <span className="text-sm font-mono text-muted-foreground">{length}</span>
        </div>
        <Slider
          value={[length]}
          onValueChange={([value]) => {
            setLength(value)
            setTimeout(generatePassword, 0)
          }}
          min={8}
          max={32}
          step={1}
          className="w-full"
        />
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <Label htmlFor="uppercase" className="text-sm cursor-pointer">
            Uppercase (A-Z)
          </Label>
          <Switch
            id="uppercase"
            checked={options.uppercase}
            onCheckedChange={(checked) => {
              setOptions((prev) => ({ ...prev, uppercase: checked }))
              setTimeout(generatePassword, 0)
            }}
          />
        </div>
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <Label htmlFor="lowercase" className="text-sm cursor-pointer">
            Lowercase (a-z)
          </Label>
          <Switch
            id="lowercase"
            checked={options.lowercase}
            onCheckedChange={(checked) => {
              setOptions((prev) => ({ ...prev, lowercase: checked }))
              setTimeout(generatePassword, 0)
            }}
          />
        </div>
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <Label htmlFor="numbers" className="text-sm cursor-pointer">
            Numbers (0-9)
          </Label>
          <Switch
            id="numbers"
            checked={options.numbers}
            onCheckedChange={(checked) => {
              setOptions((prev) => ({ ...prev, numbers: checked }))
              setTimeout(generatePassword, 0)
            }}
          />
        </div>
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <Label htmlFor="symbols" className="text-sm cursor-pointer">
            Symbols (!@#$)
          </Label>
          <Switch
            id="symbols"
            checked={options.symbols}
            onCheckedChange={(checked) => {
              setOptions((prev) => ({ ...prev, symbols: checked }))
              setTimeout(generatePassword, 0)
            }}
          />
        </div>
      </div>

      {/* Generate Button */}
      <Button onClick={generatePassword} className="w-full gap-2">
        <RefreshCw className="w-4 h-4" />
        Generate New Password
      </Button>
    </div>
  )
}
