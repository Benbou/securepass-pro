import { Chrome, Download, Settings, Key, CheckCircle } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface ChromeExtensionGuideProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const steps = [
  {
    icon: Download,
    title: 'Download Extension',
    description: 'Install the SecurePass Pro extension from the Chrome Web Store.',
  },
  {
    icon: Settings,
    title: 'Configure Settings',
    description: 'Sign in with your SecurePass Pro account to sync your passwords.',
  },
  {
    icon: Key,
    title: 'Auto-fill Passwords',
    description: 'Click the extension icon or use keyboard shortcuts to auto-fill credentials.',
  },
  {
    icon: CheckCircle,
    title: 'Secure & Sync',
    description: 'All passwords sync securely across your devices in real-time.',
  },
]

export function ChromeExtensionGuide({ open, onOpenChange }: ChromeExtensionGuideProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Chrome className="w-5 h-5" />
            Chrome Auto-fill Extension
          </DialogTitle>
          <DialogDescription>
            Enable seamless password auto-fill in your browser
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {steps.map((step, index) => (
            <div key={step.title} className="flex gap-4 p-4 rounded-lg bg-muted/50">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-muted-foreground">
                    Step {index + 1}
                  </span>
                </div>
                <h4 className="font-medium mb-1">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-lg border border-border bg-card">
          <h4 className="font-medium mb-2">Keyboard Shortcuts</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Open extension</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">
                Ctrl + Shift + P
              </kbd>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Auto-fill credentials</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">
                Ctrl + Shift + L
              </kbd>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Generate password</span>
              <kbd className="px-2 py-1 bg-muted rounded text-xs font-mono">
                Ctrl + Shift + G
              </kbd>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            Close
          </Button>
          <Button className="flex-1 gap-2">
            <Chrome className="w-4 h-4" />
            Get Extension
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
