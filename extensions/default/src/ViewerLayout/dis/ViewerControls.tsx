import React, { useState } from 'react';
import { useSystem } from '@ohif/core';
import { Popover, PopoverTrigger, PopoverContent, useCine, useViewportGrid } from '@ohif/ui-next';
import './controls.css';

export function Playback() {
  const [{ activeViewportId: id }] = useViewportGrid();
  const [{ cines, isCineEnabled }, service] = useCine();
  const playing = isCineEnabled && !!cines[id]?.isPlaying;
  const label = playing ? '暂停播放' : '播放';
  function toggle() {
    if (!isCineEnabled) service.setIsCineEnabled(true);
    service.setCine({ id, isPlaying: !playing, frameRate: cines[id]?.frameRate || 30 });
  }
  return (
    <button
      className="dis-command"
      title={label}
      aria-label={label}
      aria-pressed={playing}
      onClick={toggle}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 3v18l13-9z'} />
      </svg>
    </button>
  );
}

const grids = [
  [1, 1],
  [1, 2],
  [2, 1],
  [2, 2],
  [1, 3],
  [3, 1],
  [4, 1],
  [1, 4],
  [2, 3],
  [3, 2],
  [3, 3],
  [3, 4],
];
export function LayoutMenu() {
  const [open, setOpen] = useState(false);
  const { servicesManager, commandsManager } = useSystem();
  const [{ layout }] = useViewportGrid();
  const generate = servicesManager.services.customizationService.getCustomization(
    'layoutSelector.advancedPresetGenerator'
  );
  const presets = open ? generate?.({ servicesManager }) || [] : [];
  function run(commandName: string, commandOptions: Record<string, unknown>) {
    setOpen(false);
    commandsManager.run({ commandName, commandOptions });
  }
  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
    >
      <PopoverTrigger asChild>
        <button
          className="dis-command"
          title="改变布局"
          aria-label="改变布局"
        >
          <svg
            viewBox="0 0 26 26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect
              x="2"
              y="3"
              width="22"
              height="17"
              rx="1"
            />
            <path d="M13 3v17M2 11.5h22M7 23h12" />
          </svg>
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="dis-layout"
        sideOffset={9}
        collisionPadding={6}
      >
        <section>
          <h3>序列</h3>
          <div>
            {grids.map(([numRows, numCols]) => {
              const title = numRows + ' 行 ' + numCols + ' 列';
              return (
                <button
                  key={title}
                  title={title}
                  aria-label={title}
                  aria-pressed={layout?.numRows === numRows && layout?.numCols === numCols}
                  onClick={() => run('setViewportGridLayout', { numRows, numCols })}
                >
                  <span style={{ gridTemplateColumns: 'repeat(' + numCols + ',1fr)' }}>
                    {Array.from({ length: numRows * numCols }, (_, i) => (
                      <i key={i} />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
        {['影像', 'MPR/3D', '检查对照'].map(group => {
          const items = presets.filter(
            ({ commandOptions: { protocolId: id } }) =>
              group ===
              (/frame|stack/.test(id) ? '影像' : /prior|compar/.test(id) ? '检查对照' : 'MPR/3D')
          );
          return (
            items.length > 0 && (
              <section
                key={group}
                style={{ order: group === '影像' ? -1 : 0 }}
              >
                <h3>{group}</h3>
                <div>
                  {items.map(({ title, commandOptions, disabled }) => {
                    const id = commandOptions.protocolId;
                    return (
                      <button
                        key={id}
                        title={title}
                        aria-label={title}
                        disabled={disabled}
                        onClick={() =>
                          run('setHangingProtocol', {
                            ...commandOptions,
                            restoreCachedLayout: false,
                          })
                        }
                      >
                        <span>
                          {{
                            '@ohif/frameView': '分帧',
                            mpr: 'MPR',
                            fourUp: '3D 四格',
                            main3D: '3D 主视',
                            primary3D: '3D 优先',
                            only3D: '3D',
                            primaryAxial: '轴位',
                          }[id] || title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
