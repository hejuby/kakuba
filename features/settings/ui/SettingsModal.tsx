'use client';

import { Settings } from 'lucide-react';
import { useAppConfigStore } from '../model/store';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Slider } from '@/shared/ui/slider';
import { Button } from '@/shared/ui/button';

export function SettingsModal() {
  const { config, setConfig } = useAppConfigStore();
  const { appearance } = config;

  // Partial update helpers
  const updateAppearance = (updates: Partial<typeof appearance>) => {
    setConfig({
      ...config,
      appearance: { ...appearance, ...updates },
    });
  };

  const updateEditor = (updates: Partial<typeof appearance.editor>) => {
    updateAppearance({
      editor: { ...appearance.editor, ...updates },
    });
  };

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="icon" />}>
        <Settings className="w-4 h-4" />
        <span className="sr-only">Settings</span>
      </DialogTrigger>
      <DialogContent className="sm:max-w-106.25">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Customize your workspace appearance and editor preferences.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Theme Mode */}
          <div className="space-y-3">
            <Label htmlFor="theme-mode">Theme Mode</Label>
            <Select
              value={appearance.mode}
              onValueChange={(value) =>
                updateAppearance({ mode: value as 'light' | 'dark' | 'custom' })
              }
            >
              <SelectTrigger id="theme-mode">
                <SelectValue placeholder="Select a theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light (default)</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Custom Colors (Only visible when mode is 'custom') */}
          {appearance.mode === 'custom' && (
            <div className="space-y-4 rounded-lg border p-4 bg-muted/40">
              <h4 className="text-sm font-medium leading-none">
                Custom Colors
              </h4>
              <div className="grid gap-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="custom-bg">Background</Label>
                  <Input
                    id="custom-bg"
                    type="color"
                    className="w-14 h-8 p-0 border-0 cursor-pointer overflow-hidden rounded-md"
                    value={appearance.editor.customBackground || '#ffffff'}
                    onChange={(e) =>
                      updateEditor({ customBackground: e.target.value })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="custom-text">Text Color</Label>
                  <Input
                    id="custom-text"
                    type="color"
                    className="w-14 h-8 p-0 border-0 cursor-pointer overflow-hidden rounded-md"
                    value={appearance.editor.customTextColor || '#000000'}
                    onChange={(e) =>
                      updateEditor({ customTextColor: e.target.value })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="custom-accent">Accent Color</Label>
                  <Input
                    id="custom-accent"
                    type="color"
                    className="w-14 h-8 p-0 border-0 cursor-pointer overflow-hidden rounded-md"
                    value={appearance.editor.customAccentColor || '#3b82f6'}
                    onChange={(e) =>
                      updateEditor({ customAccentColor: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Editor Font Family */}
          <div className="space-y-3">
            <Label htmlFor="font-family">Editor Font</Label>
            <Select
              value={appearance.editor.fontFamily || 'Inter'}
              onValueChange={(value) =>
                updateEditor({ fontFamily: value as string })
              }
            >
              <SelectTrigger id="font-family">
                <SelectValue placeholder="Select font family" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Inter">Inter</SelectItem>
                <SelectItem value="Roboto Mono">Roboto Mono</SelectItem>
                <SelectItem value="Fira Code">Fira Code</SelectItem>
                <SelectItem value="JetBrains Mono">JetBrains Mono</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Editor Font Size */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label>Font Size</Label>
              <span className="text-sm text-muted-foreground">
                {appearance.editor.fontSize}px
              </span>
            </div>
            <Slider
              value={[appearance.editor.fontSize]}
              min={10}
              max={32}
              step={1}
              onValueChange={(value) =>
                updateEditor({
                  fontSize: Array.isArray(value) ? value[0] : value,
                })
              }
            />
          </div>

          {/* Editor Line Height */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label>Line Height</Label>
              <span className="text-sm text-muted-foreground">
                {appearance.editor.lineHeight}
              </span>
            </div>
            <Slider
              value={[appearance.editor.lineHeight]}
              min={1.0}
              max={2.5}
              step={0.1}
              onValueChange={(value) =>
                updateEditor({
                  lineHeight: Array.isArray(value) ? value[0] : value,
                })
              }
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default SettingsModal;
