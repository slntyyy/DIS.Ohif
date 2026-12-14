import { Tooltip, TooltipTrigger, TooltipContent } from '@ohif/ui-next';
import React, { useEffect, useState } from 'react';

export function FullscreenButton() {
  const [active, setActive] = useState(Boolean(document.fullscreenElement));
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const sync = () => setActive(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  const label = active ? '退出全屏' : '全屏';
  const toggle = async () => {
    try {
      setFailed(false);
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      setFailed(true);
    }
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          className="dis-fullscreen"
          type="button"
          disabled={!document.fullscreenEnabled}
          aria-label={label}
          aria-pressed={active}
          onClick={toggle}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            {[0, 90, 180, 270].map(angle => (
              <path
                key={angle}
                transform={'rotate(' + angle + ' 12 12)'}
                d={
                  active ? 'M10 10H3l2.5-2.5-4-4 2-2 4 4L10 3Z' : 'M2 2h7L6.5 4.5l4 4-2 2-4-4L2 9Z'
                }
              />
            ))}
          </svg>
        </button>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {!document.fullscreenEnabled || failed ? '当前浏览器未允许全屏' : label}
      </TooltipContent>
    </Tooltip>
  );
}
