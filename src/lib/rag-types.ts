// ============================================================
// RAG 模块类型定义
// ============================================================

/** 文件类型 */
export type FileType = 'pdf' | 'txt' | 'md' | 'docx' | 'csv'

export interface Response<T = unknown> {
  code: number
  message: string
  data?: T
}

/** 上传后的文件信息 */
export interface UploadedFile {
  id: string
  name: string
  size: number // bytes
  type: FileType
  collection: string
  chunkCount?: number
  status: 'uploading' | 'processing' | 'done' | 'error'
  errorMessage?: string
  uploadedAt: string
}

/** 单条检索结果 */
export interface SearchResult {
  id: string
  content: string
  score: number
  fileName: string
  fileType: FileType
  chunkIndex: number
  metadata?: Record<string, string>
}

/** 文件类型选项 */
export const FILE_TYPE_OPTIONS: { value: FileType; label: string }[] = [
  { value: 'pdf', label: 'PDF' },
  { value: 'txt', label: 'TXT' },
  { value: 'md', label: 'Markdown' },
  { value: 'docx', label: 'Word' },
  { value: 'csv', label: 'CSV' },
]

/** 文件大小格式化 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
