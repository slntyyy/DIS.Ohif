import React, { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useCine, useViewportGrid } from '@ohif/ui-next';

type Props = {
  host: Element;
  viewportId: string;
  value: number;
  total: number;
  onChange: (index: number) => void;
  loaded?: Uint8Array;
};

export function DisSliceBar(props: Props) {
  const [{ activeViewportId }] = useViewportGrid();
  const [{ cines }, service] = useCine();
  const { viewportId } = props;
  const cine = cines[viewportId];
  React.useEffect(() => {
    if (activeViewportId !== viewportId && cine?.isPlaying) {
      service.setCine({ id: viewportId, frameRate: cine.frameRate, isPlaying: false });
    }
  }, [activeViewportId, viewportId, cine?.isPlaying, cine?.frameRate, service]);
  return createPortal(
    <SliceRange
      {...props}
      active={activeViewportId === viewportId}
    />,
    props.host
  );
}

function SliceRange({
  viewportId,
  value,
  total,
  onChange,
  loaded,
  active,
}: Props & { active: boolean }) {
  const loadedCount = useMemo(() => loaded?.reduce((sum, byte) => sum + byte, 0) ?? 0, [loaded]);
  const [{ isCineEnabled, cines }, service] = useCine();
  const cine = cines[viewportId];
  const playing = !!cine?.isPlaying;
  const fps = cine?.frameRate || 30;
  const update = (isPlaying: boolean, frameRate = fps) =>
    service.setCine({ id: viewportId, isPlaying, frameRate });
  const current = value + 1;
  const range = (label: string) => (
    <input
      type="range"
      aria-label={label}
      aria-valuetext={current + ' / ' + total}
      min={0}
      max={total - 1}
      step={1}
      value={value}
      onChange={event => onChange(event.currentTarget.valueAsNumber)}
    />
  );
  return (
    <div className="dis-viewport-controls">
      {loaded && loaded.length === total && loadedCount < total && (
        <div className="dis-load-progress">
          <progress
            aria-label="序列资源加载"
            value={loadedCount}
            max={total}
          />
          <span>
            已加载 {loadedCount} / {total} · {Math.floor((100 * loadedCount) / total)}%
          </span>
        </div>
      )}
      {active && isCineEnabled && (
        <div
          className="dis-cine"
          onPointerDown={e => e.stopPropagation()}
        >
          <button
            aria-label={playing ? '暂停' : '继续播放'}
            onClick={() => update(!playing)}
          >
            {playing ? '❚❚' : '▶'}
          </button>
          <select
            aria-label="播放帧率"
            value={fps}
            onChange={e => update(playing, Number(e.target.value))}
          >
            {Array.from(new Set([1, 5, 10, 15, 24, 30, 60, fps]))
              .sort((a, b) => a - b)
              .map(n => (
                <option
                  key={n}
                  value={n}
                >
                  {n} fps
                </option>
              ))}
          </select>
          {range('播放进度')}
          <span>
            {current} / {total}
          </span>
          <button
            aria-label="上一帧"
            onClick={() => onChange((value + total - 1) % total)}
          >
            ◀
          </button>
          <button
            aria-label="下一帧"
            onClick={() => onChange((value + 1) % total)}
          >
            ▶
          </button>
          <button
            aria-label="关闭播放"
            onClick={() => {
              update(false);
              service.setIsCineEnabled(false);
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
