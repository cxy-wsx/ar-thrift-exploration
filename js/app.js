/**
 * AR勤俭探秘区 - 主控制器
 * 管理应用状态、屏幕导航和模块协调
 */

const App = {
  currentScreen: 'home',
  currentStation: null,

  /**
   * 应用初始化
   */
  init() {
    // 初始化子系统
    CollectionSystem.init();
    ARManager.init(document.getElementById('ar-container'));

    // 绑定事件
    this.setupEventListeners();

    // 如果已完成所有站点，显示完成画面
    if (CollectionSystem.isAllCompleted()) {
      this.navigate('home');
    } else {
      this.navigate('home');
    }
  },

  /**
   * 设置所有事件监听器
   */
  setupEventListeners() {
    // 首页按钮
    document.getElementById('btn-start').onclick = () => this.navigate('map');
    document.getElementById('btn-go-collection').onclick = () => this.navigate('collection');
    document.getElementById('btn-go-markers').onclick = () => this.navigate('markers');

    // 所有返回按钮（通过 data-back 属性自动导航）
    document.querySelectorAll('.btn-back').forEach(btn => {
      btn.onclick = () => {
        const target = btn.dataset.back;
        this.navigate(target);
      };
    });

    // AR 模式切换
    document.getElementById('mode-ar').onclick = () => ARManager.setMode('ar');
    document.getElementById('mode-demo').onclick = () => ARManager.setMode('demo');

    // AR 操作按钮
    document.getElementById('btn-quiz').onclick = () => this.startQuiz();
    document.getElementById('btn-back-ar').onclick = () => this.navigate('map');

    // 答题退出按钮
    const quizBack = document.getElementById('quiz-back');
    if (quizBack) {
      quizBack.onclick = () => this.navigate('map');
    }

    // 完成画面按钮
    document.getElementById('btn-restart').onclick = () => this.restart();
    document.getElementById('btn-view-badges').onclick = () => this.navigate('collection');
  },

  /**
   * 屏幕导航
   */
  navigate(screenId) {
    // 离开 AR 屏幕时清理场景
    if (this.currentScreen === 'ar' && screenId !== 'ar') {
      ARManager.cleanup();
    }

    // 隐藏所有屏幕
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

    // 显示目标屏幕
    const target = document.getElementById('screen-' + screenId);
    if (target) {
      target.classList.add('active');
    }
    this.currentScreen = screenId;

    // 屏幕特定的更新
    switch (screenId) {
      case 'map':
        this.updateMap();
        break;
      case 'collection':
        this.updateCollection();
        break;
      case 'markers':
        this.updateMarkers();
        break;
    }

    // 滚动到顶部
    window.scrollTo(0, 0);
  },

  /**
   * 更新站点地图
   */
  updateMap() {
    // 更新进度条
    const progress = CollectionSystem.getProgress();
    document.getElementById('progress-text').textContent = `${progress.completed} / ${progress.total}`;
    document.getElementById('progress-fill').style.width = progress.percentage + '%';

    // 渲染站点卡片
    const grid = document.getElementById('station-grid');
    grid.innerHTML = '';

    STATIONS.forEach(station => {
      const completed = CollectionSystem.isCompleted(station.id);
      const card = document.createElement('div');
      card.className = 'station-card';
      card.dataset.completed = completed;
      card.style.setProperty('--card-accent', station.color);

      card.innerHTML = `
        <div class="station-icon" style="background:${station.gradient}">${station.icon}</div>
        <div class="station-info">
          <div class="station-name">${station.name}</div>
          <div class="station-theme">${station.theme}${completed ? ' · 已完成' : ''}</div>
          <div class="station-desc">${station.description}</div>
        </div>
        <div class="station-arrow">›</div>
      `;

      card.onclick = () => this.showStation(station);
      grid.appendChild(card);
    });
  },

  /**
   * 显示指定站点的 AR 内容
   */
  showStation(station) {
    this.currentStation = station;
    this.navigate('ar');

    // 延迟创建场景，确保屏幕已显示
    setTimeout(() => {
      ARManager.showStation(station, ARManager.currentMode);
    }, 100);
  },

  /**
   * 开始答题
   */
  startQuiz() {
    if (!this.currentStation) return;

    const station = this.currentStation;

    QuizSystem.start(station, (isCorrect) => {
      if (isCorrect) {
        // 答对：延迟返回地图，让用户看到徽章提示
        setTimeout(() => {
          this.navigate('map');

          // 检查是否全部完成
          if (CollectionSystem.isAllCompleted()) {
            setTimeout(() => this.showComplete(), 1200);
          }
        }, 2800);
      }
    });

    this.navigate('quiz');
  },

  /**
   * 更新徽章收集页面
   */
  updateCollection() {
    CollectionSystem.renderBadgeGrid(document.getElementById('badge-grid'));
    const progress = CollectionSystem.getProgress();
    document.getElementById('badge-count').textContent = progress.completed;
  },

  /**
   * 更新标记卡页面
   */
  updateMarkers() {
    ARManager.renderMarkers(document.getElementById('marker-grid'));
  },

  /**
   * 显示完成画面
   */
  showComplete() {
    document.getElementById('complete-title').textContent = APP_CONFIG.completionTitle;
    document.getElementById('complete-message').textContent = APP_CONFIG.completionMessage;
    CollectionSystem.renderCompleteBadges(document.getElementById('complete-badges'));
    this.navigate('complete');
  },

  /**
   * 重新开始
   */
  restart() {
    CollectionSystem.reset();
    ARManager.currentMode = 'ar';
    document.getElementById('mode-ar').classList.add('active');
    document.getElementById('mode-demo').classList.remove('active');
    this.navigate('home');
  },

  /**
   * 显示 Toast 提示
   */
  showToast(message) {
    ARManager.showToast(message);
  }
};

// DOM 加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
