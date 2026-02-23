import { Book, FileText, Upload } from 'lucide-react';
import Link from 'next/link';

interface SubjectCardProps {
  title: string;
  description: string;
  icon: 'book' | 'file';
  pdfCount: number;
  href: string;
}

export function SubjectCard({ title, description, icon, pdfCount, href }: SubjectCardProps) {
  const Icon = icon === 'book' ? Book : FileText;
  
  return (
    <Link href={href}>
      <div className="bg-card border border-border rounded-lg p-6 hover:shadow-xl transition-all hover:scale-105 cursor-pointer group">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        
        {pdfCount > 0 ? (
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{pdfCount} materials available</p>
            <div className="text-primary font-semibold group-hover:translate-x-1 transition-transform">
              View →
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Upload className="w-4 h-4" />
            <p className="text-sm">No materials yet - Coming soon!</p>
          </div>
        )}
      </div>
    </Link>
  );
}