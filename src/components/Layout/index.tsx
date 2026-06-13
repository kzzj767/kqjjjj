import React, { useEffect } from 'react';
import { Navbar } from './Navbar';
import { useUserStore } from '@/store';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { theme } = useUserStore();

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f9fafb';
      document.body.style.color = '#111827';
    } else {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#111827';
      document.body.style.color = '#ffffff';
    }
  }, [theme]);

  return (
    <div className={cn(
      'min-h-screen transition-colors duration-300',
      theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'
    )}>
      <Navbar />
      <main className="pt-16 min-h-screen">
        {children}
      </main>
    </div>
  );
};
