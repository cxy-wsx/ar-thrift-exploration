/**
 * AR勤俭探秘区 - 答题闯关系统
 * 管理知识问答的展示、作答和反馈
 */

const QuizSystem = {
  currentStation: null,
  answered: false,
  lastCorrect: false,
  onComplete: null,

  /**
   * 开始答题
   * @param {Object} station - 站点数据
   * @param {Function} onComplete - 完成回调，参数为是否答对
   */
  start(station, onComplete) {
    this.currentStation = station;
    this.answered = false;
    this.lastCorrect = false;
    this.onComplete = onComplete;

    // 绑定下一题按钮
    const nextBtn = document.getElementById('quiz-next-btn');
    nextBtn.onclick = () => this.handleNext();

    this.render();
  },

  /**
   * 渲染答题界面
   */
  render() {
    const station = this.currentStation;
    const quiz = station.quiz;

    // 站点标签
    const tag = document.getElementById('quiz-station-tag');
    tag.textContent = station.icon + ' ' + station.name;
    tag.style.background = station.color;

    // 问题
    document.getElementById('quiz-question').textContent = quiz.question;

    // 选项
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    const labels = ['A', 'B', 'C', 'D'];

    quiz.options.forEach((option, index) => {
      const div = document.createElement('div');
      div.className = 'quiz-option';
      div.innerHTML = `
        <span class="option-label">${labels[index]}</span>
        <span>${option}</span>
      `;
      div.addEventListener('click', () => this.selectAnswer(index));
      optionsContainer.appendChild(div);
    });

    // 重置反馈区域和按钮
    const feedback = document.getElementById('quiz-feedback');
    feedback.className = 'quiz-feedback';
    feedback.innerHTML = '';
    document.getElementById('quiz-next-btn').style.display = 'none';
  },

  /**
   * 选择答案
   */
  selectAnswer(index) {
    if (this.answered) return;
    this.answered = true;

    const station = this.currentStation;
    const quiz = station.quiz;
    const isCorrect = index === quiz.correctAnswer;
    this.lastCorrect = isCorrect;

    // 标记选项样式
    const options = document.querySelectorAll('.quiz-option');
    options.forEach((opt, i) => {
      opt.classList.add('disabled');
      if (i === quiz.correctAnswer) {
        opt.classList.add('correct');
      }
      if (i === index && !isCorrect) {
        opt.classList.add('wrong');
      }
    });

    // 显示反馈
    const feedback = document.getElementById('quiz-feedback');
    feedback.className = `quiz-feedback show ${isCorrect ? 'correct' : 'wrong'}`;
    feedback.innerHTML = `
      <strong>${isCorrect ? '回答正确！' : '回答错误'}</strong>
      ${quiz.explanation}
    `;

    // 显示下一步按钮
    const nextBtn = document.getElementById('quiz-next-btn');
    nextBtn.style.display = 'flex';
    nextBtn.textContent = isCorrect ? '领取徽章' : '再试一次';
  },

  /**
   * 处理下一步按钮点击
   */
  handleNext() {
    if (this.lastCorrect) {
      // 答对：发放徽章
      CollectionSystem.markCompleted(this.currentStation.id);
      CollectionSystem.showBadgeToast(this.currentStation.badge);

      if (this.onComplete) {
        this.onComplete(true);
      }
    } else {
      // 答错：重置允许再试
      this.answered = false;
      this.render();
    }
  }
};
