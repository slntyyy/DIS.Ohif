// 主菜单从左往右排列。要移动按钮，把对应的一行移到目标按钮之后。
// 当前模式未提供的工具会跳过，未列出的新工具按原顺序追加。
export const hiddenMainTools = ['MeasurementTools']; // 只在独立标注菜单显示

export const mainMenuOrder = [
  'Zoom', // 放大
  'Pan', // 移动
  'TrackballRotate', // 三维旋转
  'WindowLevel', // 窗宽窗位
  'Capture', // 图像捕获
  'DisCine', // 播放
  'Layout', // 布局
  'CornerInfo', // 四角信息
  'Crosshairs', // 十字线
  'MoreTools', // 更多工具
];
