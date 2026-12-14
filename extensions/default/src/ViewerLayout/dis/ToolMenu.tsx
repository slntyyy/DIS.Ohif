import React, { useEffect, useState } from 'react';
import { useSystem, useToolbar } from '@ohif/core';
import { Toolbar } from '../../Toolbar/Toolbar';

export function ToolMenu() {
  const { servicesManager } = useSystem();
  const { toolbarService } = servicesManager.services;
  const [section, setSection] = useState('primary');
  const [transform, setTransform] = useState(false);

  const { toolbarButtons } = useToolbar({ buttonSection: 'primary' });
  const ready = toolbarButtons.length > 0;
  useEffect(() => {
    if (!ready || transform) return;
    const tools = ['rotate-right', 'flipHorizontal'].filter(id => toolbarService.getButton(id));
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
        key={section}
      >
        <Toolbar buttonSection={section} />
      </div>
    </>
  );
}
