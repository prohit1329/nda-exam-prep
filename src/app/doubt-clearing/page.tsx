"use client";

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { MessageCircle, ArrowLeft, Loader2, CheckCircle, Send, User } from 'lucide-react';
import Link from 'next/link';
import { useSession } from '@/lib/auth-client';

interface Reply {
  id: number;
  replyText: string;
  isAdmin: boolean;
  replierName: string;
  createdAt: string;
}

interface Doubt {
  id: number;
  title: string;
  description: string;
  isPublic: boolean;
  isResolved: boolean;
  studentName: string;
  studentEmail: string;
  attachmentUrl: string | null;
  createdAt: string;
  replies: Reply[];
}

export default function DoubtClearingPage() {
  const [doubts, setDoubts] = useState<Doubt[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { data: session } = useSession();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    studentName: '',
    studentEmail: '',
    isPublic: true,
  });

  const [replyForms, setReplyForms] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    fetchDoubts();
  }, []);

  const fetchDoubts = async () => {
    try {
      const response = await fetch('/api/doubts');
      const data = await response.json();
      // Only show public doubts to non-admin users
      const filteredDoubts = session?.user 
        ? data 
        : data.filter((doubt: Doubt) => doubt.isPublic);
      setDoubts(filteredDoubts);
    } catch (error) {
      console.error('Error fetching doubts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/doubts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          title: '',
          description: '',
          studentName: '',
          studentEmail: '',
          isPublic: true,
        });
        setDialogOpen(false);
        fetchDoubts();
      }
    } catch (error) {
      console.error('Error submitting doubt:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitReply = async (doubtId: number) => {
    const replyText = replyForms[doubtId];
    if (!replyText?.trim()) return;

    try {
      const response = await fetch(`/api/doubts/${doubtId}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          replyText,
          isAdmin: !!session?.user,
          replierName: session?.user ? session.user.name : 'Anonymous Student',
        }),
      });

      if (response.ok) {
        setReplyForms({ ...replyForms, [doubtId]: '' });
        fetchDoubts();
      }
    } catch (error) {
      console.error('Error submitting reply:', error);
    }
  };

  const handleMarkResolved = async (doubtId: number, currentStatus: boolean) => {
    if (!session?.user) return;

    try {
      await fetch(`/api/admin/doubts/${doubtId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('bearer_token')}`
        },
        body: JSON.stringify({ isResolved: !currentStatus }),
      });
      fetchDoubts();
    } catch (error) {
      console.error('Error updating doubt:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold">Doubt Clearing Section</h1>
                <p className="text-sm text-muted-foreground">Ask questions and get help from teachers</p>
              </div>
            </div>
            
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Ask a Doubt
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Ask Your Doubt</DialogTitle>
                  <DialogDescription>
                    Fill in the details below and our teachers will help you soon
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmitDoubt} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Question Title</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g., Confusion in Quadratic Equations"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Detailed Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Explain your doubt in detail..."
                      rows={5}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="studentName">Your Name</Label>
                      <Input
                        id="studentName"
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="studentEmail">Your Email</Label>
                      <Input
                        id="studentEmail"
                        type="email"
                        value={formData.studentEmail}
                        onChange={(e) => setFormData({ ...formData, studentEmail: e.target.value })}
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="space-y-1">
                      <Label htmlFor="isPublic">Make this doubt public</Label>
                      <p className="text-xs text-muted-foreground">
                        Public doubts can be seen by other students
                      </p>
                    </div>
                    <Switch
                      id="isPublic"
                      checked={formData.isPublic}
                      onCheckedChange={(checked) => setFormData({ ...formData, isPublic: checked })}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Doubt'
                    )}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {doubts.length === 0 ? (
          <Card>
            <CardContent className="text-center py-16">
              <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-semibold mb-2">No Doubts Yet</h3>
              <p className="text-muted-foreground mb-4">
                Be the first to ask a question!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {doubts.map((doubt) => (
              <Card key={doubt.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle>{doubt.title}</CardTitle>
                        {doubt.isResolved && (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Resolved
                          </Badge>
                        )}
                        {!doubt.isPublic && (
                          <Badge variant="secondary">Private</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{doubt.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {doubt.studentName}
                        </span>
                        <span>
                          {new Date(doubt.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                    {session?.user && (
                      <Button
                        variant={doubt.isResolved ? "outline" : "default"}
                        size="sm"
                        onClick={() => handleMarkResolved(doubt.id, doubt.isResolved)}
                      >
                        {doubt.isResolved ? 'Reopen' : 'Mark Resolved'}
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Replies */}
                  {doubt.replies.length > 0 && (
                    <div className="space-y-3 mb-4">
                      {doubt.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className={`p-4 rounded-lg ${
                            reply.isAdmin
                              ? 'bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800'
                              : 'bg-muted'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm">{reply.replierName}</span>
                              {reply.isAdmin && (
                                <Badge className="text-xs">Teacher</Badge>
                              )}
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {new Date(reply.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm">{reply.replyText}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Form */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Write a reply..."
                      value={replyForms[doubt.id] || ''}
                      onChange={(e) => setReplyForms({ ...replyForms, [doubt.id]: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSubmitReply(doubt.id);
                        }
                      }}
                    />
                    <Button
                      size="sm"
                      onClick={() => handleSubmitReply(doubt.id)}
                      disabled={!replyForms[doubt.id]?.trim()}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}