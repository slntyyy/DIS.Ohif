import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

type Side = 'left' | 'right';

export function useMobileLayout(left: boolean, right: boolean) {
  const [drawer, setDrawer] = useState<Side | null>(null);
  const [browserKey, setBrowserKey] = useState(0);
  const { i18n } = useTranslation();
  const zh = i18n.language?.startsWith('zh');

  useEffect(() => {
    if (!drawer) {
      return;
    }
    if (drawer === 'left' ? !left : !right) {
      setDrawer(null);
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setDrawer(null);
      }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [drawer, left, right]);

  const option = (side: Side, title: string, icon: string) => ({
    title,
    icon,
    onClick: () => setDrawer(current => (current === side ? null : side)),
  });
  return {
    menu: [
      ...(left ? [option('left', zh ? '检查' : 'Studies', 'settings-study-list')] : []),
      ...(right ? [option('right', zh ? '面板' : 'Panels', 'panel-right')] : []),
    ],
    root: { className: 'dis-viewer', 'data-drawer': drawer },
    browserKey,
    panel: (side: Side) => ({
      // Keep the study browser mounted to supply the filmstrip even with its drawer hidden.
      isExpanded: side === 'left' || drawer === side,
      expandedWidth: 280,
      onOpen: () => setDrawer(side),
      onClose: () => {
        setDrawer(current => (current === side ? null : current));
        // The native close arrow unmounts the study browser. Restore it behind the drawer.
        if (side === 'left') setBrowserKey(key => key + 1);
      },
    }),
    controls: (
      <>
        {drawer && (
          <button
            type="button"
            className="dis-shade"
            aria-label={zh ? '关闭面板' : 'Close panel'}
            onClick={() => setDrawer(null)}
          />
        )}
      </>
    ),
  };
}
