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

export default function MathematicsPage() {
  const [pdfs, setPdfs] = useState<PDF[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedChapter, setSelectedChapter] = useState<string>('all');

  useEffect(() => {
    fetchPDFs();
  }, []);

  const fetchPDFs = async () => {
    try {
      const response = await fetch('/api/pdfs?subject=maths');
      const data = await response.json();
      setPdfs(data);
    } catch (error) {
      console.error('Error fetching PDFs:', error);
    } finally {
      setLoading(false);
    }
  };

  const regularPdfs = pdfs.filter(pdf => pdf.type !== 'pyq');
  const pyqPdfs = pdfs.filter(pdf => pdf.type === 'pyq');
  
  const chapters = Array.from(new Set(regularPdfs.map(pdf => pdf.chapter)));
  const filteredPdfs = selectedChapter === 'all' 
    ? regularPdfs 
    : regularPdfs.filter(pdf => pdf.chapter === selectedChapter);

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
                disabled={startingTest || downloading}
              >
                {startingTest ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Play className="w-4 h-4 mr-2" />
                )}
                Start Test
              </Button>
            )}
            <Button 
              className="flex-1" 
              size="sm" 
              variant={isTest ? "outline" : "default"}
              onClick={handleDownload}
              disabled={downloading || startingTest}
            >
              {downloading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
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
                <h1 className="text-2xl font-bold">Mathematics</h1>
                <p className="text-sm text-muted-foreground">Chapter-wise notes and mock tests</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="materials" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
            <TabsTrigger value="materials">Study Materials</TabsTrigger>
            <TabsTrigger value="pyq">Previous Year Questions</TabsTrigger>
          </TabsList>

          <TabsContent value="materials">
            {/* Chapter Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-medium mb-3">Filter by Chapter</h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedChapter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedChapter('all')}
                >
                  All Chapters
                </Button>
                {chapters.map(chapter => (
                  <Button
                    key={chapter}
                    variant={selectedChapter === chapter ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedChapter(chapter)}
                  >
                    {chapter}
                  </Button>
                ))}
              </div>
            </div>

            {/* PDF Grid */}
            {filteredPdfs.length === 0 ? (
              <Card>
                <CardContent className="text-center py-16">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No Materials Available</h3>
                  <p className="text-muted-foreground">
                    Mathematics study materials will be uploaded soon. Check back later!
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
            {pyqPdfs.length === 0 ? (
              <Card>
                <CardContent className="text-center py-16">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No PYQs Available</h3>
                  <p className="text-muted-foreground">
                    Previous Year Questions will be uploaded soon. Check back later!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pyqPdfs.map((pdf) => (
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