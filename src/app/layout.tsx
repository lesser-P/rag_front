import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'RAG 知识库',
  description: '上传文档、配置参数并检索相关内容',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='zh-CN' className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className='min-h-full bg-surface'>
        <div className='flex min-h-screen flex-col'>
          {/* 顶部导航栏 */}
          <header className='sticky top-0 z-30 border-b border-border bg-white/80 backdrop-blur-sm'>
            <div className='mx-auto flex h-14 max-w-7xl items-center justify-between px-6'>
              <div className='flex items-center gap-2.5'>
                <div className='flex h-7 w-7 items-center justify-center rounded-lg bg-accent'>
                  <svg className='h-3.5 w-3.5 text-white' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                    <path d='M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z' />
                    <path d='M9 21h6' />
                    <path d='M10 18h4' />
                  </svg>
                </div>
                <span className='text-sm font-semibold tracking-tight'>RAG 知识库</span>
              </div>
            </div>
          </header>

          {/* 主内容区 */}
          <main className='flex-1 p-6'>{children}</main>
          <Toaster />
        </div>
      </body>
    </html>
  )
}
