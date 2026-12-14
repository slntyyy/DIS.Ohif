import type { ToolbarService } from '@ohif/core';

export const transformOrder = [
  'rotate-left', // 逆时针 90°
  'rotate-right', // 顺时针 90°
  'disRotate180', // 旋转 180°
  'flipHorizontal', // 水平翻转
  'flipVertical', // 垂直翻转
  'PlanarRotate', // 自由旋转
  'TrackballRotate', // 三维旋转
  'Reset', // 重置视图
];

export function registerTransforms(service: ToolbarService) {
  const rotate = service.getButton('rotate-right');
  const flip = service.getButton('flipHorizontal');
  if (!rotate || !flip) return [];
  service.register([
    {
      ...rotate,
      id: 'rotate-left',
      props: {
        ...rotate.props,
        label: '逆时针旋转',
        tooltip: '逆时针旋转 90°',
        commands: 'rotateViewportCCW',
      },
    },
    {
      ...rotate,
      id: 'disRotate180',
      props: {
        ...rotate.props,
        label: '旋转 180°',
        tooltip: '旋转 180°',
        commands: { commandName: 'rotateViewportCW', commandOptions: { rotation: 180 } },
      },
    },
    {
      ...flip,
      id: 'flipVertical',
      props: {
        ...flip.props,
        label: '垂直翻转',
        tooltip: '垂直翻转',
        commands: 'flipViewportVertical',
      },
    },
    {
      id: 'PlanarRotate',
      uiType: 'ohif.toolButton',
      props: {
        type: 'tool',
        icon: 'tool-rotate-right',
        label: '自由旋转',
        tooltip: '自由旋转（拖动影像）',
        commands: {
          commandName: 'setToolActiveToolbar',
          commandOptions: { toolName: 'PlanarRotate', toolGroupIds: ['default', 'mpr'] },
        },
        evaluate: 'evaluate.cornerstoneTool',
      },
    },
  ]);
  return transformOrder.filter(id => service.getButton(id));
}
