"use client";

import { useEffect, useState } from 'react';
import { CountdownTimer } from '@/components/CountdownTimer';
import { FakeAudienceChart } from '@/components/FakeAudienceChart';
import { SubjectCard } from '@/components/SubjectCard';
import { Button } from '@/components/ui/button';
import { GraduationCap, MessageCircle, Shield } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [countdownDate, setCountdownDate] = useState<string>('');
  const [stats, setStats] = useState<any>({});
  const [mathsPdfCount, setMathsPdfCount] = useState(0);
  const [gatPdfCount, setGatPdfCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [examRes, statsRes, pdfsRes] = await Promise.all([
        fetch('/api/exam-settings'),
        fetch('/api/fake-stats'),
        fetch('/api/pdfs')
      ]);

      const examData = await examRes.json();
      const statsData = await statsRes.json();
      const pdfsData = await pdfsRes.json();

      setCountdownDate(examData.countdownDate);
      setStats(statsData);
      
      const mathsCount = pdfsData.filter((pdf: any) => pdf.subject === 'maths').length;
      const gatCount = pdfsData.filter((pdf: any) => 
        ['physics', 'chemistry', 'biology', 'english', 'geography', 'economics', 'polity', 'history'].includes(pdf.subject)
      ).length;
      
      setMathsPdfCount(mathsCount);
      setGatPdfCount(gatCount);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading NDA Prep...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">NDA Exam Prep</h1>
                <p className="text-sm text-muted-foreground">Your path to success</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Link href="/doubt-clearing">
                <Button variant="outline" className="gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span className="hidden sm:inline">Ask Doubts</span>
                </Button>
              </Link>
              <Link href="/admin">
                <Button variant="default" className="gap-2">
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Admin</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-xl p-8 shadow-2xl">
              <h2 className="text-3xl font-bold mb-2">Welcome to NDA Exam Preparation</h2>
              <p className="text-lg opacity-90">
                Master Mathematics and General Ability Test with our comprehensive study materials
              </p>
            </div>

            {/* Main Subjects */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Main Subjects</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <SubjectCard
                  title="Mathematics"
                  description="Complete chapter-wise notes & mock tests"
                  icon="book"
                  pdfCount={mathsPdfCount}
                  href="/subjects/maths"
                />
                <SubjectCard
                  title="General Ability Test (GAT)"
                  description="English, Science & Social Studies"
                  icon="file"
                  pdfCount={gatPdfCount}
                  href="/subjects/gat"
                />
              </div>
            </div>

            {/* Statistics Chart */}
            <div>
              <FakeAudienceChart stats={stats} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {countdownDate && <CountdownTimer targetDate={countdownDate} />}
            
            {/* Quick Links */}
            <div className="bg-card rounded-lg p-6 shadow-lg border border-border">
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <div className="space-y-3">
                <Link href="/doubt-clearing">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Doubt Clearing Section
                  </Button>
                </Link>
                <Link href="/subjects/maths">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Browse Mathematics
                  </Button>
                </Link>
                <Link href="/subjects/gat">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Browse GAT
                  </Button>
                </Link>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
              <h3 className="font-bold text-lg mb-2">💡 Study Tip</h3>
              <p className="text-sm text-muted-foreground">
                Focus on one chapter at a time. Complete the notes first, then attempt mock tests to evaluate your understanding.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold mb-3">About NDA Prep</h4>
              <p className="text-sm text-muted-foreground">
                Comprehensive exam preparation platform for NDA aspirants with quality study materials and mock tests.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/subjects/maths" className="hover:text-primary">Mathematics</Link></li>
                <li><Link href="/subjects/gat" className="hover:text-primary">General Ability Test</Link></li>
                <li><Link href="/doubt-clearing" className="hover:text-primary">Doubt Clearing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Contact</h4>
              <p className="text-sm text-muted-foreground">
                Have questions? Reach out through our Doubt Clearing section.
              </p>
            </div>
          </div>
          <div className="border-t border-border mt-6 pt-6 text-center text-sm text-muted-foreground">
            <p>© 2025 NDA Exam Prep. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}