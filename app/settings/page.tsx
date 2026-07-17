'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import {
  User,
  Mail,
  Bell,
  Shield,
  Loader2,
  Camera,
  Save,
  ArrowLeft,
  Check,
} from 'lucide-react';
import { toast } from 'sonner';

interface UserSettings {
  user_id: string;
  email_likes: boolean;
  email_comments: boolean;
  email_follows: boolean;
  email_newsletter: boolean;
  push_likes: boolean;
  push_comments: boolean;
  push_follows: boolean;
  push_mentions: boolean;
  theme: string;
  language: string;
}

export default function SettingsPage() {
  const { user, profile, refreshProfile } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Profile form state
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  // Settings state
  const [settings, setSettings] = useState<UserSettings | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name || '');
      setUsername(profile.username || '');
      setBio(profile.bio || '');
      setWebsite(profile.website || '');
      setAvatarUrl(profile.avatar_url || '');
    }
  }, [profile]);

  useEffect(() => {
    if (user) {
      loadSettings();
    }
  }, [user]);

  const loadSettings = async () => {
    setIsLoading(true);

    const { data: profileData } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user!.id)
      .maybeSingle();

    if (profileData) {
      const { data: settingsData } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', profileData.id)
        .maybeSingle();

      if (settingsData) {
        setSettings(settingsData as unknown as UserSettings);
      }
    }

    setIsLoading(false);
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);

    const { error } = await supabase
      .from('profiles')
      .update({
        display_name: displayName,
        username,
        bio,
        website,
        avatar_url: avatarUrl,
      })
      .eq('user_id', user!.id);

    if (!error) {
      toast.success('Profile updated');
      refreshProfile?.();
    } else {
      toast.error('Failed to update profile');
    }

    setIsSaving(false);
  };

  const handleSaveSettings = async () => {
    if (!settings) return;

    setIsSaving(true);

    const { data: profileData } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user!.id)
      .maybeSingle();

    if (profileData) {
      const { error } = await supabase
        .from('user_settings')
        .update(settings)
        .eq('user_id', profileData.id);

      if (!error) {
        toast.success('Settings saved');
      } else {
        toast.error('Failed to save settings');
      }
    }

    setIsSaving(false);
  };

  const updateSetting = (key: keyof UserSettings, value: boolean | string) => {
    if (settings) {
      setSettings({ ...settings, [key]: value });
    }
  };

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/sign-in');
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 section-lg">
        <div className="container-xl max-w-4xl">
          {/* Back button */}
          <Button variant="ghost" size="sm" asChild className="mb-6">
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>

          <h1 className="font-display text-3xl font-bold tracking-tight mb-2">
            Settings
          </h1>
          <p className="text-muted-foreground mb-8">
            Manage your account settings and preferences
          </p>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="profile" className="gap-2">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2">
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="email" className="gap-2">
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">Email</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="gap-2">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Security</span>
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>
                    Update your profile details and how others see you
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center gap-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={avatarUrl || undefined} />
                      <AvatarFallback className="text-lg">
                        {username?.slice(0, 2).toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" size="sm">
                        <Camera className="h-4 w-4 mr-2" />
                        Change Avatar
                      </Button>
                      <p className="text-xs text-muted-foreground mt-2">
                        JPG, GIF or PNG. 1MB max.
                      </p>
                    </div>
                  </div>

                  <Separator />

                  {/* Form fields */}
                  <div className="grid gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="display_name">Display Name</Label>
                        <Input
                          id="display_name"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          placeholder="Your name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="username">Username</Label>
                        <div className="flex items-center">
                          <span className="text-muted-foreground mr-1">@</span>
                          <Input
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="username"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell us about yourself"
                        rows={3}
                      />
                      <p className="text-xs text-muted-foreground">
                        {bio.length}/160 characters
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://yourwebsite.com"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={handleSaveProfile} disabled={isSaving}>
                      {isSaving ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Save className="h-4 w-4 mr-2" />
                      )}
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Push Notifications</CardTitle>
                  <CardDescription>
                    Configure which activities trigger push notifications
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin" />
                    </div>
                  ) : (
                    <>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">New likes</p>
                            <p className="text-sm text-muted-foreground">
                              When someone likes your prompt
                            </p>
                          </div>
                          <Switch
                            checked={settings?.push_likes || false}
                            onCheckedChange={(checked) => updateSetting('push_likes', checked)}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">New comments</p>
                            <p className="text-sm text-muted-foreground">
                              When someone comments on your prompt
                            </p>
                          </div>
                          <Switch
                            checked={settings?.push_comments || false}
                            onCheckedChange={(checked) => updateSetting('push_comments', checked)}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">New followers</p>
                            <p className="text-sm text-muted-foreground">
                              When someone follows you
                            </p>
                          </div>
                          <Switch
                            checked={settings?.push_follows || false}
                            onCheckedChange={(checked) => updateSetting('push_follows', checked)}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Mentions</p>
                            <p className="text-sm text-muted-foreground">
                              When someone mentions you in a comment
                            </p>
                          </div>
                          <Switch
                            checked={settings?.push_mentions || false}
                            onCheckedChange={(checked) => updateSetting('push_mentions', checked)}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button onClick={handleSaveSettings} disabled={isSaving}>
                          {isSaving ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <Check className="h-4 w-4 mr-2" />
                          )}
                          Save Preferences
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Email Tab */}
            <TabsContent value="email">
              <Card>
                <CardHeader>
                  <CardTitle>Email Preferences</CardTitle>
                  <CardDescription>
                    Control which emails you receive from us
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin" />
                    </div>
                  ) : (
                    <>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Like notifications</p>
                            <p className="text-sm text-muted-foreground">
                              Email when someone likes your prompt
                            </p>
                          </div>
                          <Switch
                            checked={settings?.email_likes || false}
                            onCheckedChange={(checked) => updateSetting('email_likes', checked)}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Comment notifications</p>
                            <p className="text-sm text-muted-foreground">
                              Email when someone comments on your prompt
                            </p>
                          </div>
                          <Switch
                            checked={settings?.email_comments || false}
                            onCheckedChange={(checked) => updateSetting('email_comments', checked)}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Follow notifications</p>
                            <p className="text-sm text-muted-foreground">
                              Email when someone follows you
                            </p>
                          </div>
                          <Switch
                            checked={settings?.email_follows || false}
                            onCheckedChange={(checked) => updateSetting('email_follows', checked)}
                          />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Newsletter</p>
                            <p className="text-sm text-muted-foreground">
                              Weekly digest and product updates
                            </p>
                          </div>
                          <Switch
                            checked={settings?.email_newsletter || false}
                            onCheckedChange={(checked) => updateSetting('email_newsletter', checked)}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button onClick={handleSaveSettings} disabled={isSaving}>
                          {isSaving ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <Check className="h-4 w-4 mr-2" />
                          )}
                          Save Preferences
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>
                    Manage your account security
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-muted-foreground">
                          {user?.email || 'Not set'}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        <Check className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Password</p>
                        <p className="text-sm text-muted-foreground">
                          Last changed: Unknown
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Change Password
                      </Button>
                    </div>

                    <Separator />

                    <div className="p-4 border rounded-lg border-destructive/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-destructive">Delete Account</p>
                          <p className="text-sm text-muted-foreground">
                            Permanently delete your account and all data
                          </p>
                        </div>
                        <Button variant="destructive" size="sm">
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
