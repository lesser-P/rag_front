'use client';

// ============================================================
// ResultsList - 检索结果列表容器
// ============================================================

import type { SearchResult } from '@/lib/rag-types';
import { ResultCard } from './ResultCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Search } from 'lucide-react';

interface ResultsListProps {
  results: SearchResult[];
  /** 是否正在检索 */
  searching: boolean;
  /** 是否已经检索过 */
  hasSearched: boolean;
  /** 总检索的片段数 */
  totalChunks?: number;
  /** 耗时 ms */
  elapsedMs?: number;
}

export function ResultsList({
  results,
  searching,
  hasSearched,
  totalChunks,
  elapsedMs,
}: ResultsListProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm space-y-4">
      {/* 标题栏 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
            <Search className="h-4 w-4 text-accent" />
          </div>
          <h3 className="text-sm font-semibold">检索结果</h3>
        </div>
        {hasSearched && !searching && (
          <div className="flex items-center gap-2 text-xs text-muted">
            {totalChunks != null && (
              <span>检索 {totalChunks} 个片段</span>
            )}
            {elapsedMs != null && (
              <>
                <span className="text-border">|</span>
                <span>耗时 {elapsedMs}ms</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* 状态：加载中 */}
      {searching && (
        <div className="flex flex-col items-center justify-center py-12 text-muted">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 mb-3">
            <Search className="h-5 w-5 text-accent animate-pulse" />
          </div>
          <p className="text-sm">正在检索中...</p>
        </div>
      )}

      {/* 状态：尚未检索 */}
      {!searching && !hasSearched && (
        <EmptyState
          title="尚未开始检索"
          description="上传文件并输入查询内容，然后点击搜索按钮开始检索。"
        />
      )}

      {/* 状态：检索后无结果 */}
      {!searching && hasSearched && results.length === 0 && (
        <EmptyState
          title="未找到相关结果"
          description="尝试更改查询关键词或上传更多相关文件。"
        />
      )}

      {/* 结果列表 */}
      {!searching && results.length > 0 && (
        <div className="space-y-3">
          {results.map((result, index) => (
            <ResultCard key={result.id} result={result} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
