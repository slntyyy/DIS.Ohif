import { Tooltip, TooltipTrigger, TooltipContent } from '@ohif/ui-next';
import React from 'react';

export function CornerInfoButton({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className="dis-corners"
          aria-label="四角信息"
          aria-pressed={visible}
          onClick={onToggle}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M10 11h2v6m-2 0h4M12 7v2" />
          </svg>
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">{visible ? '隐藏四角信息' : '显示四角信息'}</TooltipContent>
    </Tooltip>
  );
}
