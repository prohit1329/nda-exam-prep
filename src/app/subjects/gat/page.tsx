"use client";

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, FileText, Clock, ArrowLeft, Loader2, Play } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface PDF {
  id: number;
  subject: string;
  chapter: string;
  title: string;
  type: string;
  difficulty: string;
  duration: number | null;
  fileUrl: string;
  createdAt: string;
}

const GAT_SUBJECTS = ['gat', 'english', 'physics', 'chemistry', 'biology', 'geography', 'economics', 'polity', 'history'];

export default function GATPage() {
  const [pdfs, setPdfs] = useState<PDF[]>([]);
  const [pyqPdfs, setPyqPdfs] = useState<PDF[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  useEffect(() => {
    fetchPDFs();
  }, []);

  const fetchPDFs = async () => {
    try {
      const response = await fetch('/api/pdfs');
      const data = await response.json();
      const gatPdfs = data.filter((pdf: PDF) => GAT_SUBJECTS.includes(pdf.subject));
      
      // Separate regular PDFs and PYQ PDFs
      const regularPdfs = gatPdfs.filter((pdf: PDF) => pdf.type !== 'pyq');
      const previousYearPdfs = gatPdfs.filter((pdf: PDF) => pdf.type === 'pyq');
      
      setPdfs(regularPdfs);
      setPyqPdfs(previousYearPdfs);
    } catch (error) {
      console.error('Error fetching PDFs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPdfs = selectedSubject === 'all' 
    ? pdfs 
    : pdfs.filter(pdf => pdf.subject === selectedSubject);

  const filteredPyqPdfs = selectedSubject === 'all' 
    ? pyqPdfs 
    : pyqPdfs.filter(pdf => pdf.subject === selectedSubject);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'notes': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'mock_test': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'solution': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'pyq': return 'bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getSubjectColor = (subject: string) => {
    const colors: Record<string, string> = {
      english: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400',
      physics: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/20 dark:text-cyan-400',
      chemistry: 'bg-teal-100 text-teal-800 dark:bg-teal-900/20 dark:text-teal-400',
      biology: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400',
      geography: 'bg-lime-100 text-lime-800 dark:bg-lime-900/20 dark:text-lime-400',
      economics: 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400',
      polity: 'bg-rose-100 text-rose-800 dark:bg-rose-900/20 dark:text-rose-400',
      history: 'bg-violet-100 text-violet-800 dark:bg-violet-900/20 dark:text-violet-400',
    };
    return colors[subject] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
  };

  const PDFCard = ({ pdf }: { pdf: PDF }) => {
    const [downloading, setDownloading] = useState(false);
    const [startingTest, setStartingTest] = useState(false);

    const handleDownload = async () => {
      setDownloading(true);
      try {
        // Fetch as blob for better cross-browser support
        const response = await fetch(pdf.fileUrl);
        if (!response.ok) throw new Error('Failed to fetch PDF');
        
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${pdf.title}.pdf`;
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(blobUrl);
        }, 100);
        
        toast.success('Download started!');
      } catch (error) {
        console.error('Download failed:', error);
        toast.error('Failed to download PDF. Please try again.');
      } finally {
        setDownloading(false);
      }
    };

    const handleStartTest = async () => {
      setStartingTest(true);
      try {
        // Fetch as blob for better cross-browser support
        const response = await fetch(pdf.fileUrl);
        if (!response.ok) throw new Error('Failed to fetch PDF');
        
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${pdf.title}.pdf`;
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        setTimeout(() => {
          document.body.removeChild(link);
          URL.revokeObjectURL(blobUrl);
        }, 100);
        
        toast.success('Test PDF download started!');
      } catch (error) {
        console.error('Failed to start test:', error);
        toast.error('Failed to download test. Please try again.');
      } finally {
        setStartingTest(false);
      }
    };

    const isTest = pdf.type === 'mock_test' || pdf.type === 'pyq';

    return (
      <Card className="hover:shadow-lg transition-all hover:-translate-y-1">
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <Badge className={getTypeColor(pdf.type)}>
              {pdf.type === 'pyq' ? 'PYQ' : pdf.type.replace('_', ' ').toUpperCase()}
            </Badge>
            <Badge className={getDifficultyColor(pdf.difficulty)}>
              {pdf.difficulty}
            </Badge>
          </div>
          <CardTitle className="text-lg">{pdf.title}</CardTitle>
          <p className="text-sm text-muted-foreground">{pdf.chapter}</p>
        </CardHeader>
        <CardContent>
          {pdf.duration && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <Clock className="w-4 h-4" />
              <span>{pdf.duration} minutes</span>
            </div>
          )}
          <div className="flex gap-2">
            {isTest && (
              <Button 
                className="flex-1" 
                size="sm" 
                onClick={handleStartTest}
                disabled={startingTest}
              >
                <Play className="w-4 h-4 mr-2" />
                Start Test
              </Button>
            )}
            <Button 
              className="flex-1" 
              size="sm" 
              variant={isTest ? "outline" : "default"}
              onClick={handleDownload}
              disabled={downloading}
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </CardContent>
      </Card>
    );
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
      <header className="border-b border-border bg-card sticky top-0 z-50 shadow-sm backdrop-blur-sm bg-card/80">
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
                <h1 className="text-2xl font-bold">General Ability Test (GAT)</h1>
                <p className="text-sm text-muted-foreground">English, Science & Social Studies</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="study-materials" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
            <TabsTrigger value="study-materials">Study Materials</TabsTrigger>
            <TabsTrigger value="pyq">Previous Year Papers</TabsTrigger>
          </TabsList>

          <TabsContent value="study-materials">
            {/* Subject Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-3">Filter by Subject</h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedSubject === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedSubject('all')}
                >
                  All Subjects
                </Button>
                <Button
                  variant={selectedSubject === 'english' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedSubject('english')}
                >
                  English
                </Button>
                <div className="w-full sm:w-auto flex gap-2 flex-wrap">
                  <span className="text-xs text-muted-foreground self-center hidden sm:inline">Science:</span>
                  {['physics', 'chemistry', 'biology'].map(subject => (
                    <Button
                      key={subject}
                      variant={selectedSubject === subject ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedSubject(subject)}
                    >
                      {subject.charAt(0).toUpperCase() + subject.slice(1)}
                    </Button>
                  ))}
                </div>
                <div className="w-full sm:w-auto flex gap-2 flex-wrap">
                  <span className="text-xs text-muted-foreground self-center hidden sm:inline">SST:</span>
                  {['geography', 'economics', 'polity', 'history'].map(subject => (
                    <Button
                      key={subject}
                      variant={selectedSubject === subject ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedSubject(subject)}
                    >
                      {subject.charAt(0).toUpperCase() + subject.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {filteredPdfs.length === 0 ? (
              <Card>
                <CardContent className="text-center py-16">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No Materials Available</h3>
                  <p className="text-muted-foreground">
                    GAT study materials will be uploaded soon. Check back later!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPdfs.map((pdf) => (
                  <PDFCard key={pdf.id} pdf={pdf} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="pyq">
            {/* Subject Filter for PYQ */}
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-3">Filter by Subject</h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedSubject === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedSubject('all')}
                >
                  All Subjects
                </Button>
                <Button
                  variant={selectedSubject === 'english' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedSubject('english')}
                >
                  English
                </Button>
                <div className="w-full sm:w-auto flex gap-2 flex-wrap">
                  <span className="text-xs text-muted-foreground self-center hidden sm:inline">Science:</span>
                  {['physics', 'chemistry', 'biology'].map(subject => (
                    <Button
                      key={subject}
                      variant={selectedSubject === subject ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedSubject(subject)}
                    >
                      {subject.charAt(0).toUpperCase() + subject.slice(1)}
                    </Button>
                  ))}
                </div>
                <div className="w-full sm:w-auto flex gap-2 flex-wrap">
                  <span className="text-xs text-muted-foreground self-center hidden sm:inline">SST:</span>
                  {['geography', 'economics', 'polity', 'history'].map(subject => (
                    <Button
                      key={subject}
                      variant={selectedSubject === subject ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedSubject(subject)}
                    >
                      {subject.charAt(0).toUpperCase() + subject.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {filteredPyqPdfs.length === 0 ? (
              <Card>
                <CardContent className="text-center py-16">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No Previous Year Papers Available</h3>
                  <p className="text-muted-foreground">
                    Previous year papers will be uploaded soon. Check back later!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPyqPdfs.map((pdf) => (
                  <PDFCard key={pdf.id} pdf={pdf} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}