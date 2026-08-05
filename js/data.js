/**
 * AR勤俭探秘区 - 数据配置文件
 * 包含所有探秘站点、答题、徽章等内容数据
 */

const APP_CONFIG = {
  title: 'AR勤俭探秘区',
  subtitle: '勤俭节约传统美德AR互动体验',
  intro: '通过AR增强现实技术，探索勤俭节约的传统美德。扫描标记、观看3D场景、答题闯关、收集徽章，成为勤俭小达人！',
  totalStations: 5,
  completionTitle: '勤俭小达人',
  completionMessage: '恭喜你完成了所有探秘任务！你已经深入了解了勤俭节约的传统美德，希望你在日常生活中继续践行勤俭精神。',
  storageKey: 'ar_thrift_progress_v1'
};

const STATIONS = [
  {
    id: 'grain',
    index: 0,
    name: '粒粒皆辛苦',
    theme: '粮食节约',
    markerValue: 0,
    color: '#E8A735',
    gradient: 'linear-gradient(135deg, #F4D03F, #E8A735)',
    icon: '🌾',
    description: '每一粒粮食都来之不易，从播种到收获凝聚着无数汗水',
    story: '谁知盘中餐，粒粒皆辛苦。一粒大米从播种到餐桌，需要经过育秧、插秧、施肥、收割、脱粒、加工等20多道工序，历时约120天。我国每年餐饮浪费的粮食约340~360亿斤，相当于3000万至5000万人一年的口粮。',
    arScene: {
      title: '稻浪飘香',
      elements: [
        { type: 'plane', position: '0 0 0', rotation: '-90 0 0', width: 3, height: 3, color: '#8B7355' },
        { type: 'cone', position: '-0.6 0.4 -0.3', 'radius-bottom': 0.05, 'radius-top': 0.15, height: 0.8, color: '#228B22' },
        { type: 'cone', position: '0 0.4 0', 'radius-bottom': 0.05, 'radius-top': 0.15, height: 0.8, color: '#32CD32' },
        { type: 'cone', position: '0.6 0.4 0.3', 'radius-bottom': 0.05, 'radius-top': 0.15, height: 0.8, color: '#228B22' },
        { type: 'cone', position: '-0.3 0.35 0.4', 'radius-bottom': 0.05, 'radius-top': 0.12, height: 0.7, color: '#32CD32' },
        { type: 'sphere', position: '0 1.6 0', radius: 0.25, color: '#FFD700', animation: 'property: rotation; to: 0 360 0; loop: true; dur: 20000' },
        { type: 'text', position: '0 2.2 0', value: '粒粒皆辛苦', color: '#FFD700', width: 5, align: 'center' }
      ]
    },
    quiz: {
      question: '一粒大米从播种到餐桌大约需要多少天？',
      options: ['30天', '60天', '120天', '200天'],
      correctAnswer: 2,
      explanation: '一粒大米从播种到收获大约需要120天，经过20多道工序才能到达我们的餐桌，每一粒都来之不易。'
    },
    badge: {
      name: '惜粮徽章',
      icon: '🌾',
      description: '了解粮食来之不易，承诺珍惜每一粒粮食'
    }
  },
  {
    id: 'water',
    index: 1,
    name: '滴水成河',
    theme: '节约用水',
    markerValue: 5,
    color: '#4A90D9',
    gradient: 'linear-gradient(135deg, #5DADE2, #2E86C1)',
    icon: '💧',
    description: '水是生命之源，每一滴水都值得珍惜',
    story: '滴水成河，聚沙成塔。一个滴水的水龙头每天可浪费约70升水。刷牙时关掉水龙头，每次可节约6升水。地球表面71%被水覆盖，但淡水仅占2.5%，可直接利用的淡水资源不到1%。',
    arScene: {
      title: '水滴石穿',
      elements: [
        { type: 'cylinder', position: '0 0 0', radius: 1, height: 0.08, color: '#2E86C1', opacity: 0.7 },
        { type: 'sphere', position: '-0.4 1 0', radius: 0.15, color: '#00BFFF', animation: 'property: position; to: -0.4 0.2 0; dir: alternate; loop: true; dur: 2000' },
        { type: 'sphere', position: '0 1.3 0', radius: 0.12, color: '#1E90FF', animation: 'property: position; to: 0 0.2 0; dir: alternate; loop: true; dur: 2500' },
        { type: 'sphere', position: '0.4 0.8 0', radius: 0.18, color: '#00BFFF', animation: 'property: position; to: 0.4 0.2 0; dir: alternate; loop: true; dur: 1800' },
        { type: 'text', position: '0 2 0', value: '滴水成河', color: '#00BFFF', width: 5, align: 'center' }
      ]
    },
    quiz: {
      question: '刷牙时关掉水龙头，每次可节约多少升水？',
      options: ['1升', '3升', '6升', '10升'],
      correctAnswer: 2,
      explanation: '刷牙时关掉水龙头，每次可节约约6升水。如果全国人每天刷牙都关水，一年节约的水量相当于几十个西湖！'
    },
    badge: {
      name: '节水徽章',
      icon: '💧',
      description: '懂得水资源珍贵，承诺节约每一滴水'
    }
  },
  {
    id: 'recycle',
    index: 2,
    name: '变废为宝',
    theme: '循环利用',
    markerValue: 10,
    color: '#4CAF50',
    gradient: 'linear-gradient(135deg, #66BB6A, #388E3C)',
    icon: '♻️',
    description: '垃圾是放错位置的资源，变废为宝让生活更美好',
    story: '变废为宝，物尽其用。回收1吨废纸可生产850公斤再生纸，挽救17棵大树。回收1吨塑料瓶可节约6吨石油。一个玻璃瓶回收再利用所节省的能量，可以让一台电脑运行30分钟。',
    arScene: {
      title: '循环再生',
      elements: [
        { type: 'box', position: '-0.6 0.3 0', width: 0.4, height: 0.6, depth: 0.4, color: '#2196F3' },
        { type: 'box', position: '0 0.3 0', width: 0.4, height: 0.6, depth: 0.4, color: '#4CAF50' },
        { type: 'box', position: '0.6 0.3 0', width: 0.4, height: 0.6, depth: 0.4, color: '#FF9800' },
        { type: 'octahedron', position: '0 1.2 0', radius: 0.25, color: '#4CAF50', animation: 'property: rotation; to: 360 360 0; loop: true; dur: 8000' },
        { type: 'text', position: '0 1.9 0', value: '变废为宝', color: '#4CAF50', width: 5, align: 'center' }
      ]
    },
    quiz: {
      question: '回收1吨废纸可以挽救多少棵大树？',
      options: ['5棵', '10棵', '17棵', '25棵'],
      correctAnswer: 2,
      explanation: '回收1吨废纸可生产850公斤再生纸，挽救17棵大树。废纸是最有价值的可回收资源之一。'
    },
    badge: {
      name: '环保徽章',
      icon: '♻️',
      description: '学会垃圾分类，践行变废为宝的理念'
    }
  },
  {
    id: 'energy',
    index: 3,
    name: '随手关灯',
    theme: '节约能源',
    markerValue: 15,
    color: '#FFC107',
    gradient: 'linear-gradient(135deg, #FFD54F, #FF8F00)',
    icon: '💡',
    description: '节约一度电，点亮一片天',
    story: '随手关灯，节约能源。待机功耗占家庭用电的5%至10%。一个家庭如果将白炽灯换成LED灯，每年可节约电费数百元。节约1度电相当于减少约0.997千克二氧化碳排放，也相当于节约0.4千克标准煤。',
    arScene: {
      title: '光明守护',
      elements: [
        { type: 'sphere', position: '0 0.9 0', radius: 0.3, color: '#FFEB3B', opacity: 0.85, animation: 'property: scale; to: 1.1 1.1 1.1; dir: alternate; loop: true; dur: 1500' },
        { type: 'cylinder', position: '0 0.4 0', radius: 0.06, height: 0.3, color: '#9E9E9E' },
        { type: 'box', position: '0 0.15 0', width: 0.8, height: 0.05, depth: 0.8, color: '#616161' },
        { type: 'cone', position: '0 0.55 0', 'radius-bottom': 0.08, 'radius-top': 0.15, height: 0.15, color: '#757575' },
        { type: 'text', position: '0 1.7 0', value: '随手关灯', color: '#FFC107', width: 5, align: 'center' }
      ]
    },
    quiz: {
      question: '节约1度电大约可减少多少千克二氧化碳排放？',
      options: ['0.3千克', '0.5千克', '1千克', '2千克'],
      correctAnswer: 2,
      explanation: '节约1度电相当于减少约0.997千克二氧化碳排放，约1千克，同时节约0.4千克标准煤。'
    },
    badge: {
      name: '节能徽章',
      icon: '💡',
      description: '养成随手关灯习惯，做节能小卫士'
    }
  },
  {
    id: 'cleanplate',
    index: 4,
    name: '光盘行动',
    theme: '拒绝浪费',
    markerValue: 20,
    color: '#FF5722',
    gradient: 'linear-gradient(135deg, #FF7043, #D84315)',
    icon: '🍽️',
    description: '光盘行动，从我做起，拒绝舌尖上的浪费',
    story: '光盘行动，拒绝浪费。我国每年在餐桌上浪费的粮食约340至360亿斤。如果每人每天减少浪费一粒米，全国一年可节约约1400万斤粮食。光盘不仅是一种美德，更是一种责任。',
    arScene: {
      title: '光盘荣耀',
      elements: [
        { type: 'cylinder', position: '0 0.03 0', radius: 0.65, height: 0.04, color: '#FFFFFF' },
        { type: 'cylinder', position: '0 0.03 0', radius: 0.55, height: 0.05, color: '#F5F5F5' },
        { type: 'torus', position: '0 0.1 0', radius: 0.6, 'radius-tubular': 0.025, color: '#FFD700', animation: 'property: rotation; to: 0 360 0; loop: true; dur: 12000' },
        { type: 'text', position: '0 1 0', value: '光盘行动', color: '#FF5722', width: 5, align: 'center' },
        { type: 'text', position: '0 1.5 0', value: '从我做起', color: '#FFD700', width: 4, align: 'center' }
      ]
    },
    quiz: {
      question: '我国每年在餐桌上浪费的粮食约有多少亿斤？',
      options: ['100~150亿斤', '200~250亿斤', '340~360亿斤', '500亿斤以上'],
      correctAnswer: 2,
      explanation: '我国每年餐饮浪费的粮食约340至360亿斤，相当于3000万至5000万人一年的口粮，触目惊心！'
    },
    badge: {
      name: '光盘徽章',
      icon: '🍽️',
      description: '践行光盘行动，拒绝舌尖上的浪费'
    }
  }
];

/**
 * 获取指定ID的站点数据
 */
function getStationById(id) {
  return STATIONS.find(s => s.id === id);
}

/**
 * 获取指定索引的站点数据
 */
function getStationByIndex(index) {
  return STATIONS.find(s => s.index === index);
}
