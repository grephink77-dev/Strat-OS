// Strat-OS - 高管级商业智能分析沙盘
// 主应用 JavaScript

// 全局状态管理（增强版 - 支持历史穿梭）
let currentStep = 0; // 0: 首页, 1: 情报侦察, 2: 红蓝竞技场, 3: 高管内参
let companyName = '';
let selectedScenario = '';
let intelligenceData = null;

// 两轮辩论数据结构
let debateRounds = {
  round1: {
    blue: null,  // 蓝军首轮观点
    red: null    // 红军首轮反驳
  },
  round2: {
    blue: null,  // 蓝军二次辩护
    red: null    // 红军终极施压
  }
};

// 裁判最终结论（包含图表数据）
let judgeConclusion = null;

// 9个分析场景选项
const scenarios = [
  '市场进入策略',
  '竞争格局对标', 
  '并购标的筛查',
  '单体经济模型分析',
  '供应链与成本优化',
  '产品GTM策略',
  '宏观周期研判',
  '商业模式诊断',
  '组织架构与人效评估'
];

// 初始化应用
function initApp() {
  renderHomePage();
}

// 渲染首页（状态 0）
function renderHomePage() {
  currentStep = 0;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] flex items-center justify-center px-4">
      <div class="max-w-2xl mx-auto w-full">
        <!-- Logo 区域 -->
        <div class="text-center mb-12">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-2xl mb-6 shadow-2xl">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h1 class="text-5xl font-bold text-white mb-3">Strat-OS</h1>
          <p class="text-slate-400 text-lg">Executive Business Intelligence Sandbox</p>
        </div>

        <!-- 控制台卡片 -->
        <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 shadow-2xl">
          <div class="space-y-6">
            <!-- 公司名称输入 -->
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">目标公司或赛道</label>
              <input 
                type="text" 
                id="companyInput"
                class="w-full bg-slate-800 text-slate-200 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                placeholder="输入目标公司或赛道名称（例如：宇树科技）..."
              />
            </div>

            <!-- 场景选择下拉框 -->
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">分析场景</label>
              <select 
                id="scenarioSelect"
                class="w-full bg-slate-800 text-slate-200 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all cursor-pointer"
              >
                <option value="">请选择分析场景...</option>
                ${scenarios.map(s => `<option value="${s}">${s}</option>`).join('')}
              </select>
            </div>

            <!-- 启动按钮 -->
            <button 
              id="launchBtn"
              class="w-full bg-[#00A6A6] hover:bg-teal-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>启动战略尽调</span>
            </button>
          </div>
        </div>

        <!-- 底部标签 -->
        <div class="text-center mt-8 text-slate-500 text-sm">
          Powered by MBB Framework · Serper API Intelligence
        </div>
      </div>
    </div>
  `;

  // 绑定启动按钮事件
  document.getElementById('launchBtn').addEventListener('click', handleLaunch);
}

// 处理启动按钮点击
async function handleLaunch() {
  companyName = document.getElementById('companyInput').value.trim();
  selectedScenario = document.getElementById('scenarioSelect').value;

  if (!companyName) {
    alert('请输入目标公司或赛道名称');
    return;
  }

  if (!selectedScenario) {
    alert('请选择分析场景');
    return;
  }

  // 切换到情报侦察页面
  await renderIntelligencePage();
}

// 渲染情报侦察页面（状态 1）
async function renderIntelligencePage() {
  currentStep = 1;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] py-8 px-4">
      <!-- 顶部导航 Stepper -->
      ${renderStepper(1)}

      <!-- 内容区域 -->
      <div class="max-w-6xl mx-auto mt-12">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-white mb-2">全网深度情报侦察</h2>
          <p class="text-slate-400">
            正在分析：<span class="text-teal-400 font-semibold">${companyName}</span> · 
            场景：<span class="text-teal-400 font-semibold">${selectedScenario}</span>
          </p>
        </div>

        <!-- Loading 状态 -->
        <div id="loadingArea" class="text-center py-20">
          <div class="inline-block animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-400 mb-4"></div>
          <p class="text-slate-300 text-lg">正在并发抓取四维情报...</p>
          <p class="text-slate-500 text-sm mt-2">宏观规模 · 供应链 · 竞品 · 客户痛点</p>
        </div>

        <!-- 2x2 网格区域（初始隐藏） -->
        <div id="gridArea" class="hidden">
          <div class="grid grid-cols-2 gap-6 mb-8">
            <!-- 四个维度卡片将在这里动态渲染 -->
          </div>

          <!-- 推进按钮 -->
          <div class="text-center mt-8">
            <button 
              id="nextStepBtn"
              class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
            >
              <span>✅ 确认情报无误，进入红蓝军辩论</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // 调用后端 API 获取情报数据
  await fetchIntelligence();
}

// 调用后端 API 并发抓取四维情报
async function fetchIntelligence() {
  try {
    const response = await fetch('/api/intelligence', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company: companyName,
        scenario: selectedScenario
      })
    });

    if (!response.ok) {
      throw new Error('API 请求失败');
    }

    intelligenceData = await response.json();
    
    // 隐藏 loading，显示网格
    document.getElementById('loadingArea').classList.add('hidden');
    document.getElementById('gridArea').classList.remove('hidden');
    
    // 渲染四个维度的卡片
    renderIntelligenceGrid(intelligenceData);
    
    // 绑定下一步按钮（调用辩论调度器）
    document.getElementById('nextStepBtn').addEventListener('click', startDebateOrchestrator);
    
  } catch (error) {
    console.error('获取情报失败:', error);
    document.getElementById('loadingArea').innerHTML = `
      <div class="text-center py-20">
        <p class="text-red-400 text-lg mb-4">⚠️ 情报获取失败</p>
        <p class="text-slate-400 mb-6">${error.message}</p>
        <button 
          onclick="renderHomePage()"
          class="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition-all"
        >
          返回首页
        </button>
      </div>
    `;
  }
}

// 使用已有数据重新渲染 Step 1（历史穿梭）
function renderIntelligencePageWithData() {
  if (!intelligenceData) {
    renderIntelligencePage();
    return;
  }
  
  currentStep = 1;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] py-8 px-4">
      ${renderStepper(1)}

      <div class="max-w-6xl mx-auto mt-12">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-white mb-2">全网深度情报侦察</h2>
          <p class="text-slate-400">
            正在分析：<span class="text-teal-400 font-semibold">${companyName}</span> · 
            场景：<span class="text-teal-400 font-semibold">${selectedScenario}</span>
          </p>
        </div>

        <div id="gridArea">
          <div class="grid grid-cols-2 gap-6 mb-8">
            <!-- 四个维度卡片 -->
          </div>

          <div class="text-center mt-8">
            <button 
              id="nextStepBtn"
              class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
            >
              <span>✅ 确认情报无误，进入红蓝军辩论</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  // 立即渲染数据
  renderIntelligenceGrid(intelligenceData);
  
  // 绑定按钮
  document.getElementById('nextStepBtn').addEventListener('click', startDebateOrchestrator);
}

// 渲染 2x2 情报网格
function renderIntelligenceGrid(data) {
  const gridContainer = document.querySelector('#gridArea .grid');
  
  const dimensions = [
    { 
      title: '宏观市场规模', 
      data: data.market_scale,
      color: 'from-blue-500/20 to-blue-600/20 border-blue-500/30'
    },
    { 
      title: '产业链供应商', 
      data: data.supply_chain,
      color: 'from-purple-500/20 to-purple-600/20 border-purple-500/30'
    },
    { 
      title: '竞争对手分析', 
      data: data.competitors,
      color: 'from-orange-500/20 to-orange-600/20 border-orange-500/30'
    },
    { 
      title: '客户痛点洞察', 
      data: data.pain_points,
      color: 'from-green-500/20 to-green-600/20 border-green-500/30'
    }
  ];

  gridContainer.innerHTML = dimensions.map(dim => `
    <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 shadow-lg hover:shadow-xl transition-all">
      <div class="flex items-center gap-3 mb-4 pb-3 border-b border-slate-700">
        <h3 class="text-lg font-bold text-white">${dim.title}</h3>
      </div>
      
      <div class="space-y-3">
        ${dim.data.results.slice(0, 3).map(item => `
          <div class="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
            <h4 class="text-sm font-semibold text-teal-300 mb-1 line-clamp-1">${item.title}</h4>
            <p class="text-sm text-slate-300 break-words line-clamp-3 mb-2">${item.snippet}</p>
            <a 
              href="${item.link}" 
              target="_blank" 
              class="text-teal-400 hover:text-teal-300 text-xs inline-flex items-center gap-1 transition-colors"
            >
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              查看原文
            </a>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// 渲染 Stepper 导航
function renderStepper(activeStep) {
  const steps = [
    { num: 1, title: '全网情报侦察', icon: '🔍' },
    { num: 2, title: 'MoE红蓝竞技场', icon: '⚔️' },
    { num: 3, title: '高管决策内参', icon: '📋' }
  ];

  return `
    <div class="max-w-4xl mx-auto">
      <div class="flex justify-between items-center">
        ${steps.map((step, index) => {
          const isClickable = step.num <= currentStep && intelligenceData !== null;
          const cursorClass = isClickable ? 'cursor-pointer' : 'cursor-default';
          const hoverClass = isClickable ? 'hover:scale-110 hover:shadow-2xl' : '';
          
          return `
          <div class="flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}">
            <div class="flex flex-col items-center ${cursorClass}" onclick="${isClickable ? `navigateToStep(${step.num})` : ''}">
              <div class="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mb-2 transition-all ${hoverClass} ${
                step.num === activeStep 
                  ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/50' 
                  : step.num < activeStep
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-700 text-slate-400'
              }">
                ${step.num === activeStep ? step.icon : step.num}
              </div>
              <span class="text-sm font-medium ${
                step.num === activeStep ? 'text-teal-400' : 'text-slate-400'
              }">${step.title}</span>
            </div>
            ${index < steps.length - 1 ? `
              <div class="flex-1 h-0.5 mx-4 ${
                step.num < activeStep ? 'bg-teal-500' : 'bg-slate-700'
              }"></div>
            ` : ''}
          </div>
        `;
        }).join('')}
      </div>
    </div>
  `;
}

// 历史穿梭导航函数
function navigateToStep(targetStep) {
  if (targetStep > currentStep || intelligenceData === null) {
    return; // 不允许跳到未完成的步骤
  }
  
  currentStep = targetStep;
  
  switch(targetStep) {
    case 1:
      renderIntelligencePageWithData();
      break;
    case 2:
      renderDebateArenaWithHistory();
      break;
    case 3:
      renderExecutiveBriefWithData();
      break;
  }
}

// ====================================
// 两轮辩论调度器系统
// ====================================

// 启动辩论调度器（蓝-红-蓝-红-裁判）
async function startDebateOrchestrator() {
  currentStep = 2;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] py-8 px-4">
      ${renderStepper(2)}

      <div class="max-w-5xl mx-auto mt-12">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-white mb-2">MoE 红蓝军对抗辩论 · 两轮交锋</h2>
          <p class="text-slate-400">
            正在分析：<span class="text-teal-400 font-semibold">${companyName}</span> · 
            场景：<span class="text-teal-400 font-semibold">${selectedScenario}</span>
          </p>
        </div>

        <!-- 辩论进度指示器 -->
        <div id="debateProgress" class="mb-6 bg-slate-800/50 backdrop-blur-sm p-4 rounded-xl border border-slate-700">
          <div class="flex items-center justify-between text-sm">
            <span class="text-slate-400">辩论进度：</span>
            <span id="progressText" class="text-teal-400 font-semibold">第一轮 - 蓝军立论中...</span>
          </div>
          <div class="mt-2 w-full bg-slate-700 rounded-full h-2">
            <div id="progressBar" class="bg-teal-500 h-2 rounded-full transition-all duration-500" style="width: 0%"></div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-8">
          <!-- 蓝军卡片 -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-blue-500/30 shadow-lg">
            <div class="flex items-center gap-3 mb-4 pb-3 border-b border-blue-500/20">
              <div class="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span class="text-xl">🟦</span>
              </div>
              <div>
                <h3 class="text-lg font-bold text-blue-400">蓝军 · 产业链专家</h3>
                <p class="text-xs text-slate-400">Kimi AI</p>
              </div>
            </div>
            
            <div id="blueTeamContent" class="space-y-4 min-h-[400px]">
              <!-- 蓝军观点将在这里渲染 -->
            </div>
          </div>

          <!-- 红军卡片 -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-red-500/30 shadow-lg">
            <div class="flex items-center gap-3 mb-4 pb-3 border-b border-red-500/20">
              <div class="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <span class="text-xl">🟥</span>
              </div>
              <div>
                <h3 class="text-lg font-bold text-red-400">红军 · 风控总监</h3>
                <p class="text-xs text-slate-400">DeepSeek-V3</p>
              </div>
            </div>
            
            <div id="redTeamContent" class="space-y-4 min-h-[400px]">
              <!-- 红军观点将在这里渲染 -->
            </div>
          </div>
        </div>

        <!-- 推进按钮（初始隐藏） -->
        <div id="nextStepBtnContainer" class="text-center mt-8 hidden">
          <!-- 按钮将由裁判阶段激活 -->
        </div>
      </div>
    </div>
  `;

  // 开始串行调用
  try {
    // Round 1: 蓝军立论
    updateProgress('第一轮 - 蓝军立论中...', 10);
    const round1Blue = await callBlueTeamAPI(intelligenceData, null);
    debateRounds.round1.blue = round1Blue;
    renderDebateRound('blue', 1, round1Blue);
    
    // Round 1: 红军反驳
    updateProgress('第一轮 - 红军反驳中...', 30);
    const round1Red = await callRedTeamAPI(intelligenceData, round1Blue, null);
    debateRounds.round1.red = round1Red;
    renderDebateRound('red', 1, round1Red);
    
    // Round 2: 蓝军二次辩护
    updateProgress('第二轮 - 蓝军二次辩护中...', 50);
    const round2Blue = await callBlueTeamAPI(intelligenceData, round1Red);
    debateRounds.round2.blue = round2Blue;
    renderDebateRound('blue', 2, round2Blue);
    
    // Round 2: 红军终极施压
    updateProgress('第二轮 - 红军终极施压中...', 70);
    const round2Red = await callRedTeamAPI(intelligenceData, round2Blue, round1Red);
    debateRounds.round2.red = round2Red;
    renderDebateRound('red', 2, round2Red);
    
    // 裁判收网
    updateProgress('裁判总结中（生成图表数据）...', 85);
    await callJudgeAPI();
    
    updateProgress('✅ 辩论完成！', 100);
    
    // 显示进入高管内参按钮
    document.getElementById('nextStepBtnContainer').innerHTML = `
      <button 
        onclick="renderExecutiveBriefWithData()"
        class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
      >
        <span>进入高管决策内参</span>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>
    `;
    document.getElementById('nextStepBtnContainer').classList.remove('hidden');
    
  } catch (error) {
    console.error('辩论调度器失败:', error);
    updateProgress(`❌ 辩论失败: ${error.message}`, 0);
  }
}

// 更新进度条
function updateProgress(text, percent) {
  const progressText = document.getElementById('progressText');
  const progressBar = document.getElementById('progressBar');
  if (progressText) progressText.textContent = text;
  if (progressBar) progressBar.style.width = `${percent}%`;
}

// 渲染单轮辩论内容
function renderDebateRound(team, round, content) {
  const containerId = team === 'blue' ? 'blueTeamContent' : 'redTeamContent';
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const color = team === 'blue' ? 'blue' : 'red';
  const roundLabel = round === 1 ? '首轮' : '二次';
  
  const roundDiv = document.createElement('div');
  roundDiv.className = `bg-slate-900/50 p-4 rounded-lg border border-${color}-500/20`;
  roundDiv.innerHTML = `
    <div class="flex items-center gap-2 mb-3">
      <span class="text-xs font-bold text-${color}-400 bg-${color}-500/10 px-2 py-1 rounded">【第${round}轮 · ${roundLabel}】</span>
    </div>
    <div class="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">${content}</div>
  `;
  
  container.appendChild(roundDiv);
  
  // 平滑滚动到底部
  setTimeout(() => {
    roundDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, 100);
}

// 调用蓝军 API
async function callBlueTeamAPI(intelligence, previousRedArgument) {
  const payload = {
    company: companyName,
    scenario: selectedScenario,
    intelligenceData: intelligence
  };
  
  // 如果有红军的前一轮反驳，添加到请求中
  if (previousRedArgument) {
    payload.previousRedArgument = previousRedArgument;
  }
  
  const response = await fetch('/api/blue-team', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: '未知错误' }));
    throw new Error(`蓝军 API 失败: ${response.status} - ${errorData.message || errorData.error}`);
  }
  
  const data = await response.json();
  return data.analysis;
}

// 调用红军 API（批判性质疑）
async function callRedTeamAPI(intelligence, blueArgument, previousRedArgument) {
  const payload = {
    company: companyName,
    scenario: selectedScenario,
    intelligenceData: intelligence,
    blueTeamAnalysis: blueArgument
  };
  
  // 如果是第二轮，附带第一轮的红军观点
  if (previousRedArgument) {
    payload.previousRedArgument = previousRedArgument;
  }
  
  const response = await fetch('/api/red-team', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: '未知错误' }));
    throw new Error(`红军 API 失败: ${response.status} - ${errorData.message || errorData.error}`);
  }
  
  const data = await response.json();
  return data.red_team_critique;
}

// 调用裁判 API（生成最终结论和图表数据）
async function callJudgeAPI() {
  const fullDebateTranscript = `
【第一轮辩论】
蓝军立论：
${debateRounds.round1.blue}

红军反驳：
${debateRounds.round1.red}

【第二轮辩论】
蓝军二次辩护：
${debateRounds.round2.blue}

红军终极施压：
${debateRounds.round2.red}
  `.trim();
  
  const response = await fetch('/api/judge', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      company: companyName,
      scenario: selectedScenario,
      intelligenceData: intelligenceData,
      debateTranscript: fullDebateTranscript
    })
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: '未知错误' }));
    throw new Error(`裁判 API 失败: ${response.status} - ${errorData.message || errorData.error}`);
  }
  
  judgeConclusion = await response.json();
}

// 历史穿梭：重新渲染辩论竞技场（使用已有数据）
function renderDebateArenaWithHistory() {
  if (!debateRounds.round1.blue) {
    startDebateOrchestrator();
    return;
  }
  
  currentStep = 2;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] py-8 px-4">
      ${renderStepper(2)}

      <div class="max-w-5xl mx-auto mt-12">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-white mb-2">MoE 红蓝军对抗辩论 · 历史回放</h2>
          <p class="text-slate-400">
            正在分析：<span class="text-teal-400 font-semibold">${companyName}</span> · 
            场景：<span class="text-teal-400 font-semibold">${selectedScenario}</span>
          </p>
        </div>

        <div class="grid grid-cols-2 gap-8">
          <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-blue-500/30 shadow-lg">
            <div class="flex items-center gap-3 mb-4 pb-3 border-b border-blue-500/20">
              <div class="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span class="text-xl">🟦</span>
              </div>
              <div>
                <h3 class="text-lg font-bold text-blue-400">蓝军 · 产业链专家</h3>
                <p class="text-xs text-slate-400">Kimi AI</p>
              </div>
            </div>
            <div id="blueTeamContent" class="space-y-4"></div>
          </div>

          <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-red-500/30 shadow-lg">
            <div class="flex items-center gap-3 mb-4 pb-3 border-b border-red-500/20">
              <div class="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <span class="text-xl">🟥</span>
              </div>
              <div>
                <h3 class="text-lg font-bold text-red-400">红军 · 风控总监</h3>
                <p class="text-xs text-slate-400">DeepSeek-V3</p>
              </div>
            </div>
            <div id="redTeamContent" class="space-y-4"></div>
          </div>
        </div>

        <div class="text-center mt-8">
          <button 
            onclick="renderExecutiveBriefWithData()"
            class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
          >
            <span>进入高管决策内参</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;

  // 渲染历史辩论数据
  if (debateRounds.round1.blue) renderDebateRound('blue', 1, debateRounds.round1.blue);
  if (debateRounds.round1.red) renderDebateRound('red', 1, debateRounds.round1.red);
  if (debateRounds.round2.blue) renderDebateRound('blue', 2, debateRounds.round2.blue);
  if (debateRounds.round2.red) renderDebateRound('red', 2, debateRounds.round2.red);
}

// ====================================
// 旧版红蓝竞技场（保留备用）
// ====================================

// 渲染红蓝竞技场（状态 2）- 真实 Kimi 蓝军分析
async function renderRedBlueArena() {
  currentStep = 2;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] py-8 px-4">
      ${renderStepper(2)}

      <div class="max-w-5xl mx-auto mt-12">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-white mb-2">MoE 红蓝军对抗辩论</h2>
          <p class="text-slate-400">
            正在分析：<span class="text-teal-400 font-semibold">${companyName}</span> · 
            场景：<span class="text-teal-400 font-semibold">${selectedScenario}</span>
          </p>
        </div>

        <div class="grid grid-cols-2 gap-8">
          <!-- 蓝军卡片 (Kimi) -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-blue-500/30 shadow-lg">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span class="text-2xl">🟦</span>
              </div>
              <div>
                <h3 class="text-xl font-bold text-blue-400">蓝军</h3>
                <p class="text-sm text-slate-400">产业链专家 (Kimi)</p>
              </div>
            </div>
            
            <!-- 蓝军分析内容区 -->
            <div id="blueTeamContent" class="min-h-[400px]">
              <div class="flex items-center justify-center py-20">
                <div class="text-center">
                  <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-400 mb-4"></div>
                  <p class="text-slate-400">正在调用 Kimi 分析引擎...</p>
                  <p class="text-slate-500 text-xs mt-2">基于四维度情报数据</p>
                </div>
              </div>
            </div>
          </div>

          <!-- 红军卡片 (DeepSeek - 等待状态) -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-red-500/30 shadow-lg">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                <span class="text-2xl">🟥</span>
              </div>
              <div>
                <h3 class="text-xl font-bold text-red-400">红军</h3>
                <p class="text-sm text-slate-400">风控总监 (DeepSeek)</p>
              </div>
            </div>
            
            <!-- 红军分析内容区 -->
            <div id="redTeamContent" class="min-h-[400px]">
              <div class="flex items-center justify-center py-20">
                <div class="text-center">
                  <div class="inline-block animate-pulse">
                    <div class="w-16 h-16 bg-red-500/10 rounded-lg flex items-center justify-center mb-4">
                      <span class="text-3xl">⏳</span>
                    </div>
                  </div>
                  <p class="text-slate-400">等待蓝军立论完毕后介入...</p>
                  <p class="text-slate-500 text-xs mt-2">正在调用 DeepSeek 引擎...</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 推进按钮（初始隐藏） -->
        <div id="nextStepBtnContainer" class="text-center mt-8 hidden">
          <button 
            onclick="renderExecutiveBrief()"
            class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
          >
            <span>进入高管决策内参</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;

  // 调用蓝军 API 并渲染结果
  await fetchBlueTeamAnalysis();
}

// 调用蓝军 API（Kimi）
async function fetchBlueTeamAnalysis() {
  try {
    const response = await fetch('/api/blue-team', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company: companyName,
        scenario: selectedScenario,
        intelligenceData: intelligenceData
      })
    });

    // 强制捕获真实错误信息
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: '未知错误', message: '无法解析错误信息' }));
      throw new Error(`HTTP ${response.status} - ${errorData.error || '请求失败'}: ${errorData.message || '详细信息不可用'}`);
    }

    const data = await response.json();
    
    // 保存蓝军分析结果
    blueTeamAnalysis = data.analysis;
    
    // 渲染蓝军分析结果
    renderBlueTeamResult(data.analysis);
    
    // 自动触发红军分析
    await fetchRedTeamAnalysis();
    
  } catch (error) {
    console.error('蓝军分析失败 [详细]:', error);
    document.getElementById('blueTeamContent').innerHTML = `
      <div class="bg-blue-900/20 border border-blue-500/50 rounded-lg p-6">
        <div class="flex items-start gap-3 mb-4">
          <svg class="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div class="flex-1">
            <h4 class="text-blue-400 font-bold text-lg mb-2">⚠️ 蓝军 API 调用失败</h4>
            <p class="text-blue-300 font-mono text-sm break-words mb-3">${error.message}</p>
            <div class="text-slate-400 text-xs">
              <p>请检查：</p>
              <ul class="list-disc list-inside mt-1 space-y-1">
                <li>API Key 是否有效</li>
                <li>API 额度是否充足</li>
                <li>网络连接是否正常</li>
              </ul>
            </div>
          </div>
        </div>
        <button 
          onclick="renderIntelligencePage()"
          class="w-full mt-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg transition-all text-sm"
        >
          返回情报侦察
        </button>
      </div>
    `;
  }
}

// 渲染蓝军分析结果（打字机效果）
function renderBlueTeamResult(analysisText) {
  const container = document.getElementById('blueTeamContent');
  
  // 直接优雅显示（打字机效果可选，这里先用简洁方式）
  const formattedText = analysisText
    .split('\n')
    .map(line => {
      line = line.trim();
      if (!line) return '<div class="h-3"></div>'; // 空行
      if (line.startsWith('【') && line.includes('】')) {
        // 维度标题
        return `<h4 class="text-base font-bold text-blue-300 mt-6 mb-3">${line}</h4>`;
      } else if (/^\d+\./.test(line)) {
        // 编号列表
        return `<p class="text-sm text-slate-300 mb-2 pl-4">${line}</p>`;
      } else {
        // 普通段落
        return `<p class="text-sm text-slate-300 mb-2">${line}</p>`;
      }
    })
    .join('');

  container.innerHTML = `
    <div class="prose prose-invert max-w-none">
      <div class="bg-slate-900/30 p-6 rounded-lg border border-slate-700/50 max-h-[500px] overflow-y-auto">
        ${formattedText}
      </div>
    </div>
  `;
  
  // 添加滚动条美化
  const scrollContainer = container.querySelector('.overflow-y-auto');
  if (scrollContainer) {
    scrollContainer.style.scrollbarWidth = 'thin';
    scrollContainer.style.scrollbarColor = '#475569 #1e293b';
  }
}

// 调用红军 API（DeepSeek-V3）
async function fetchRedTeamAnalysis() {
  try {
    const response = await fetch('/api/red-team', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        company: companyName,
        scenario: selectedScenario,
        intelligenceData: intelligenceData,
        blueTeamAnalysis: blueTeamAnalysis
      })
    });

    // 强制捕获真实错误信息
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: '未知错误', message: '无法解析错误信息' }));
      throw new Error(`HTTP ${response.status} - ${errorData.error || '请求失败'}: ${errorData.message || '详细信息不可用'}`);
    }

    const data = await response.json();
    redTeamData = data;
    
    // 渲染红军分析结果
    renderRedTeamResult(data.red_team_critique);
    
    // 显示"进入高管内参"按钮
    document.getElementById('nextStepBtnContainer').classList.remove('hidden');
    document.getElementById('nextStepBtnContainer').innerHTML = `
      <button 
        onclick="renderExecutiveBriefWithData()"
        class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
      >
        <span>进入高管决策内参</span>
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </button>
    `;
    
  } catch (error) {
    console.error('红军分析失败 [详细]:', error);
    const redTeamContent = document.getElementById('redTeamContent');
    if (redTeamContent) {
      redTeamContent.innerHTML = `
        <div class="bg-red-900/20 border border-red-500/50 rounded-lg p-6">
          <div class="flex items-start gap-3 mb-4">
            <svg class="w-6 h-6 text-red-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div class="flex-1">
              <h4 class="text-red-400 font-bold text-lg mb-2">⚠️ 红军 API 调用失败</h4>
              <p class="text-red-300 font-mono text-sm break-words mb-3">${error.message}</p>
              <div class="text-slate-400 text-xs">
                <p>请检查：</p>
                <ul class="list-disc list-inside mt-1 space-y-1">
                  <li>API Key 是否有效</li>
                  <li>API 额度是否充足</li>
                  <li>网络连接是否正常</li>
                  <li>模型是否可用</li>
                </ul>
              </div>
            </div>
          </div>
          <button 
            onclick="fetchRedTeamAnalysis()"
            class="w-full mt-4 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-all text-sm"
          >
            🔄 重试红军分析
          </button>
        </div>
      `;
    }
  }
}

// 渲染红军分析结果
function renderRedTeamResult(critiqueText) {
  const container = document.getElementById('redTeamContent');
  if (!container) return;
  
  container.innerHTML = `
    <div class="prose prose-invert max-w-none">
      <div class="bg-slate-900/30 p-6 rounded-lg border border-slate-700/50 max-h-[500px] overflow-y-auto">
        <p class="text-sm text-slate-300 leading-relaxed">${critiqueText}</p>
      </div>
    </div>
  `;
  
  // 添加滚动条美化
  const scrollContainer = container.querySelector('.overflow-y-auto');
  if (scrollContainer) {
    scrollContainer.style.scrollbarWidth = 'thin';
    scrollContainer.style.scrollbarColor = '#475569 #1e293b';
  }
}

// 渲染高管决策内参（状态 3）- 带数据版本
function renderExecutiveBriefWithData() {
  currentStep = 3;
  const app = document.getElementById('app');
  
  // 使用裁判结论数据（优先）或旧版红军数据
  const dataSource = judgeConclusion || redTeamData;
  
  if (!dataSource || !dataSource.executive_summary) {
    alert('数据加载失败，请重试');
    return;
  }

  const { executive_summary, charts_data } = dataSource;
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] py-8 px-4">
      ${renderStepper(3)}

      <div class="max-w-6xl mx-auto mt-12">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-white mb-2">高管决策内参</h2>
          <p class="text-slate-400">Executive Strategic Brief · ${companyName} · ${selectedScenario}</p>
        </div>

        <!-- 上层：三大灵魂拷问 -->
        <div class="grid grid-cols-3 gap-6 mb-12">
          <!-- 钱往哪流 -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-teal-500/30 shadow-lg hover:shadow-xl transition-all">
            <h3 class="text-xl font-bold text-teal-400 mb-4">钱往哪流</h3>
            <p class="text-sm text-slate-300 leading-relaxed">${executive_summary.money_flow}</p>
          </div>

          <!-- 痛点在哪 -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-orange-500/30 shadow-lg hover:shadow-xl transition-all">
            <h3 class="text-xl font-bold text-orange-400 mb-4">痛点在哪</h3>
            <p class="text-sm text-slate-300 leading-relaxed">${executive_summary.pain_points}</p>
          </div>

          <!-- 杠杆在哪 -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/30 shadow-lg hover:shadow-xl transition-all">
            <h3 class="text-xl font-bold text-purple-400 mb-4">杠杆在哪</h3>
            <p class="text-sm text-slate-300 leading-relaxed">${executive_summary.leverage}</p>
          </div>
        </div>

        <!-- 下层：MBB 商业沙盘图表 -->
        <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 shadow-lg">
          <h3 class="text-2xl font-bold text-white mb-6 text-center">MBB 商业沙盘 · 数据可视化</h3>
          
          <div class="grid grid-cols-3 gap-6">
            <!-- 雷达图 -->
            <div class="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
              <h4 class="text-xs font-bold text-slate-300 mb-2 text-center">竞争维度对比</h4>
              <div class="w-full h-80 min-h-[320px]">
                <div id="radarChart" class="w-full h-full"></div>
              </div>
            </div>

            <!-- 漏斗图 -->
            <div class="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
              <h4 class="text-xs font-bold text-slate-300 mb-2 text-center">客户转化漏斗</h4>
              <div class="w-full h-80 min-h-[320px]">
                <div id="funnelChart" class="w-full h-full"></div>
              </div>
            </div>

            <!-- 柱状图 -->
            <div class="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
              <h4 class="text-xs font-bold text-slate-300 mb-2 text-center">价值链分布</h4>
              <div class="w-full h-80 min-h-[320px]">
                <div id="barChart" class="w-full h-full"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 返回首页按钮 -->
        <div class="text-center mt-8">
          <button 
            onclick="renderHomePage()"
            class="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-4 px-8 rounded-lg transition-all inline-flex items-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>返回首页</span>
          </button>
        </div>
      </div>
    </div>
  `;

  // 渲染所有图表
  setTimeout(() => {
    renderCharts(charts_data);
  }, 100);
}

// 渲染 Recharts 图表（增强版 - 带 Fallback 和类型容错）
function renderCharts(chartsData) {
  // Fallback 骨架数据
  const fallbackData = {
    radar: [
      { subject: '技术壁垒', A: 50, B: 60, fullMark: 100 },
      { subject: '成本控制', A: 40, B: 65, fullMark: 100 },
      { subject: '商业化能力', A: 30, B: 70, fullMark: 100 },
      { subject: '品牌影响力', A: 20, B: 55, fullMark: 100 },
      { subject: '渠道覆盖', A: 10, B: 60, fullMark: 100 }
    ],
    funnel: [
      { name: '接触客户', value: 100 },
      { name: '意向测试', value: 30 },
      { name: '算账卡点', value: 10 },
      { name: '最终复购', value: 3 }
    ],
    bar: [
      { name: '上游硬件', value: 35 },
      { name: '核心算法', value: 45 },
      { name: '下游集成', value: 20 }
    ]
  };

  // 数据类型容错处理
  const safeChartsData = chartsData || fallbackData;
  
  // 确保数值类型正确
  const ensureNumbers = (arr, valueKey) => {
    return arr.map(item => ({
      ...item,
      [valueKey]: typeof item[valueKey] === 'number' ? item[valueKey] : parseFloat(item[valueKey]) || 0,
      ...(item.A !== undefined && { A: typeof item.A === 'number' ? item.A : parseFloat(item.A) || 0 }),
      ...(item.B !== undefined && { B: typeof item.B === 'number' ? item.B : parseFloat(item.B) || 0 })
    }));
  };

  const radarData = ensureNumbers(safeChartsData.radar || fallbackData.radar, 'A');
  const funnelData = ensureNumbers(safeChartsData.funnel || fallbackData.funnel, 'value');
  const barData = ensureNumbers(safeChartsData.bar || fallbackData.bar, 'value');

  const { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, 
          BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, 
          ResponsiveContainer } = window.Recharts;

  const MCKINSEY_GREEN = '#00A6A6';
  const DEEP_CYAN = '#0D9488';
  const GRAY_BLUE = '#94a3b8';

  // 1. 雷达图（竞争维度对比）
  try {
    const radarContainer = document.getElementById('radarChart');
    if (!radarContainer) return;

    const RadarChartComponent = React.createElement(
      ResponsiveContainer,
      { width: '100%', height: '100%' },
      React.createElement(
        RadarChart,
        { data: radarData },
        React.createElement(PolarGrid, { stroke: '#475569' }),
        React.createElement(PolarAngleAxis, { 
          dataKey: 'subject', 
          tick: { fill: '#cbd5e1', fontSize: 10 }
        }),
        React.createElement(PolarRadiusAxis, { 
          angle: 90, 
          tick: { fill: '#94a3b8', fontSize: 9 }
        }),
        React.createElement(Radar, {
          name: '目标公司',
          dataKey: 'A',
          stroke: MCKINSEY_GREEN,
          fill: MCKINSEY_GREEN,
          fillOpacity: 0.3,
          strokeWidth: 2
        }),
        React.createElement(Radar, {
          name: '行业平均',
          dataKey: 'B',
          stroke: GRAY_BLUE,
          fill: GRAY_BLUE,
          fillOpacity: 0.2,
          strokeWidth: 2
        }),
        React.createElement(Legend, {
          wrapperStyle: { fontSize: '10px', color: '#cbd5e1' },
          iconType: 'line'
        })
      )
    );

    ReactDOM.render(RadarChartComponent, radarContainer);
  } catch (e) {
    console.error('雷达图渲染失败:', e);
    const radarContainer = document.getElementById('radarChart');
    if (radarContainer) {
      radarContainer.innerHTML = '<div class="flex items-center justify-center h-full text-slate-500 text-xs">图表加载失败</div>';
    }
  }

  // 2. 漏斗图（横向柱状图）
  try {
    const funnelContainer = document.getElementById('funnelChart');
    if (!funnelContainer) return;

    const colors = [
      MCKINSEY_GREEN,
      'rgba(0, 166, 166, 0.75)',
      'rgba(0, 166, 166, 0.5)',
      'rgba(0, 166, 166, 0.3)'
    ];

    const FunnelChartComponent = React.createElement(
      ResponsiveContainer,
      { width: '100%', height: '100%' },
      React.createElement(
        BarChart,
        { 
          data: funnelData,
          layout: 'vertical',
          margin: { top: 5, right: 20, left: 60, bottom: 5 }
        },
        React.createElement(CartesianGrid, { 
          strokeDasharray: '3 3', 
          stroke: '#475569' 
        }),
        React.createElement(XAxis, { 
          type: 'number',
          tick: { fill: '#cbd5e1', fontSize: 10 }
        }),
        React.createElement(YAxis, { 
          type: 'category',
          dataKey: 'name',
          tick: { fill: '#cbd5e1', fontSize: 10 }
        }),
        React.createElement(Tooltip, {
          contentStyle: { 
            backgroundColor: '#1e293b', 
            border: '1px solid #475569',
            borderRadius: '8px'
          },
          labelStyle: { color: '#cbd5e1', fontSize: '10px' },
          itemStyle: { color: MCKINSEY_GREEN, fontSize: '10px' }
        }),
        React.createElement(
          Bar,
          { dataKey: 'value' },
          funnelData.map((entry, index) => 
            React.createElement(Cell, { 
              key: `cell-${index}`, 
              fill: colors[index % colors.length] 
            })
          )
        )
      )
    );

    ReactDOM.render(FunnelChartComponent, funnelContainer);
  } catch (e) {
    console.error('漏斗图渲染失败:', e);
    const funnelContainer = document.getElementById('funnelChart');
    if (funnelContainer) {
      funnelContainer.innerHTML = '<div class="flex items-center justify-center h-full text-slate-500 text-xs">图表加载失败</div>';
    }
  }

  // 3. 柱状图（价值链分布）
  try {
    const barContainer = document.getElementById('barChart');
    if (!barContainer) return;

    const BarChartComponent = React.createElement(
      ResponsiveContainer,
      { width: '100%', height: '100%' },
      React.createElement(
        BarChart,
        { 
          data: barData,
          margin: { top: 5, right: 20, left: 20, bottom: 5 }
        },
        React.createElement(CartesianGrid, { 
          strokeDasharray: '3 3', 
          stroke: '#475569' 
        }),
        React.createElement(XAxis, { 
          dataKey: 'name',
          tick: { fill: '#cbd5e1', fontSize: 10 }
        }),
        React.createElement(YAxis, { 
          tick: { fill: '#cbd5e1', fontSize: 10 }
        }),
        React.createElement(Tooltip, {
          contentStyle: { 
            backgroundColor: '#1e293b', 
            border: '1px solid #475569',
            borderRadius: '8px'
          },
          labelStyle: { color: '#cbd5e1', fontSize: '10px' },
          itemStyle: { color: MCKINSEY_GREEN, fontSize: '10px' }
        }),
        React.createElement(Bar, {
          dataKey: 'value',
          fill: MCKINSEY_GREEN,
          radius: [8, 8, 0, 0]
        })
      )
    );

    ReactDOM.render(BarChartComponent, barContainer);
  } catch (e) {
    console.error('柱状图渲染失败:', e);
    const barContainer = document.getElementById('barChart');
    if (barContainer) {
      barContainer.innerHTML = '<div class="flex items-center justify-center h-full text-slate-500 text-xs">图表加载失败</div>';
    }
  }
}
        })
      )
    );

    ReactDOM.render(RadarChartComponent, radarContainer);
  } catch (e) {
    console.error('雷达图渲染失败:', e);
  }

  // 2. 漏斗图（横向柱状图）
  try {
    const funnelContainer = document.getElementById('funnelChart');
    if (!funnelContainer) return;

    const colors = [
      'rgba(0, 166, 166, 1)',
      'rgba(0, 166, 166, 0.75)',
      'rgba(0, 166, 166, 0.5)',
      'rgba(0, 166, 166, 0.25)'
    ];

    const FunnelChartComponent = React.createElement(
      ResponsiveContainer,
      { width: '100%', height: '100%' },
      React.createElement(
        BarChart,
        { 
          data: chartsData.funnel,
          layout: 'vertical',
          margin: { top: 5, right: 20, left: 60, bottom: 5 }
        },
        React.createElement(CartesianGrid, { 
          strokeDasharray: '3 3', 
          stroke: '#475569' 
        }),
        React.createElement(XAxis, { 
          type: 'number',
          tick: { fill: '#cbd5e1', fontSize: 11 }
        }),
        React.createElement(YAxis, { 
          type: 'category',
          dataKey: 'name',
          tick: { fill: '#cbd5e1', fontSize: 11 }
        }),
        React.createElement(Tooltip, {
          contentStyle: { 
            backgroundColor: '#1e293b', 
            border: '1px solid #475569',
            borderRadius: '8px'
          },
          labelStyle: { color: '#cbd5e1' },
          itemStyle: { color: MCKINSEY_GREEN }
        }),
        React.createElement(
          Bar,
          { dataKey: 'value' },
          chartsData.funnel.map((entry, index) => 
            React.createElement(Cell, { 
              key: `cell-${index}`, 
              fill: colors[index % colors.length] 
            })
          )
        )
      )
    );

    ReactDOM.render(FunnelChartComponent, funnelContainer);
  } catch (e) {
    console.error('漏斗图渲染失败:', e);
  }

  // 3. 柱状图（价值链分布）
  try {
    const barContainer = document.getElementById('barChart');
    if (!barContainer) return;

    const BarChartComponent = React.createElement(
      ResponsiveContainer,
      { width: '100%', height: '100%' },
      React.createElement(
        BarChart,
        { 
          data: chartsData.bar,
          margin: { top: 5, right: 20, left: 20, bottom: 5 }
        },
        React.createElement(CartesianGrid, { 
          strokeDasharray: '3 3', 
          stroke: '#475569' 
        }),
        React.createElement(XAxis, { 
          dataKey: 'name',
          tick: { fill: '#cbd5e1', fontSize: 11 }
        }),
        React.createElement(YAxis, { 
          tick: { fill: '#cbd5e1', fontSize: 11 }
        }),
        React.createElement(Tooltip, {
          contentStyle: { 
            backgroundColor: '#1e293b', 
            border: '1px solid #475569',
            borderRadius: '8px'
          },
          labelStyle: { color: '#cbd5e1' },
          itemStyle: { color: MCKINSEY_GREEN }
        }),
        React.createElement(Bar, {
          dataKey: 'value',
          fill: MCKINSEY_GREEN,
          radius: [8, 8, 0, 0]
        })
      )
    );

    ReactDOM.render(BarChartComponent, barContainer);
  } catch (e) {
    console.error('柱状图渲染失败:', e);
  }
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// 暴露全局函数供内联事件使用
window.renderHomePage = renderHomePage;
window.renderRedBlueArena = renderRedBlueArena;
window.renderExecutiveBrief = renderExecutiveBrief;
window.renderExecutiveBriefWithData = renderExecutiveBriefWithData;
window.navigateToStep = navigateToStep;  // 历史穿梭导航
