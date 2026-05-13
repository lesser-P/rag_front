'use client';

// ============================================================
// UploadedFilesList - 已上传文件列表组件
// ============================================================

import { FileText, Trash2, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import type { UploadedFile } from '@/lib/rag-types';
import { formatFileSize } from '@/lib/rag-types';
import { EmptyState } from '@/components/ui/EmptyState';

interface UploadedFilesListProps {
  files: UploadedFile[];
  onDelete: (fileId: string) => void;
  loading?: boolean;
}

const statusIcon = {
  uploading: <Loader2 className="h-3.5 w-3.5 text-info animate-spin" />,
  processing: <Loader2 className="h-3.5 w-3.5 text-warning animate-spin" />,
  done: <CheckCircle2 className="h-3.5 w-3.5 text-success" />,
  error: <AlertCircle className="h-3.5 w-3.5 text-danger" />,
};

const statusLabel = {
  uploading: '上传中',
  processing: '处理中',
  done: '已完成',
  error: '失败',
};

export function UploadedFilesList({
  files,
  onDelete,
  loading = false,
}: UploadedFilesListProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
          <FileText className="h-4 w-4 text-accent" />
        </div>
        <h3 className="text-sm font-semibold">
          已上传文件
          {files.length > 0 && (
            <span className="ml-2 text-xs font-normal text-muted">
              ({files.length})
            </span>
          )}
        </h3>
      </div>

      {loading && (
        <div className="flex justify-center py-8">
          <Loader2 className="h-5 w-5 text-muted animate-spin" />
        </div>
      )}

      {!loading && files.length === 0 && (
        <EmptyState
          title="暂无文件"
          description="上传文件后，它们将显示在此列表中。"
        />
      )}

      {!loading && files.length > 0 && (
        <div className="divide-y divide-border-light">
          {files.map((file, index) => (
            <div
              key={file.id ?? `file-${index}`}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-surface-alt">
                <FileText className="h-4 w-4 text-muted" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {file.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-muted">
                    {formatFileSize(file.size)}
                  </span>
                  <span className="text-xs text-border">|</span>
                  <span className="inline-flex items-center gap-1 text-xs">
                    {statusIcon[file.status]}
                    <span
                      className={
                        file.status === 'error'
                          ? 'text-danger'
                          : 'text-muted'
                      }
                    >
                      {statusLabel[file.status]}
                    </span>
                  </span>
                  {file.chunkCount && file.status === 'done' && (
                    <>
                      <span className="text-xs text-border">|</span>
                      <span className="text-xs text-muted">
                        {file.chunkCount} 片段
                      </span>
                    </>
                  )}
                </div>
                {file.status === 'error' && file.errorMessage && (
                  <p className="text-xs text-danger mt-0.5">
                    {file.errorMessage}
                  </p>
                )}
              </div>
              <button
                onClick={() => onDelete(file.id)}
                className="flex-shrink-0 rounded p-1.5 text-muted hover:bg-danger/10 hover:text-danger transition-colors"
                title="删除文件"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
