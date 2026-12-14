import { Playback, LayoutMenu } from './ViewerControls';
import React, { useEffect, useState } from 'react';
import { useSystem, useToolbar } from '@ohif/core';
import { Toolbar } from '../../Toolbar/Toolbar';

import { CornerInfoButton } from './CornerInfoButton';
import { registerTransforms } from './transformTools';
import { mainMenuOrder, hiddenMainTools } from './mainMenuOrder';

export function ToolMenu() {
  const [visible, setVisible] = useState(true);
  function arrange(buttons: React.ReactElement[]) {
    const entries = new Map(buttons.map(button => [String(button.key), button]));
    entries.set('DisCine', <Playback key='DisCine'/>);
    if(entries.has('Layout')) entries.set('Layout', <LayoutMenu key='Layout'/>);
    hiddenMainTools.forEach(id => entries.delete(id));
    entries.set(
      'CornerInfo',
      <CornerInfoButton
        key="CornerInfo"
        visible={visible}
        onToggle={() => setVisible(value => !value)}
      />
    );
    const ordered = mainMenuOrder.map(id => {
      const button = entries.get(id);
      entries.delete(id);
      return button;
    });
    return [...ordered, ...entries.values()];
  }
  const { servicesManager } = useSystem();
  const { toolbarService } = servicesManager.services;
  const [section, setSection] = useState('primary');
  const [transform, setTransform] = useState(false);

  const { toolbarButtons } = useToolbar({ buttonSection: 'primary' });
  const ready = toolbarButtons.length > 0;
  useEffect(() => {
    if (!ready || transform) return;
    const tools = registerTransforms(toolbarService);
    if (tools.length) {
      toolbarService.updateSection('disTransform', tools);
      setTransform(true);
    }
  }, [toolbarService, ready, transform]);

  const tabs = [['primary', '主菜单']];
  if (toolbarService.getButton('MeasurementTools')) {
    tabs.push(['MeasurementTools', '标注']);
  }
  if (transform) {
    tabs.push(['disTransform', '翻转/旋转']);
  }

  return (
    <>
      <nav
        className="dis-tabs"
        aria-label="工具分组"
      >
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={section === id}
            onClick={() => setSection(id)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div
        className="dis-tools"
        data-corners={visible}
        key={section}
      >
        <Toolbar
          buttonSection={section}
          arrange={section === 'primary' ? arrange : undefined}
        />
      </div>
    </>
  );
}
