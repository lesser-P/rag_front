'use client';

// ============================================================
// ResultCard - 单条检索结果卡片
// ============================================================

import { FileText, Zap } from 'lucide-react';
import type { SearchResult } from '@/lib/rag-types';

interface ResultCardProps {
  result: SearchResult;
  index: number;
}

export function ResultCard({ result, index }: ResultCardProps) {
  return (
    <div className="rounded-lg border border-border bg-white p-4 transition-shadow hover:shadow-sm">
      {/* 头部：序号 + 来源文件 + 相关性 */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-accent/10 text-xs font-semibold text-accent">
            {index + 1}
          </span>
          <div className="flex items-center gap-1.5 min-w-0">
            <FileText className="h-3.5 w-3.5 flex-shrink-0 text-muted" />
            <span className="text-sm font-medium text-foreground truncate">
              {result.fileName}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Zap className="h-3 w-3 text-amber-500" />
          <span className="text-xs font-medium text-amber-600 tabular-nums">
            {(result.score * 100).toFixed(1)}%
          </span>
        </div>
      </div>

      {/* 内容 */}
      <p className="text-sm text-foreground/85 leading-relaxed whitespace-pre-wrap break-words">
        {result.content}
      </p>

      {/* 元信息 */}
      <div className="flex items-center gap-3 mt-3 pt-2 border-t border-border-light">
        <span className="text-xs text-muted">
          片段 #{result.chunkIndex + 1}
        </span>
      </div>
    </div>
  );
}
