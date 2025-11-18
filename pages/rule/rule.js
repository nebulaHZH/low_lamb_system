
const jiliArr = [
  '0-10',
  '10-20',
  '20-30',
  '30-40',
  '40-50',
  '50-60',
  '60-70',
  '70-80',
];
const jidianArr = [
  '0.0-0.5',
  '0.5-1.0',
  '1.0-1.5',
  '1.5-2.0',
  '2.0-2.5',
  '2.5-3.0',
  '3.0-3.5',
  '3.5-4.0',
];
const lijuArr = ['40', '18', '32', '20', '33', '48', '28', '38'];
const trainingwayArr = ['主动训练', '被动训练', '助力训练', '阻力训练'];
function getRandomNumber(n) {
  return Math.floor(Math.random() * n);
}
Page({
  data: {
    dataSource: Array.from({ length: 7 }).map((v, i) => ({
      key: i,
      jili: jiliArr[i],
      jidian: jidianArr[i],
      liju: lijuArr[i],
      extra: '测试',
      trainingway: trainingwayArr[getRandomNumber(trainingwayArr.length)],
    })),
    columns: [
      {
        title: '肌力值',
        dataIndex: 'jili',
        key: 'jili',
        width: 150,
        fixed: true,
      },
      {
        title: '肌电信号',
        dataIndex: 'jidian',
        key: 'jidian',
        textAlignRight: true,
        width: 200,
      },
      {
        title: '交互力矩',
        dataIndex: 'liju',
        key: 'liju',
        fixed: true,
        'textAlignRight': true,
        width: 200,
      },
      {
        title: '训练方式',
        dataIndex: 'trainingway',
        key: 'trainingway',
        width: 250,
      }
    ],
  },
  onLoad() {},
});
