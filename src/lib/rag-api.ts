// ============================================================
// RAG 后端 API 调用层
//
// 你在这里修改 BASE_URL 来匹配你的后端地址。
// 如果你的后端返回的字段名和这里不一样，
// 修改对应函数中的字段映射即可。
// ============================================================

import type { UploadedFile, Response } from './rag-types'

// ---- 后端基础地址 ----
// 你的后端是 localhost:7982，路径前缀是 /api/v1/rag
const BASE_URL = 'http://localhost:7982/api/v1/rag'

// ============================================================
// 1. 文件上传
// POST /api/v1/rag/upload
// Body: FormData { file, collection }
// ============================================================
export async function uploadFile(file: File, collection: string): Promise<Response<UploadedFile>> {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('collection', collection)

  const res = await fetch(`${BASE_URL}/upload`, {
    method: 'POST',
    // 注意：不要手动设置 Content-Type，
    // 浏览器会自动设为 multipart/form-data 并带上 boundary
    body: formData,
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(errText || `上传失败: ${res.status}`)
  }

  return res.json()
}

// ============================================================
// 2. 检索
// GET /api/v1/rag/search?query=xxx&collection=xxx
// ============================================================
export async function search(query: string, collection?: string): Promise<unknown> {
  const params = new URLSearchParams({ query })
  if (collection) {
    params.set('collection', collection)
  }

  const res = await fetch(`${BASE_URL}/search?${params.toString()}`)

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(errText || `检索失败: ${res.status}`)
  }

  return res.json()
}
