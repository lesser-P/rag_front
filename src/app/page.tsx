'use client'

// ============================================================
// RAG 主页面 — 文件上传 + 参数配置 + 检索 + 结果展示
// ============================================================

import { useState, useCallback } from 'react'
import toast from 'react-hot-toast'

// ---- 组件 ----
import { FileUploader } from '@/components/rag/FileUploader'
import { ConfigPanel } from '@/components/rag/ConfigPanel'
import { SearchInput } from '@/components/form/SearchInput'
import { Button } from '@/components/ui/Button'
import { Library, Search, Upload } from 'lucide-react'

// ---- API 函数（src/lib/rag-api.ts） ----
import { uploadFile, search } from '@/lib/rag-api'

export default function RagPage() {
  // ======== 1. 配置状态 ========
  const [collection, setCollection] = useState('')

  // ======== 2. 上传状态 ========
  const [uploading, setUploading] = useState(false)

  // ======== 3. 搜索状态 ========
  const [searchCollection, setSearchCollection] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [results, setResults] = useState<unknown>(null)

  // ======== 4. 提示 ========
  const [error, setError] = useState<string | null>(null)

  // ======== 上传文件 ========
  const handleUpload = useCallback(
    async (file: File) => {
      setUploading(true)
      setError(null)

      try {
        const result = await uploadFile(file, collection)
        if (result.code === 0) {
          toast.success('文件上传成功！')
        } else {
          toast.error(result.message || '上传失败')
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : '上传失败')
      } finally {
        setUploading(false)
      }
    },
    [collection],
  )

  // ======== 检索 ========
  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim() || searching) return

    setSearching(true)
    setError(null)

    try {
      const data = await search(searchQuery.trim(), searchCollection || undefined)
      setResults(data)
      setHasSearched(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : '检索失败')
    } finally {
      setSearching(false)
    }
  }, [searchQuery, searching, searchCollection])

  return (
    <div className='mx-auto max-w-7xl space-y-6'>
      {/* ==================== 页面标题 ==================== */}
      <div className='flex items-center gap-3'>
        <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-accent'>
          <Upload className='h-5 w-5 text-white' />
        </div>
        <div>
          <h1 className='text-lg font-semibold tracking-tight'>RAG 知识库</h1>
          <p className='text-sm text-muted'>上传文档、配置参数并检索相关内容</p>
        </div>
      </div>

      {/* ==================== 错误提示 ==================== */}
      {error && (
        <div className='rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger'>
          {error}
          <button className='ml-2 underline hover:no-underline' onClick={() => setError(null)}>
            关闭
          </button>
        </div>
      )}

      {/* ==================== 上半部分：上传 + 配置 ==================== */}
      <div className='grid gap-6 lg:grid-cols-2'>
        {/* 左侧：文件上传 */}
        <FileUploader onUpload={handleUpload} uploading={uploading} />

        {/* 右侧：配置参数（仅 collection） */}
        <ConfigPanel collection={collection} onCollectionChange={setCollection} disabled={uploading} />
      </div>

      {/* ==================== 检索区域 ==================== */}
      <div className='rounded-xl border border-border bg-white p-6 shadow-sm space-y-4'>
        <div className='flex items-center gap-3'>
          <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10'>
            <Search className='h-4 w-4 text-accent' />
          </div>
          <h3 className='text-sm font-semibold'>知识检索</h3>
        </div>

        <div className='flex gap-3'>
          <div className='flex-1 space-y-3'>
            <div className='relative'>
              <span className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
                <Library className='h-4 w-4 text-muted' />
              </span>
              <input
                type='text'
                value={searchCollection}
                onChange={(e) => setSearchCollection(e.target.value)}
                disabled={searching}
                placeholder='输入 collection 名称（可选）...'
                className={`
                  w-full rounded-lg border bg-white pl-9 pr-3 py-2 text-sm
                  placeholder:text-muted-foreground/50
                  focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent
                  disabled:pointer-events-none disabled:opacity-50
                  border-border
                `}
              />
            </div>
            <SearchInput value={searchQuery} onChange={setSearchQuery} placeholder='输入您的问题，检索相关知识片段...' />
          </div>
          <div className='flex items-end'>
            <Button variant='primary' size='md' onClick={handleSearch} disabled={searching || !searchQuery.trim()}>
              {searching ? (
                <>
                  <Search className='h-4 w-4 animate-pulse' />
                  检索中...
                </>
              ) : (
                <>
                  <Search className='h-4 w-4' />
                  搜索
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* ==================== 检索结果（原始返回体） ==================== */}
      <div className='rounded-xl border border-border bg-white p-6 shadow-sm space-y-4'>
        <div className='flex items-center gap-3'>
          <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10'>
            <Search className='h-4 w-4 text-accent' />
          </div>
          <h3 className='text-sm font-semibold'>检索结果</h3>
        </div>

        {searching ? (
          <div className='flex flex-col items-center justify-center py-12 text-muted'>
            <Search className='h-5 w-5 text-accent animate-pulse mb-3' />
            <p className='text-sm'>正在检索中...</p>
          </div>
        ) : hasSearched ? (
          <pre className='overflow-auto rounded-lg bg-surface-alt p-4 text-xs text-foreground whitespace-pre-wrap break-words max-h-[600px] border border-border-light'>
            {JSON.stringify(results, null, 2)}
          </pre>
        ) : (
          <div className='flex flex-col items-center justify-center py-12 text-muted'>
            <Search className='h-5 w-5 text-border-light mb-3' />
            <p className='text-sm'>输入关键词后点击搜索，结果将显示在此处</p>
          </div>
        )}
      </div>
    </div>
  )
}
