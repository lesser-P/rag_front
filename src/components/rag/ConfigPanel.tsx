'use client';

// ============================================================
// ConfigPanel - Collection 输入面板
// ============================================================

import { Settings2, Library } from 'lucide-react';

interface ConfigPanelProps {
  collection: string;
  onCollectionChange: (collection: string) => void;
  disabled?: boolean;
}

export function ConfigPanel({
  collection,
  onCollectionChange,
  disabled = false,
}: ConfigPanelProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
          <Settings2 className="h-4 w-4 text-accent" />
        </div>
        <h3 className="text-sm font-semibold">配置参数</h3>
      </div>

      {/* Collection 输入框 */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted uppercase tracking-wider">
          Collection
        </p>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Library className="h-4 w-4 text-muted" />
          </span>
          <input
            type="text"
            value={collection}
            onChange={(e) => onCollectionChange(e.target.value)}
            disabled={disabled}
            placeholder="输入 collection 名称..."
            className={`
              w-full rounded-lg border bg-white pl-9 pr-3 py-2 text-sm
              placeholder:text-muted-foreground/50
              focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent
              disabled:pointer-events-none disabled:opacity-50
              border-border
            `}
          />
        </div>
      </div>
    </div>
  );
}
