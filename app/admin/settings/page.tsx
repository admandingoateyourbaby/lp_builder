'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AdminNav } from '@/components/admin-nav';

type AIProvider = 'CLAUDE' | 'GEMINI';

interface Settings {
  id: string;
  aiProvider: AIProvider;
  updatedAt: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/settings');
      if (!response.ok) throw new Error('Failed to fetch settings');

      const data = await response.json();
      setSettings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!settings) return;

    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          aiProvider: settings.aiProvider,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save settings');
      }

      setSuccess('Settings saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setSaving(false);
    }
  };

  const handleProviderChange = (provider: AIProvider) => {
    if (settings) {
      setSettings({ ...settings, aiProvider: provider });
    }
  };

  if (loading) {
    return (
      <>
        <AdminNav />
        <div className="container mx-auto py-10">
          <p>Loading settings...</p>
        </div>
      </>
    );
  }

  if (!settings) {
    return (
      <>
        <AdminNav />
        <div className="container mx-auto py-10">
          <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md">
            Failed to load settings
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <AdminNav />
      <div className="container mx-auto py-10 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Configure your landing page builder
        </p>
      </div>

      <div className="space-y-6">
        {/* AI Provider Settings */}
        <Card>
          <CardHeader>
            <CardTitle>AI Provider</CardTitle>
            <CardDescription>
              Choose which AI model to use for template analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ai-provider">Active AI Model</Label>
              <Select
                value={settings.aiProvider}
                onValueChange={(value) => handleProviderChange(value as AIProvider)}
              >
                <SelectTrigger id="ai-provider">
                  <SelectValue placeholder="Select AI provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CLAUDE">
                    <div className="flex flex-col items-start">
                      <span className="font-semibold">Claude Sonnet 4.5</span>
                      <span className="text-xs text-muted-foreground">
                        Anthropic - Best for detailed analysis
                      </span>
                    </div>
                  </SelectItem>
                  <SelectItem value="GEMINI">
                    <div className="flex flex-col items-start">
                      <span className="font-semibold">Gemini 2.5 Flash</span>
                      <span className="text-xs text-muted-foreground">
                        Google - Faster responses
                      </span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                This model will be used when extracting templates from landing pages
              </p>
            </div>

            {/* Model Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-2">Current Selection:</h4>
              {settings.aiProvider === 'CLAUDE' ? (
                <div className="text-sm space-y-1">
                  <p><strong>Model:</strong> Claude Sonnet 4.5</p>
                  <p><strong>Provider:</strong> Anthropic</p>
                  <p><strong>Best for:</strong> Detailed template analysis and accurate structure extraction</p>
                </div>
              ) : (
                <div className="text-sm space-y-1">
                  <p><strong>Model:</strong> Gemini 2.5 Flash</p>
                  <p><strong>Provider:</strong> Google</p>
                  <p><strong>Best for:</strong> Fast template extraction with good accuracy</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex items-center justify-between">
          <div>
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
            {success && (
              <p className="text-sm text-green-600">{success}</p>
            )}
          </div>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </div>
      </div>
    </>
  );
}
