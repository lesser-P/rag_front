'use client';

// ============================================================
// FileUploader - 拖拽上传区域组件
//
// 选择文件后不会自动上传，而是展示文件预览，
// 用户需要点击「开始上传」按钮才真正触发上传，
// 这样可以在上传前先调整配置参数。
// ============================================================

import { useState, useRef, useCallback, type DragEvent } from 'react';
import { Upload, Loader2, File, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatFileSize } from '@/lib/rag-types';

interface FileUploaderProps {
  /** 用户点击上传按钮后调用，传入 File 对象 */
  onUpload: (file: File) => void;
  /** 是否正在上传中 */
  uploading?: boolean;
}

/** 已选择但尚未上传的文件信息 */
interface PendingFile {
  file: File;
  name: string;
  size: number;
}

export function FileUploader({
  onUpload,
  uploading = false,
}: FileUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [pendingFile, setPendingFile] = useState<PendingFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // ---- 选中文件（拖拽或点击） ----
  const selectFile = useCallback((file: File) => {
    setPendingFile({
      file,
      name: file.name,
      size: file.size,
    });
  }, []);

  const clearSelection = useCallback(() => {
    setPendingFile(null);
    // 清空 input 以便重新选择同名文件
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }, []);

  // ---- 拖拽事件 ----
  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) selectFile(file);
    },
    [selectFile],
  );

  // ---- 点击选择文件 ----
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) selectFile(file);
    },
    [selectFile],
  );

  // ---- 点击上传 ----
  const handleUploadClick = useCallback(() => {
    if (pendingFile) {
      onUpload(pendingFile.file);
    }
  }, [pendingFile, onUpload]);

  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
          <Upload className="h-4 w-4 text-accent" />
        </div>
        <h3 className="text-sm font-semibold">文件上传</h3>
      </div>

      {/* 拖拽 / 点击区域 */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !uploading && !pendingFile && inputRef.current?.click()}
        className={`
          relative flex cursor-pointer flex-col items-center justify-center
          rounded-lg border-2 border-dashed p-6 transition-colors
          ${!pendingFile
            ? isDragOver
              ? 'border-accent bg-accent/5'
              : 'border-border-light hover:border-accent/40 hover:bg-surface-alt'
            : 'border-accent/30 bg-accent/[0.02] cursor-default'
          }
          ${uploading ? 'pointer-events-none opacity-60' : ''}
        `}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={handleFileChange}
          accept=".pdf,.txt,.md,.docx,.csv"
          disabled={uploading}
        />

        {uploading ? (
          /* ---- 上传中 ---- */
          <div className="flex flex-col items-center gap-3 w-full">
            <Loader2 className="h-8 w-8 text-accent animate-spin" />
            <p className="text-sm text-muted">正在上传...</p>
          </div>
        ) : pendingFile ? (
          /* ---- 已选择文件，等待上传 ---- */
          <div className="flex items-center gap-3 w-full">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
              <File className="h-5 w-5 text-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{pendingFile.name}</p>
              <p className="text-xs text-muted">{formatFileSize(pendingFile.size)}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                clearSelection();
              }}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted hover:text-danger hover:bg-danger/10 transition-colors"
              title="移除文件"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          /* ---- 空状态 ---- */
          <div className="flex flex-col items-center gap-3 text-center">
            <Upload className="h-8 w-8 text-muted" />
            <div>
              <p className="text-sm text-muted">
                <span className="font-medium text-accent">点击选择文件</span>
                {' '}或拖拽文件到此处
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                支持 PDF、TXT、Markdown、Word、CSV
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 上传按钮 — 只有文件选中且未在上传时显示 */}
      {pendingFile && !uploading && (
        <div className="flex items-center gap-2">
          <div className="flex-1 text-xs text-muted">
            请确认上方的配置参数，然后点击上传
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={handleUploadClick}
          >
            <Upload className="h-3.5 w-3.5" />
            开始上传
          </Button>
        </div>
      )}
    </div>
  );
}
