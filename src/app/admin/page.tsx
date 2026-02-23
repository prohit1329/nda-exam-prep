"use client";

import { useEffect, useState } from 'react';
import { useSession, authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Upload, 
  Calendar, 
  BarChart3, 
  Users, 
  LogOut,
  Loader2,
  FileText,
  Shield
} from 'lucide-react';
import Link from 'next/link';
import { PDFUploadManager } from '@/components/admin/PDFUploadManager';
import { CountdownEditor } from '@/components/admin/CountdownEditor';
import { StatsEditor } from '@/components/admin/StatsEditor';
import { VisitorAnalytics } from '@/components/admin/VisitorAnalytics';

export default function AdminDashboard() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push('/sign-in');
    }
  }, [session, isPending, router]);

  const handleSignOut = async () => {
    setSigningOut(true);
    const token = localStorage.getItem("bearer_token");

    await authClient.signOut({
      fetchOptions: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    });
    
    localStorage.removeItem("bearer_token");
    router.push("/");
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session?.user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Manage NDA Exam Prep Platform</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-right mr-4">
                <p className="text-sm font-medium">{session.user.name}</p>
                <p className="text-xs text-muted-foreground">{session.user.email}</p>
              </div>
              <Link href="/">
                <Button variant="outline" size="sm">
                  View Site
                </Button>
              </Link>
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={handleSignOut}
                disabled={signingOut}
              >
                {signingOut ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Main Admin Sections */}
        <Tabs defaultValue="pdfs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="pdfs">
              <Upload className="w-4 h-4 mr-2" />
              PDF Management
            </TabsTrigger>
            <TabsTrigger value="countdown">
              <Calendar className="w-4 h-4 mr-2" />
              Exam Countdown
            </TabsTrigger>
            <TabsTrigger value="stats">
              <BarChart3 className="w-4 h-4 mr-2" />
              Fake Statistics
            </TabsTrigger>
            <TabsTrigger value="visitors">
              <Users className="w-4 h-4 mr-2" />
              Visitor Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pdfs">
            <Card>
              <CardHeader>
                <CardTitle>PDF Management</CardTitle>
                <CardDescription>
                  Upload and manage chapter-wise notes, mock tests, and solutions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PDFUploadManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="countdown">
            <Card>
              <CardHeader>
                <CardTitle>Exam Countdown Settings</CardTitle>
                <CardDescription>
                  Configure the NDA exam date and countdown timer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CountdownEditor />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stats">
            <Card>
              <CardHeader>
                <CardTitle>Platform Statistics Editor</CardTitle>
                <CardDescription>
                  Edit the fake audience metrics displayed on the homepage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <StatsEditor />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="visitors">
            <Card>
              <CardHeader>
                <CardTitle>Live Visitor Analytics</CardTitle>
                <CardDescription>
                  Real-time visitor tracking and historical data (Admin Only)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <VisitorAnalytics />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}