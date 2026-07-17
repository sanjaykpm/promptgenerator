'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import {
  Shield,
  Users,
  FileText,
  AlertTriangle,
  Settings,
  BarChart3,
  MessageCircle,
  Loader2,
  ExternalLink,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { toast } from 'sonner';

interface AdminStats {
  totalUsers: number;
  totalPrompts: number;
  totalComments: number;
  pendingReports: number;
  promptsToday: number;
  activeUsersToday: number;
}

interface Report {
  id: string;
  reporter_id: string;
  reported_type: string;
  reported_id: string;
  reason: string;
  description: string | null;
  status: string;
  created_at: string;
  profiles: { username: string } | null;
}

interface Prompt {
  id: string;
  title: string;
  content: string;
  is_published: boolean;
  like_count: number;
  rating_avg: number;
  created_at: string;
  profiles: { username: string } | null;
}

interface User {
  id: string;
  user_id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  is_admin: boolean;
  is_moderator: boolean;
  prompt_count: number;
  created_at: string;
}

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [actionNote, setActionNote] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    checkAdmin();
  }, [user]);

  const checkAdmin = async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('is_admin, is_moderator')
      .eq('user_id', user.id)
      .maybeSingle();

    if (profile?.is_admin || profile?.is_moderator) {
      setIsAdmin(true);
      loadStats();
      loadReports();
      loadPrompts();
      loadUsers();
    }

    setIsLoading(false);
  };

  const loadStats = async () => {
    const { count: totalUsers } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });

    const { count: totalPrompts } = await supabase
      .from('prompts')
      .select('*', { count: 'exact', head: true });

    const { count: totalComments } = await supabase
      .from('comments')
      .select('*', { count: 'exact', head: true });

    const { count: pendingReports } = await supabase
      .from('reports')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending');

    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const { count: promptsToday } = await supabase
      .from('prompts')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', oneDayAgo);

    setStats({
      totalUsers: totalUsers || 0,
      totalPrompts: totalPrompts || 0,
      totalComments: totalComments || 0,
      pendingReports: pendingReports || 0,
      promptsToday: promptsToday || 0,
      activeUsersToday: 0,
    });
  };

  const loadReports = async () => {
    const { data } = await supabase
      .from('reports')
      .select(`
        id,
        reporter_id,
        reported_type,
        reported_id,
        reason,
        description,
        status,
        created_at,
        profiles (username)
      `)
      .order('created_at', { ascending: false })
      .limit(20);

    if (data) {
      setReports(data as unknown as Report[]);
    }
  };

  const loadPrompts = async () => {
    const { data } = await supabase
      .from('prompts')
      .select(`
        id,
        title,
        content,
        is_published,
        like_count,
        rating_avg,
        created_at,
        profiles (username)
      `)
      .order('created_at', { ascending: false })
      .limit(20);

    if (data) {
      setPrompts(data as unknown as Prompt[]);
    }
  };

  const loadUsers = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('id, user_id, username, display_name, avatar_url, is_admin, is_moderator, prompt_count, created_at')
      .order('created_at', { ascending: false })
      .limit(20);

    if (data) {
      setUsers(data as unknown as User[]);
    }
  };

  const handleReportAction = async (reportId: string, status: 'resolved' | 'dismissed', actionTaken?: string) => {
    setIsProcessing(true);

    const { data: profile } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user!.id)
      .maybeSingle();

    const { error } = await supabase
      .from('reports')
      .update({
        status,
        reviewed_by: profile?.id,
        reviewed_at: new Date().toISOString(),
        action_taken: actionTaken,
      })
      .eq('id', reportId);

    if (!error) {
      toast.success(`Report ${status}`);
      loadReports();
      loadStats();
      setSelectedReport(null);
      setActionNote('');
    } else {
      toast.error('Failed to update report');
    }

    setIsProcessing(false);
  };

  const handleTogglePublish = async (promptId: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from('prompts')
      .update({ is_published: !currentStatus })
      .eq('id', promptId);

    if (!error) {
      toast.success(currentStatus ? 'Prompt unpublished' : 'Prompt published');
      loadPrompts();
    } else {
      toast.error('Failed to update prompt');
    }
  };

  const handleToggleAdmin = async (userId: string, field: 'is_admin' | 'is_moderator', currentValue: boolean) => {
    const { error } = await supabase
      .from('profiles')
      .update({ [field]: !currentValue })
      .eq('id', userId);

    if (!error) {
      toast.success(currentValue ? `${field} removed` : `${field} granted`);
      loadUsers();
    } else {
      toast.error('Failed to update user');
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
            <p className="text-muted-foreground mb-4">
              You don't have permission to access the admin panel.
            </p>
            <Button asChild>
              <Link href="/">Go Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container-xl section-lg max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight flex items-center gap-3">
            <Shield className="h-8 w-8 text-accent" />
            Admin Panel
          </h1>
          <p className="text-muted-foreground">
            Manage users, prompts, and site settings
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total Users</span>
            </div>
            <p className="text-3xl font-bold mt-2">{stats?.totalUsers || 0}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total Prompts</span>
            </div>
            <p className="text-3xl font-bold mt-2">{stats?.totalPrompts || 0}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Comments</span>
            </div>
            <p className="text-3xl font-bold mt-2">{stats?.totalComments || 0}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-rose-500" />
              <span className="text-sm text-muted-foreground">Pending Reports</span>
            </div>
            <p className="text-3xl font-bold mt-2">{stats?.pendingReports || 0}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="reports" className="space-y-6">
        <TabsList>
          <TabsTrigger value="reports" className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            Reports
          </TabsTrigger>
          <TabsTrigger value="prompts" className="gap-2">
            <FileText className="h-4 w-4" />
            Prompts
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <Users className="h-4 w-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Reports Tab */}
        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Content Reports</CardTitle>
              <CardDescription>
                Review and take action on reported content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Reported By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="capitalize">{report.reported_type}</TableCell>
                      <TableCell className="max-w-[200px] truncate">{report.reason}</TableCell>
                      <TableCell>@{report.profiles?.username || 'Unknown'}</TableCell>
                      <TableCell>
                        <Badge variant={
                          report.status === 'pending' ? 'secondary' :
                          report.status === 'resolved' ? 'default' : 'outline'
                        }>
                          {report.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(report.created_at).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedReport(report)}
                            >
                              Review
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Review Report</DialogTitle>
                              <DialogDescription>
                                Review the reported content and take appropriate action
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <label className="text-sm font-medium">Type</label>
                                <p className="capitalize">{selectedReport?.reported_type}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Reason</label>
                                <p>{selectedReport?.reason}</p>
                              </div>
                              {selectedReport?.description && (
                                <div>
                                  <label className="text-sm font-medium">Description</label>
                                  <p>{selectedReport.description}</p>
                                </div>
                              )}
                              <div>
                                <label className="text-sm font-medium">Action Note</label>
                                <Textarea
                                  value={actionNote}
                                  onChange={(e) => setActionNote(e.target.value)}
                                  placeholder="Describe the action taken..."
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button
                                variant="outline"
                                onClick={() => handleReportAction(selectedReport!.id, 'dismissed', actionNote)}
                                disabled={isProcessing}
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                Dismiss
                              </Button>
                              <Button
                                onClick={() => handleReportAction(selectedReport!.id, 'resolved', actionNote)}
                                disabled={isProcessing}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Resolve
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                  {reports.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-muted-foreground">
                        No reports found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Prompts Tab */}
        <TabsContent value="prompts">
          <Card>
            <CardHeader>
              <CardTitle>Prompts Management</CardTitle>
              <CardDescription>
                Manage all prompts in the library
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Likes</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Published</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prompts.map((prompt) => (
                    <TableRow key={prompt.id}>
                      <TableCell className="max-w-[200px] truncate font-medium">
                        <Link
                          href={`/library/prompt/${prompt.id}`}
                          className="hover:underline flex items-center gap-1"
                          target="_blank"
                        >
                          {prompt.title}
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </TableCell>
                      <TableCell>@{prompt.profiles?.username || 'Unknown'}</TableCell>
                      <TableCell>{prompt.like_count}</TableCell>
                      <TableCell>{prompt.rating_avg?.toFixed(1) || 'N/A'}</TableCell>
                      <TableCell>
                        <Badge variant={prompt.is_published ? 'default' : 'secondary'}>
                          {prompt.is_published ? 'Published' : 'Draft'}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(prompt.created_at).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleTogglePublish(prompt.id, prompt.is_published)}
                        >
                          {prompt.is_published ? 'Unpublish' : 'Publish'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Manage user roles and permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Prompts</TableHead>
                    <TableHead>Admin</TableHead>
                    <TableHead>Moderator</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={u.avatar_url || undefined} />
                            <AvatarFallback>{u.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{u.display_name || u.username}</p>
                            <p className="text-sm text-muted-foreground">@{u.username}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{u.prompt_count}</TableCell>
                      <TableCell>
                        <Badge variant={u.is_admin ? 'default' : 'secondary'}>
                          {u.is_admin ? 'Yes' : 'No'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={u.is_moderator ? 'default' : 'secondary'}>
                          {u.is_moderator ? 'Yes' : 'No'}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(u.created_at).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleAdmin(u.id, 'is_admin', u.is_admin)}
                        >
                          {u.is_admin ? 'Remove Admin' : 'Make Admin'}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Site Settings</CardTitle>
              <CardDescription>
                Configure global site settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Maintenance Mode</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Temporarily disable the site for maintenance
                </p>
                <Select defaultValue="false">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="false">Disabled</SelectItem>
                    <SelectItem value="true">Enabled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="p-4 border rounded-lg">
                <h4 className="font-medium mb-2">Max Free Prompts</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Maximum number of prompts for free tier users
                </p>
                <Select defaultValue="5">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 prompts</SelectItem>
                    <SelectItem value="5">5 prompts</SelectItem>
                    <SelectItem value="10">10 prompts</SelectItem>
                    <SelectItem value="unlimited">Unlimited</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
