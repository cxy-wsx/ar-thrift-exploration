/**
 * AR勤俭探秘区 - AR场景管理器
 * 使用 AR.js + A-Frame 实现 AR 场景漫游和标记识别
 * 支持摄像头AR模式和演示模式（无需摄像头）
 */

const ARManager = {
  container: null,
  currentStation: null,
  currentMode: 'ar',
  scene: null,
  markerFoundCallback: null,
  cameraCheckTimer: null,

  /**
   * 初始化 AR 管理器
   */
  init(container) {
    this.container = container;
  },

  /**
   * 设置模式（AR / 演示）
   */
  setMode(mode) {
    if (this.currentMode === mode) return;
    this.currentMode = mode;

    // 更新 UI 按钮状态
    const arBtn = document.getElementById('mode-ar');
    const demoBtn = document.getElementById('mode-demo');
    if (arBtn) arBtn.classList.toggle('active', mode === 'ar');
    if (demoBtn) demoBtn.classList.toggle('active', mode === 'demo');

    // 重新渲染场景
    if (this.currentStation) {
      this.showStation(this.currentStation, mode);
    }
  },

  /**
   * 显示指定站点的 AR 内容
   */
  showStation(station, mode) {
    this.cleanup();
    this.currentStation = station;
    this.currentMode = mode || this.currentMode;

    // 更新标题
    document.getElementById('ar-station-name').textContent = station.icon + ' ' + station.name;

    if (this.currentMode === 'ar') {
      this.createARScene(station);
    } else {
      this.createDemoScene(station);
    }
  },

  /**
   * 创建摄像头 AR 场景
   */
  createARScene(station) {
    // 检查 A-Frame 和 AR.js 是否已加载
    if (typeof AFRAME === 'undefined') {
      this.showToast('AR库未加载，已切换到演示模式');
      this.setMode('demo');
      return;
    }

    // 检查是否为 HTTPS 或 localhost（摄像头需要安全上下文）
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      this.showToast('摄像头需要HTTPS环境，已切换到演示模式');
      this.setMode('demo');
      return;
    }

    const scene = document.createElement('a-scene');
    scene.setAttribute('embedded', '');
    scene.setAttribute('arjs', 'sourceType: webcam; detectionMode: mono; matrixCodeType: 3x3; debugUIEnabled: false; trackingMethod: best;');
    scene.setAttribute('renderer', 'logarithmicDepthBuffer: true; antialias: true; alpha: true;');
    scene.setAttribute('vr-mode-ui', 'enabled: false');
    scene.setAttribute('loading-screen', 'enabled: false');
    scene.style.width = '100%';
    scene.style.height = '100%';
    scene.style.position = 'absolute';
    scene.style.top = '0';
    scene.style.left = '0';

    // 创建标记
    const marker = document.createElement('a-marker');
    marker.setAttribute('type', 'barcode');
    marker.setAttribute('value', station.markerValue);
    marker.id = 'station-marker';

    // 添加 3D 内容到标记
    const contentGroup = this.createContent(station);
    marker.appendChild(contentGroup);

    // 标记检测事件
    marker.addEventListener('markerFound', () => {
      this.handleMarkerFound(station);
    });
    marker.addEventListener('markerLost', () => {
      this.handleMarkerLost();
    });

    scene.appendChild(marker);

    // 摄像头
    const camera = document.createElement('a-entity');
    camera.setAttribute('camera', '');
    scene.appendChild(camera);

    this.scene = scene;
    this.container.appendChild(scene);

    // 显示扫描提示
    document.getElementById('ar-scan-hint').style.display = 'block';
    document.getElementById('ar-overlay').style.display = 'none';

    // 摄像头初始化超时检测
    this.cameraCheckTimer = setTimeout(() => {
      const video = this.container.querySelector('video');
      if (!video || video.readyState < 2) {
        this.showToast('摄像头未就绪，可尝试演示模式');
      }
    }, 8000);
  },

  /**
   * 创建演示模式场景（无需摄像头）
   */
  createDemoScene(station) {
    if (typeof AFRAME === 'undefined') {
      this.showToast('3D库未加载');
      return;
    }

    const scene = document.createElement('a-scene');
    scene.setAttribute('embedded', '');
    scene.setAttribute('renderer', 'antialias: true; alpha: true;');
    scene.setAttribute('vr-mode-ui', 'enabled: false');
    scene.setAttribute('loading-screen', 'enabled: false');
    scene.style.width = '100%';
    scene.style.height = '100%';
    scene.style.position = 'absolute';
    scene.style.top = '0';
    scene.style.left = '0';
    scene.style.background = '#1a1a2e';

    // 环境光
    const ambientLight = document.createElement('a-light');
    ambientLight.setAttribute('type', 'ambient');
    ambientLight.setAttribute('color', '#ffffff');
    ambientLight.setAttribute('intensity', '0.7');
    scene.appendChild(ambientLight);

    // 方向光
    const dirLight = document.createElement('a-light');
    dirLight.setAttribute('type', 'directional');
    dirLight.setAttribute('position', '0.5 2 1');
    dirLight.setAttribute('intensity', '0.8');
    dirLight.setAttribute('color', '#fff8e1');
    scene.appendChild(dirLight);

    // 点光源（增加色彩氛围）
    const pointLight = document.createElement('a-light');
    pointLight.setAttribute('type', 'point');
    pointLight.setAttribute('position', '0 2 0');
    pointLight.setAttribute('intensity', '0.5');
    pointLight.setAttribute('color', station.color);
    scene.appendChild(pointLight);

    // 地面参考平面
    const ground = document.createElement('a-plane');
    ground.setAttribute('position', '0 -0.02 0');
    ground.setAttribute('rotation', '-90 0 0');
    ground.setAttribute('width', '5');
    ground.setAttribute('height', '5');
    ground.setAttribute('color', '#2a2a3e');
    ground.setAttribute('opacity', '0.6');
    ground.setAttribute('transparent', 'true');
    // 网格效果
    const grid = document.createElement('a-entity');
    grid.setAttribute('grid', 'size: 5; divisions: 10; color: #3a3a4e');
    scene.appendChild(grid);

    // 自动旋转的内容组
    const rotator = document.createElement('a-entity');
    rotator.setAttribute('animation', 'property: rotation; to: 0 360 0; loop: true; dur: 40000; easing: linear');

    const contentGroup = this.createContent(station);
    rotator.appendChild(contentGroup);
    scene.appendChild(rotator);

    // 地面
    scene.appendChild(ground);

    // 摄像头（可拖动旋转视角）
    const camera = document.createElement('a-entity');
    camera.setAttribute('camera', 'fov: 55');
    camera.setAttribute('position', '0 1.8 3.5');
    camera.setAttribute('look-controls', 'pointerLockEnabled: false; reverseMouseDrag: true');
    scene.appendChild(camera);

    this.scene = scene;
    this.container.appendChild(scene);

    // 演示模式直接显示内容信息（无需扫描标记）
    this.handleMarkerFound(station);

    // 隐藏扫描提示
    document.getElementById('ar-scan-hint').style.display = 'none';
  },

  /**
   * 从站点数据创建 3D 内容实体
   */
  createContent(station) {
    const group = document.createElement('a-entity');
    group.setAttribute('position', '0 0 0');

    station.arScene.elements.forEach(el => {
      let entity;

      if (el.type === 'text') {
        // 使用 Canvas 纹理渲染中文文字（A-Frame 默认字体不支持中文）
        entity = this.createTextEntity(el);
      } else {
        entity = document.createElement(`a-${el.type}`);

        // 设置所有属性
        Object.keys(el).forEach(key => {
          if (key !== 'type') {
            const value = el[key];
            entity.setAttribute(key, typeof value === 'number' ? String(value) : value);
          }
        });

        // 如果有透明度，设置 transparent
        if (el.opacity !== undefined) {
          entity.setAttribute('transparent', 'true');
        }
      }

      group.appendChild(entity);
    });

    return group;
  },

  /**
   * 创建中文文字实体（使用 Canvas 纹理）
   */
  createTextEntity(el) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = el.color || '#FFFFFF';
    ctx.font = 'bold 56px "Microsoft YaHei", "PingFang SC", "SimHei", "Heiti SC", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(el.value, 256, 64);

    const dataUrl = canvas.toDataURL();
    const entity = document.createElement('a-image');
    entity.setAttribute('src', dataUrl);
    entity.setAttribute('position', el.position || '0 1 0');
    const w = el.width || 3;
    entity.setAttribute('width', String(w));
    entity.setAttribute('height', String(w * 0.25));
    entity.setAttribute('transparent', 'true');
    entity.setAttribute('side', 'double');
    return entity;
  },

  /**
   * 标记被发现时的处理
   */
  handleMarkerFound(station) {
    // 隐藏扫描提示
    const hint = document.getElementById('ar-scan-hint');
    if (hint) hint.style.display = 'none';

    // 显示已识别指示器
    const indicator = document.getElementById('ar-marker-found');
    if (indicator) {
      indicator.style.display = 'block';
      indicator.textContent = station.icon + ' 已识别：' + station.name;
      setTimeout(() => {
        indicator.style.display = 'none';
      }, 2500);
    }

    // 显示内容覆盖层
    const overlay = document.getElementById('ar-overlay');
    if (overlay) {
      overlay.style.display = 'block';
      document.getElementById('ar-overlay-title').textContent = station.name + ' · ' + station.arScene.title;
      document.getElementById('ar-story-text').textContent = station.story;
    }

    // 触发回调
    if (this.markerFoundCallback) {
      this.markerFoundCallback(station);
    }
  },

  /**
   * 标记丢失时的处理
   */
  handleMarkerLost() {
    // 保持覆盖层可见（方便用户阅读故事和点击答题）
    // 仅隐藏已识别指示器
    const indicator = document.getElementById('ar-marker-found');
    if (indicator) indicator.style.display = 'none';
  },

  /**
   * 设置标记发现回调
   */
  onMarkerFound(callback) {
    this.markerFoundCallback = callback;
  },

  /**
   * 清理当前 AR 场景
   */
  cleanup() {
    // 清除摄像头检测定时器
    if (this.cameraCheckTimer) {
      clearTimeout(this.cameraCheckTimer);
      this.cameraCheckTimer = null;
    }

    if (this.scene) {
      // 停止视频流
      try {
        const videos = this.scene.querySelectorAll('video');
        videos.forEach(v => {
          if (v.srcObject) {
            v.srcObject.getTracks().forEach(t => t.stop());
          }
          v.src = '';
          v.srcObject = null;
        });
      } catch (e) {
        console.error('清理视频流失败:', e);
      }

      // 移除场景
      if (this.scene.parentNode) {
        this.scene.parentNode.removeChild(this.scene);
      }
      this.scene = null;
    }

    // 清空容器
    if (this.container) {
      this.container.innerHTML = '';
    }

    // 重置 UI
    const hint = document.getElementById('ar-scan-hint');
    const overlay = document.getElementById('ar-overlay');
    const indicator = document.getElementById('ar-marker-found');
    if (hint) hint.style.display = 'block';
    if (overlay) overlay.style.display = 'none';
    if (indicator) indicator.style.display = 'none';
  },

  /**
   * 渲染标记卡展示页面
   */
  renderMarkers(container) {
    container.innerHTML = '';
    STATIONS.forEach(station => {
      const card = document.createElement('div');
      card.className = 'marker-card';

      const markerSvg = this.generateMarkerSVG(station.markerValue, station.color, station.icon);

      card.innerHTML = `
        <div class="marker-image">${markerSvg}</div>
        <div class="marker-name">${station.icon} ${station.name}</div>
        <div class="marker-value">编码值: ${station.markerValue}</div>
      `;
      container.appendChild(card);
    });
  },

  /**
   * 生成标记卡 SVG 图案
   */
  generateMarkerSVG(value, color, icon) {
    const size = 100;
    const border = 18;
    const innerSize = size - border * 2;
    const cellSize = innerSize / 3;

    // 将值转换为 6 位二进制（3x3 矩阵去除角落和中心后的数据位）
    const bits = [];
    for (let i = 0; i < 6; i++) {
      bits.push((value >> i) & 1);
    }

    // 3x3 矩阵布局（角落固定黑色用于定位，中心固定白色）
    // [1, bit0, 1]
    // [bit1, 0, bit2]
    // [1, bit3, bit4]  (bit5 备用)
    const matrix = [
      [1, bits[0], 1],
      [bits[1], 0, bits[2]],
      [1, bits[3], bits[4] || bits[5]]
    ];

    let cells = '';
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const x = border + col * cellSize;
        const y = border + row * cellSize;
        const isBlack = matrix[row][col] === 1;
        cells += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="${isBlack ? '#000' : '#fff'}"/>`;
      }
    }

    return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;">
      <rect x="0" y="0" width="${size}" height="${size}" fill="#fff"/>
      <rect x="2" y="2" width="${size - 4}" height="${size - 4}" fill="#000"/>
      ${cells}
      <text x="50" y="${border + innerSize / 2}" text-anchor="middle" dominant-baseline="central" font-size="14" fill="${color}" opacity="0.3" font-weight="bold">${icon}</text>
    </svg>`;
  },

  /**
   * 显示 Toast 提示
   */
  showToast(message) {
    const toast = document.getElementById('toast');
    toast.className = 'toast';
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
};

// 注册 A-Frame 网格组件（用于演示模式地面）
if (typeof AFRAME !== 'undefined') {
  AFRAME.registerComponent('grid', {
    schema: {
      size: { default: 5 },
      divisions: { default: 10 },
      color: { default: '#3a3a4e' }
    },
    init: function () {
      const geometry = new THREE.PlaneGeometry(
        this.data.size, this.data.size,
        this.data.divisions, this.data.divisions
      );
      const material = new THREE.MeshBasicMaterial({
        color: this.data.color,
        wireframe: true,
        transparent: true,
        opacity: 0.3
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = -0.01;
      this.el.setObject3D('mesh', mesh);
    }
  });
}
