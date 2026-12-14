import { formatWindowLevel, getVOIStep, getVOILUTLabel } from '../utils/voiLUTFunction';

function item(id: string, label: string, contentF: (props: any) => string) {
  return { id, label, inheritsFrom: 'ohif.overlayItem', contentF };
}

function field(id: string, label: string, formatter?: string) {
  return item(id, label, ({ instance, referenceInstance, displaySet, formatters }) => {
    const value = instance?.[id] ?? referenceInstance?.[id] ?? displaySet?.[id];
    if (value == null || value === '') return '';
    return formatter ? formatters[formatter](value) : String(value);
  });
}

export default {
  'viewportOverlay.topLeft': [
    field('PatientName', '姓名：', 'formatPN'),
    field('PatientID', '患者编号：'),
    field('PatientAge', '年龄：'),
    field('PatientSex', '性别：'),
  ],
  'viewportOverlay.topRight': [
    field('StudyDescription', '检查描述：'),
    field('AccessionNumber', '检查号：'),
    field('StudyDate', '检查日期：', 'formatDate'),
    field('AcquisitionTime', '采集时间：', 'formatTime'),
    item('ZoomLevel', '缩放比例：', ({ scale }) => scale.toFixed(2) + '倍'),
  ],
  'viewportOverlay.bottomLeft': [
    item('InstanceNumber', '图像编号：', ({ instanceNumber, imageSliceData }) => {
      const { imageIndex, numberOfSlices } = imageSliceData;
      const position = imageIndex + 1 + '/' + numberOfSlices;
      return instanceNumber == null ? position : instanceNumber + ' (' + position + ')';
    }),
    field('SeriesNumber', '序列号：'),
    item('WindowLevel', '', ({ voi, viewportData }) => {
      const {
        windowWidth,
        windowCenter,
        VOILUTFunction,
        voiLUTSequenceApplied,
        displaySetInstanceUID,
      } = voi;
      if (typeof windowWidth !== 'number' || typeof windowCenter !== 'number') return '';
      const step = voiLUTSequenceApplied
        ? undefined
        : getVOIStep(viewportData?.data, displaySetInstanceUID);
      const { width, center } = formatWindowLevel(windowWidth, windowCenter, step);
      const label = getVOILUTLabel(VOILUTFunction, voiLUTSequenceApplied);
      return (label ? label + ' ' : '') + '窗宽：' + width + '  窗位：' + center;
    }),
  ],
  'viewportOverlay.bottomRight': [field('InstitutionName', '医院名称：')],
};
