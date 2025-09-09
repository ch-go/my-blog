import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import LayoutClient from '@/components/LayoutClient'
import { getFileTree } from '@/lib/markdown'
import { SidebarProvider } from '@/contexts/SidebarContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'My Blog & Notes',
  description: 'Personal blog and notes collection',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const fileTree = getFileTree()

  return (
    <html lang="en">
      <body className={inter.className}>
        <SidebarProvider>
          <div className="min-h-screen bg-white">
            <Header fileTree={fileTree} />
            <LayoutClient fileTree={fileTree}>
              {children}
            </LayoutClient>
          </div>
        </SidebarProvider>
      </body>
    </html>
  )
}
