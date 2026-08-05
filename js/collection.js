/**
 * AR勤俭探秘区 - 徽章收集系统
 * 管理用户进度、徽章收集和本地存储
 */

const CollectionSystem = {
  storageKey: APP_CONFIG.storageKey,
  completed: new Set(),

  /**
   * 初始化：从 localStorage 加载进度
   */
  init() {
    this.load();
  },

  /**
   * 从本地存储加载进度
   */
  load() {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        const parsed = JSON.parse(data);
        this.completed = new Set(parsed.completed || []);
      }
    } catch (e) {
      console.error('加载进度失败:', e);
      this.completed = new Set();
    }
  },

  /**
   * 保存进度到本地存储
   */
  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify({
        completed: Array.from(this.completed),
        timestamp: Date.now()
      }));
    } catch (e) {
      console.error('保存进度失败:', e);
    }
  },

  /**
   * 检查站点是否已完成
   */
  isCompleted(stationId) {
    return this.completed.has(stationId);
  },

  /**
   * 标记站点完成，返回是否为新完成
   */
  markCompleted(stationId) {
    const wasNew = !this.completed.has(stationId);
    this.completed.add(stationId);
    this.save();
    return wasNew;
  },

  /**
   * 获取进度信息
   */
  getProgress() {
    return {
      completed: this.completed.size,
      total: STATIONS.length,
      percentage: Math.round((this.completed.size / STATIONS.length) * 100)
    };
  },

  /**
   * 获取已收集的徽章列表
   */
  getCollectedBadges() {
    return STATIONS.filter(s => this.completed.has(s.id)).map(s => s.badge);
  },

  /**
   * 检查是否全部完成
   */
  isAllCompleted() {
    return this.completed.size >= STATIONS.length;
  },

  /**
   * 重置所有进度
   */
  reset() {
    this.completed.clear();
    this.save();
  },

  /**
   * 渲染徽章网格（收集页面）
   */
  renderBadgeGrid(container) {
    container.innerHTML = '';
    STATIONS.forEach(station => {
      const earned = this.isCompleted(station.id);
      const card = document.createElement('div');
      card.className = `badge-card ${earned ? 'earned' : 'locked'}`;
      card.innerHTML = `
        <span class="badge-icon">${earned ? station.badge.icon : '🔒'}</span>
        <div class="badge-name">${station.badge.name}</div>
        <div class="badge-desc">${station.badge.description}</div>
      `;
      container.appendChild(card);
    });
  },

  /**
   * 渲染完成页面的徽章展示
   */
  renderCompleteBadges(container) {
    container.innerHTML = '';
    STATIONS.forEach(station => {
      const badge = document.createElement('div');
      badge.className = 'complete-badge';
      badge.textContent = station.badge.icon;
      container.appendChild(badge);
    });
  },

  /**
   * 显示获得徽章的 Toast 提示
   */
  showBadgeToast(badge) {
    const toast = document.getElementById('toast');
    toast.className = 'toast badge-toast';
    toast.innerHTML = `
      <span class="toast-icon">${badge.icon}</span>
      <div class="toast-text">获得 ${badge.name}！</div>
      <div class="toast-sub">${badge.description}</div>
    `;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }
};
