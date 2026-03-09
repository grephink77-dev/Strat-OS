// Strat-OS - 高管级商业智能分析沙盘
// 主应用 JavaScript

// 全局状态管理
let currentStep = 0; // 0: 首页, 1: 情报侦察, 2: 红蓝竞技场, 3: 高管内参
let companyName = '';
let selectedScenario = '';
let intelligenceData = null;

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
    
    // 绑定下一步按钮
    document.getElementById('nextStepBtn').addEventListener('click', renderRedBlueArena);
    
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

// 渲染 2x2 情报网格
function renderIntelligenceGrid(data) {
  const gridContainer = document.querySelector('#gridArea .grid');
  
  const dimensions = [
    { 
      title: '📊 宏观市场规模', 
      icon: '📊',
      data: data.market_scale,
      color: 'from-blue-500/20 to-blue-600/20 border-blue-500/30'
    },
    { 
      title: '🏭 产业链供应商', 
      icon: '🏭',
      data: data.supply_chain,
      color: 'from-purple-500/20 to-purple-600/20 border-purple-500/30'
    },
    { 
      title: '⚔️ 竞争对手分析', 
      icon: '⚔️',
      data: data.competitors,
      color: 'from-orange-500/20 to-orange-600/20 border-orange-500/30'
    },
    { 
      title: '💡 客户痛点洞察', 
      icon: '💡',
      data: data.pain_points,
      color: 'from-green-500/20 to-green-600/20 border-green-500/30'
    }
  ];

  gridContainer.innerHTML = dimensions.map(dim => `
    <div class="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 shadow-lg hover:shadow-xl transition-all">
      <div class="flex items-center gap-3 mb-4 pb-3 border-b border-slate-700">
        <span class="text-3xl">${dim.icon}</span>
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
        ${steps.map((step, index) => `
          <div class="flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}">
            <div class="flex flex-col items-center">
              <div class="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mb-2 transition-all ${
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
        `).join('')}
      </div>
    </div>
  `;
}

// 渲染红蓝竞技场（状态 2）
function renderRedBlueArena() {
  currentStep = 2;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] py-8 px-4">
      ${renderStepper(2)}

      <div class="max-w-5xl mx-auto mt-12">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-white mb-2">MoE 红蓝军对抗辩论</h2>
          <p class="text-slate-400">多专家系统正在从不同视角分析...</p>
        </div>

        <div class="grid grid-cols-2 gap-8">
          <!-- 蓝军卡片 -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-blue-500/30 shadow-lg">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <span class="text-2xl">🟦</span>
              </div>
              <div>
                <h3 class="text-xl font-bold text-blue-400">蓝军</h3>
                <p class="text-sm text-slate-400">产业链专家视角</p>
              </div>
            </div>
            <div class="flex items-center justify-center py-20">
              <div class="text-center">
                <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-400 mb-4"></div>
                <p class="text-slate-400">正在生成分析...</p>
              </div>
            </div>
          </div>

          <!-- 红军卡片 -->
          <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-red-500/30 shadow-lg">
            <div class="flex items-center gap-3 mb-6">
              <div class="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                <span class="text-2xl">🟥</span>
              </div>
              <div>
                <h3 class="text-xl font-bold text-red-400">红军</h3>
                <p class="text-sm text-slate-400">风控总监视角</p>
              </div>
            </div>
            <div class="flex items-center justify-center py-20">
              <div class="text-center">
                <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-400 mb-4"></div>
                <p class="text-slate-400">正在生成分析...</p>
              </div>
            </div>
          </div>
        </div>

        <div class="text-center mt-8">
          <button 
            onclick="renderExecutiveBrief()"
            class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg transition-all inline-flex items-center gap-2"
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
}

// 渲染高管决策内参（状态 3）
function renderExecutiveBrief() {
  currentStep = 3;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] py-8 px-4">
      ${renderStepper(3)}

      <div class="max-w-5xl mx-auto mt-12">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-white mb-2">高管决策内参</h2>
          <p class="text-slate-400">Executive Strategic Brief</p>
        </div>

        <div class="space-y-6">
          <!-- 三大关键维度 -->
          ${['💰 钱往哪流', '🎯 痛点在哪', '🔧 杠杆在哪'].map(title => `
            <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700 shadow-lg">
              <h3 class="text-2xl font-bold text-teal-400 mb-4">${title}</h3>
              <div class="bg-slate-900/50 p-6 rounded-lg border border-slate-700/50">
                <div class="flex items-center justify-center py-12">
                  <div class="text-center">
                    <div class="inline-block animate-pulse">
                      <div class="w-16 h-16 bg-slate-700 rounded-lg mb-4"></div>
                    </div>
                    <p class="text-slate-400">正在整合多源情报...</p>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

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
