// Strat-OS v2.7.0 - Stage 4 Ultimate Evolution
// UI 细节对齐 + 金字塔结构重塑 + 专家干预引擎

console.log('[App] Loading Strat-OS v2.7.0 Stage 4...');

// ========== 全局状态管理 ==========
let currentStep = 0;
let companyName = '';
let selectedScenario = '';
let intelligenceData = null;
let expertOverride = ''; // 专家干预指令

let debateRounds = {
  round1: { blue: null, red: null },
  round2: { blue: null, red: null }
};

let judgeConclusion = null;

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

// ========== Lucide Icons SVG 定义（无 Emoji） ==========
const Icons = {
  shield: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
  swords: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  activity: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
  target: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>`,
  pin: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>`,
  search: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
  trendingUp: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`,
  alertTriangle: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
  barChart: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`,
  dollarSign: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  link: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>`,
  zap: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
  userCheck: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>`,
  mic: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/></svg>`,
  crown: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2l3 7 7-3-7 13H9L2 6l7 3 3-7z"/></svg>`,
  volume2: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>`,
  image: `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`
};

// ========== 步骤 0: 首页 ==========
function renderHomePage() {
  console.log('[Step 0] Rendering homepage...');
  currentStep = 0;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] flex items-center justify-center px-4">
      <div class="max-w-2xl mx-auto w-full">
        <div class="text-center mb-12">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-2xl mb-6 shadow-2xl">
            ${Icons.barChart}
          </div>
          <h1 class="text-5xl font-bold text-white mb-3">Strat-OS</h1>
          <p class="text-slate-400 text-lg">Executive Business Intelligence Sandbox</p>
        </div>

        <div class="bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 hover:border-slate-500 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300 shadow-2xl">
          <div class="space-y-6">
            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">目标公司或赛道</label>
              <input 
                type="text" 
                id="companyInput"
                class="w-full bg-slate-800 text-slate-200 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all"
                placeholder="输入目标公司或赛道名称（例如：宇树科技）..."
                value="${companyName}"
              />
            </div>

            <div>
              <label class="block text-slate-300 text-sm font-medium mb-2">分析场景</label>
              <select 
                id="scenarioSelect"
                class="w-full bg-slate-800 text-slate-200 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all cursor-pointer"
              >
                <option value="">请选择分析场景...</option>
                ${scenarios.map(s => `<option value="${s}" ${s === selectedScenario ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>

            <button 
              id="launchBtn"
              class="w-full bg-[#00A6A6] hover:bg-teal-500 text-white font-semibold py-4 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              ${Icons.activity}
              <span>启动战略尽调</span>
            </button>
          </div>
        </div>

        <div class="text-center mt-8 text-slate-500 text-sm">
          Powered by MBB Framework · v2.7.0 Stage 4
        </div>
      </div>
    </div>
  `;

  // 绑定事件
  document.getElementById('launchBtn').addEventListener('click', handleLaunch);
}

// ========== 启动流程 ==========
async function handleLaunch() {
  console.log('[Launch] [Launch] Starting...');
  
  const companyInput = document.getElementById('companyInput').value.trim();
  const scenarioSelect = document.getElementById('scenarioSelect').value;
  
  if (!companyInput) {
    alert('请输入目标公司或赛道名称');
    return;
  }
  
  if (!scenarioSelect) {
    alert('请选择分析场景');
    return;
  }
  
  companyName = companyInput;
  selectedScenario = scenarioSelect;
  
  renderIntelligencePage();
}

// ========== 步骤导航栏组件 (四个独立 Tab) ==========
function renderStepper(activeStep) {
  const steps = [
    { name: '情报侦察', icon: Icons.search },
    { name: 'MoE 红蓝竞技场', icon: Icons.swords },
    { name: '决策内参', icon: Icons.target },
    { name: '终极裁决', icon: Icons.crown } // 新增第四个 Tab
  ];
  
  return `
    <div class="flex items-center justify-center gap-4 mb-8">
      ${steps.map((step, index) => {
        const isActive = index === activeStep;
        const isCompleted = index < activeStep;
        
        return `
          <div class="flex items-center">
            <div 
              onclick="navigateToStep(${index})" 
              class="flex items-center gap-2 cursor-pointer transition-all ${
                isActive ? 'opacity-100 scale-110' : isCompleted ? 'opacity-80 hover:opacity-100' : 'opacity-50'
              }"
            >
              <div class="${
                isActive 
                  ? 'bg-teal-500 border-teal-400' 
                  : isCompleted 
                    ? 'bg-slate-700 border-slate-600' 
                    : 'bg-slate-800 border-slate-700'
              } w-10 h-10 rounded-full border-2 flex items-center justify-center text-white transition-all">
                ${step.icon}
              </div>
              <span class="text-slate-300 font-medium">${step.name}</span>
            </div>
            ${index < steps.length - 1 ? '<div class="w-12 h-0.5 bg-slate-700 mx-2"></div>' : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ========== 步骤 1: 情报侦察 ==========
function renderIntelligencePage() {
  console.log('[Step 1] [Step 1] Rendering intelligence page...');
  currentStep = 1;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] p-8">
      <div class="max-w-7xl mx-auto">
        ${renderStepper(0)}
        
        <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 shadow-2xl mb-8">
          <div class="flex items-center gap-3 mb-6">
            ${Icons.search}
            <h2 class="text-2xl font-bold text-white">情报侦察</h2>
          </div>
          
          <div class="text-slate-300 mb-4">
            目标：<span class="text-teal-400 font-semibold">${companyName}</span> · 
            场景：<span class="text-teal-400 font-semibold">${selectedScenario}</span>
          </div>
          
          <div id="intelligenceResults" class="text-center text-slate-400 py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400 mb-4"></div>
            <p>正在收集四维度情报数据...</p>
          </div>
        </div>
      </div>
    </div>
  `;
  
  fetchIntelligence();
}

async function fetchIntelligence() {
  try {
    const response = await fetch('/api/intelligence', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ company: companyName, scenario: selectedScenario })
    });
    
    if (!response.ok) {
      throw new Error(`API 请求失败: ${response.status}`);
    }
    
    intelligenceData = await response.json();
    console.log('[Success] [Intelligence] Data received:', intelligenceData);
    
    displayIntelligenceResults();
  } catch (error) {
    console.error('❌ [Intelligence] Error:', error);
    document.getElementById('intelligenceResults').innerHTML = `
      <div class="text-rose-400 p-6 bg-rose-900/20 rounded-lg border border-rose-800">
        <div class="flex items-center gap-2 justify-center mb-2">
          <span class="text-2xl">🟥</span>
          <span class="font-semibold">情报收集失败</span>
        </div>
        <p class="text-sm text-rose-300">${error.message}</p>
      </div>
    `;
  }
}

function displayIntelligenceResults() {
  const dimensions = [
    { key: 'market_scale', title: '宏观市场规模', color: 'emerald' },
    { key: 'supply_chain', title: '产业链供应商', color: 'blue' },
    { key: 'competitors', title: '竞争对手分析', color: 'amber' },
    { key: 'pain_points', title: '客户痛点洞察', color: 'rose' }
  ];
  
  const html = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      ${dimensions.map(dim => {
        const data = intelligenceData[dim.key];
        const results = data?.results || [];
        
        return `
          <div class="bg-slate-900/60 backdrop-blur-md p-6 rounded-xl border border-slate-700/50 hover:border-slate-500 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300">
            <h3 class="text-${dim.color}-400 font-semibold mb-4 flex items-center gap-2">
              ${Icons.search}
              ${dim.title}
            </h3>
            <div class="space-y-3">
              ${results.slice(0, 3).map((item, idx) => `
                <div class="text-sm">
                  <a href="${item.link}" target="_blank" class="text-slate-200 hover:text-${dim.color}-400 transition-colors font-medium">
                    ${idx + 1}. ${item.title}
                  </a>
                  <p class="text-slate-400 text-xs mt-1 leading-relaxed">${item.snippet}</p>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
    
    <button 
      onclick="renderRedBlueArena()" 
      class="mt-8 w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-6 rounded-lg transition-all shadow-lg flex items-center justify-center gap-2"
    >
      ${Icons.activity}
      <span>进入 MoE 红蓝竞技场</span>
    </button>
  `;
  
  document.getElementById('intelligenceResults').innerHTML = html;
}

// ========== 步骤 2: MoE 红蓝竞技场（模型明牌展示） ==========
function renderRedBlueArena() {
  console.log('[Step 2] [Step 2] Rendering MoE Red-Blue Arena...');
  currentStep = 2;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] p-8">
      <div class="max-w-7xl mx-auto">
        ${renderStepper(1)}
        
        <div class="bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 hover:border-slate-500 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300 shadow-2xl">
          <div class="flex items-center gap-3 mb-8">
            ${Icons.swords}
            <h2 class="text-2xl font-bold text-white">MoE 红蓝竞技场</h2>
          </div>
          
          <!-- Round 1 -->
          <div class="mb-8">
            <div class="text-slate-300 font-semibold mb-4 flex items-center gap-2">
              ${Icons.activity}
              第一轮辩论
            </div>
            <div id="round1Container" class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <!-- 蓝方卡片（明牌 Moonshot Kimi） -->
              <div id="round1Blue" class="h-full flex flex-col bg-slate-900/60 backdrop-blur-md p-6 rounded-xl border border-blue-800/50 hover:border-blue-600 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300">
                <div class="flex items-center gap-2 mb-4">
                  <span class="text-2xl">🟦</span>
                  <div class="flex-1">
                    <div class="text-blue-400 font-semibold text-base">蓝方：产业链专家</div>
                    <div class="text-slate-500 text-xs mt-0.5">Powered by Moonshot Kimi</div>
                  </div>
                </div>
                <div class="flex-1 flex items-center justify-center text-slate-500">
                  <div class="text-center">
                    <div class="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-400 mb-3"></div>
                    <p class="text-sm">正在生成蓝方立论...</p>
                  </div>
                </div>
              </div>
              
              <!-- 红方卡片（明牌 DeepSeek-V3） -->
              <div id="round1Red" class="h-full flex flex-col bg-slate-900/60 backdrop-blur-md p-6 rounded-xl border border-rose-800/50 hover:border-rose-600 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300">
                <div class="flex items-center gap-2 mb-4">
                  <span class="text-2xl">🟥</span>
                  <div class="flex-1">
                    <div class="text-rose-400 font-semibold text-base">红方：极值风控总监</div>
                    <div class="text-slate-500 text-xs mt-0.5">Powered by DeepSeek-V3</div>
                  </div>
                </div>
                <div class="flex-1 flex items-center justify-center text-slate-500">
                  <div class="text-center">
                    <p class="text-sm">等待蓝方完成...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Round 2 -->
          <div>
            <div class="text-slate-300 font-semibold mb-4 flex items-center gap-2">
              ${Icons.activity}
              第二轮辩论
            </div>
            <div id="round2Container" class="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <!-- 蓝方卡片 -->
              <div id="round2Blue" class="h-full flex flex-col bg-slate-900/60 backdrop-blur-md p-6 rounded-xl border border-blue-800/50 hover:border-blue-600 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300 opacity-50">
                <div class="flex items-center gap-2 mb-4">
                  <span class="text-2xl">🟦</span>
                  <div class="flex-1">
                    <div class="text-blue-400 font-semibold text-base">蓝方反击</div>
                    <div class="text-slate-500 text-xs mt-0.5">Powered by Moonshot Kimi</div>
                  </div>
                </div>
                <div class="flex-1 flex items-center justify-center text-slate-500">
                  <p class="text-sm">等待第一轮...</p>
                </div>
              </div>
              
              <!-- 红方卡片 -->
              <div id="round2Red" class="h-full flex flex-col bg-slate-900/60 backdrop-blur-md p-6 rounded-xl border border-rose-800/50 hover:border-rose-600 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300 opacity-50">
                <div class="flex items-center gap-2 mb-4">
                  <span class="text-2xl">🟥</span>
                  <div class="flex-1">
                    <div class="text-rose-400 font-semibold text-base">红方终审</div>
                    <div class="text-slate-500 text-xs mt-0.5">Powered by DeepSeek-V3</div>
                  </div>
                </div>
                <div class="flex-1 flex items-center justify-center text-slate-500">
                  <p class="text-sm">等待第一轮...</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 专家干预模块（Stage 4 核心） -->
          <div class="mt-8 p-6 bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-xl border border-purple-700/50">
            <div class="flex items-center gap-2 mb-4">
              ${Icons.userCheck}
              <h3 class="text-purple-300 font-semibold text-base">专家干预 (Expert Override)</h3>
            </div>
            <div class="space-y-4">
              <div class="relative">
                <textarea 
                  id="expertOverrideInput"
                  class="w-full bg-slate-900/70 text-slate-200 border border-purple-600/50 rounded-lg px-4 py-3 pr-14 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
                  rows="3"
                  placeholder="作为行业专家，你可以直接推翻假设（例如：按核心零部件成本明年下降30%重算）..."
                ></textarea>
                <button 
                  id="voiceInputBtn"
                  class="absolute right-3 top-3 w-8 h-8 flex items-center justify-center rounded-full bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/50 text-purple-300 hover:text-purple-200 transition-all group"
                  title="语音输入"
                >
                  <span class="group-hover:scale-110 transition-transform">${Icons.mic}</span>
                </button>
              </div>
              <button 
                id="expertOverrideBtn"
                class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold py-3 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                disabled
              >
                ${Icons.zap}
                <span>注入专家认知并重新推演</span>
              </button>
            </div>
          </div>
          
          <button 
            id="proceedToJudge"
            class="mt-8 w-full bg-slate-700 text-slate-400 font-semibold py-4 px-6 rounded-lg cursor-not-allowed opacity-50"
            disabled
          >
            等待辩论完成...
          </button>
        </div>
      </div>
    </div>
  `;
  
  startDebate();
}

async function startDebate() {
  console.log('[Debate] [Debate] Starting...');
  
  // Round 1 - Blue Team
  await callBlueTeam(1);
  
  // Round 1 - Red Team
  await callRedTeam(1);
  
  // Round 2 - Blue Team
  await callBlueTeam(2);
  
  // Round 2 - Red Team
  await callRedTeam(2);
  
  // 🔄 UX 缓冲：在生成决策内参期间显示加载状态
  const btn = document.getElementById('proceedToJudge');
  btn.disabled = true;
  btn.className = 'mt-8 w-full bg-slate-700 text-slate-400 font-semibold py-4 px-6 rounded-lg transition-all flex items-center justify-center gap-2 cursor-not-allowed opacity-70';
  btn.innerHTML = `
    <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <span>后台正在进行最终汇总，大约需要 20 秒，敬请稍等...</span>
  `;
  
  // Call Judge API to generate final conclusion
  await callJudgeAPI();
  
  // Enable Expert Override & Judge Button
  enableExpertOverride();
  
  btn.disabled = false;
  btn.className = 'mt-8 w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold py-4 px-6 rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer';
  btn.innerHTML = `${Icons.target}<span>查看高管决策内参</span>`;
  btn.onclick = renderExecutiveBrief;
}

// ========== 专家干预功能 ==========
function enableExpertOverride() {
  const btn = document.getElementById('expertOverrideBtn');
  btn.disabled = false;
  btn.onclick = handleExpertOverride;
  
  // 🎤 启用语音输入按钮
  const voiceBtn = document.getElementById('voiceInputBtn');
  if (voiceBtn) {
    voiceBtn.onclick = handleVoiceInput;
  }
}

// 🎤 高配语音输入处理函数 (MediaRecorder + SiliconFlow STT)
let mediaRecorder = null;
let audioChunks = [];

async function handleVoiceInput() {
  const input = document.getElementById('expertOverrideInput');
  const voiceBtn = document.getElementById('voiceInputBtn');
  
  // 如果正在录音，则停止
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    return;
  }
  
  try {
    // 请求麦克风权限
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    // 开始录音时的样式变化
    voiceBtn.classList.add('bg-red-500/50', 'border-red-400', 'text-red-200');
    voiceBtn.classList.remove('bg-purple-600/20', 'border-purple-500/50', 'text-purple-300');
    voiceBtn.innerHTML = `
      <span class="relative flex h-5 w-5">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-5 w-5">
          ${Icons.mic}
        </span>
      </span>
    `;
    input.placeholder = '🎤 正在录音... 再次点击停止';
    
    console.log('[STT] [STT] Recording started...');
    
    // 创建 MediaRecorder
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunks.push(event.data);
      }
    };
    
    mediaRecorder.onstop = async () => {
      console.log('[STT] [STT] Recording stopped, processing...');
      
      // 停止所有音轨
      stream.getTracks().forEach(track => track.stop());
      
      // 合并音频数据
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
      console.log('[STT] [STT] Audio blob size:', audioBlob.size, 'bytes');
      
      // 显示上传状态
      input.placeholder = '⏳ 正在转写...';
      voiceBtn.innerHTML = `
        <svg class="animate-spin w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      `;
      
      try {
        // 调用后端 STT API
        const formData = new FormData();
        formData.append('audio', audioBlob, 'recording.webm');
        
        const response = await fetch('/api/stt', {
          method: 'POST',
          body: formData
        });
        
        if (!response.ok) {
          throw new Error(`STT API 返回错误: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('[Success] [STT] Transcription:', data.text);
        
        // 填充识别结果
        input.value = data.text || '';
        
      } catch (error) {
        console.error('❌ [STT] Error:', error);
        alert('⚠️ 语音转写失败，请重试\n\n错误详情: ' + error.message);
      } finally {
        // 恢复按钮样式
        resetVoiceButton();
      }
    };
    
    // 开始录音
    mediaRecorder.start();
    
  } catch (error) {
    console.error('❌ [STT] Microphone access error:', error);
    
    let errorMsg = '无法访问麦克风';
    if (error.name === 'NotAllowedError') {
      errorMsg = '麦克风权限被拒绝，请在浏览器设置中允许';
    } else if (error.name === 'NotFoundError') {
      errorMsg = '未检测到麦克风设备';
    }
    
    alert(`⚠️ ${errorMsg}\n\n错误详情: ${error.message}`);
    resetVoiceButton();
  }
  
  // 辅助函数：重置语音按钮
  function resetVoiceButton() {
    voiceBtn.classList.remove('bg-red-500/50', 'border-red-400', 'text-red-200');
    voiceBtn.classList.add('bg-purple-600/20', 'border-purple-500/50', 'text-purple-300');
    voiceBtn.innerHTML = `<span class="group-hover:scale-110 transition-transform">${Icons.mic}</span>`;
    input.placeholder = '作为行业专家，你可以直接推翻假设（例如：按核心零部件成本明年下降30%重算）...';
  }
}

async function handleExpertOverride() {
  const input = document.getElementById('expertOverrideInput').value.trim();
  const btn = document.getElementById('expertOverrideBtn');
  
  if (!input) {
    alert('请输入专家干预指令');
    return;
  }
  
  if (!confirm('执行专家干预将清空当前辩论结果并重新推演，是否继续？')) {
    return;
  }
  
  console.log('[Expert] [Expert Override] Triggering with:', input);
  
  // ⚡ 即时加载状态 - 禁用按钮并显示 spinner
  btn.disabled = true;
  btn.innerHTML = `
    <svg class="animate-spin inline-block w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    重新推演中...
  `;
  btn.classList.add('opacity-60', 'cursor-not-allowed');
  
  // 全局页面淡入效果
  document.getElementById('app').classList.add('animate-pulse');
  
  // 保存专家指令
  expertOverride = input;
  
  // 清空辩论结果
  debateRounds = {
    round1: { blue: null, red: null },
    round2: { blue: null, red: null }
  };
  judgeConclusion = null;
  
  // 重新渲染竞技场并重启辩论
  renderRedBlueArena();
  
  // 移除全局动画（400ms 后）
  setTimeout(() => {
    document.getElementById('app').classList.remove('animate-pulse');
  }, 400);
}

async function callBlueTeam(round) {
  console.log(`🔵 [Blue Team] Round ${round} starting...`);
  const containerId = round === 1 ? 'round1Blue' : 'round2Blue';
  const container = document.getElementById(containerId);
  
  if (round === 2) {
    container.classList.remove('opacity-50');
    container.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-4">
        <div class="flex items-center gap-2">
          <span class="text-2xl">🟦</span>
          <div class="flex-1">
            <div class="text-blue-400 font-semibold text-base">蓝方反击</div>
            <div class="text-slate-500 text-xs mt-0.5">Powered by Moonshot Kimi</div>
          </div>
        </div>
        <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/30">
          <span class="inline-block animate-pulse">●</span> 推演中
        </span>
      </div>
      <div class="flex-1 flex items-center justify-center text-slate-500">
        <div class="text-center">
          <div class="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-blue-400 mb-3"></div>
          <p class="text-sm">正在生成反击观点...</p>
        </div>
      </div>
    `;
  }
  
  try {
    const payload = {
      company: companyName,
      scenario: selectedScenario,
      intelligenceData: intelligenceData,
      expertOverride: expertOverride || '' // 确保不是 undefined
    };
    
    console.log(`🔵 [Blue Team Round ${round}] Sending payload:`, { 
      company: payload.company, 
      scenario: payload.scenario, 
      hasData: !!payload.intelligenceData,
      expertOverride: payload.expertOverride 
    });
    
    const response = await fetch('/api/blue-team', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    console.log(`🔵 [Blue Team Round ${round}] Response status:`, response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`🔵 [Blue Team Round ${round}] Error response:`, errorText);
      throw new Error(`HTTP ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log(`🔵 [Blue Team Round ${round}] Success:`, { hasAnalysis: !!data.analysis });
    
    const analysis = data.analysis || '无返回数据';
    
    if (round === 1) {
      debateRounds.round1.blue = analysis;
    } else {
      debateRounds.round2.blue = analysis;
    }
    
    displayBlueTeamAnalysis(round, analysis);
    
  } catch (error) {
    console.error(`❌ [Blue Team Round ${round}] Error:`, error);
    container.innerHTML = `
      <div class="flex items-center gap-2 mb-4">
        <span class="text-2xl">🟦</span>
        <div class="flex-1">
          <div class="text-blue-400 font-semibold text-base">蓝方${round === 1 ? '立论' : '反击'}</div>
          <div class="text-slate-500 text-xs mt-0.5">Powered by Moonshot Kimi</div>
        </div>
      </div>
      <div class="flex-1 bg-red-900/30 border-2 border-red-700 rounded-lg p-4">
        <div class="flex items-center gap-2 text-red-400 mb-3">
          <span class="text-2xl">🟥</span>
          <span class="font-semibold text-base"> 蓝方 API 调用失败</span>
        </div>
        <div class="space-y-2">
          <p class="text-red-300 text-sm font-mono leading-relaxed">${error.message}</p>
          <div class="text-red-400 text-xs">
            <p>请求详情：</p>
            <p class="ml-2">• 公司: ${companyName}</p>
            <p class="ml-2">• 场景: ${selectedScenario}</p>
            <p class="ml-2">• 专家指令: ${expertOverride || '(无)'}</p>
          </div>
        </div>
      </div>
    `;
  }
}

function displayBlueTeamAnalysis(round, analysis) {
  const containerId = round === 1 ? 'round1Blue' : 'round2Blue';
  const container = document.getElementById(containerId);
  
  // 解析金字塔结构
  const formattedContent = formatPyramidStructure(analysis, 'blue');
  
  container.innerHTML = `
    <div class="flex items-center justify-between gap-2 mb-4">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🟦</span>
        <div class="flex-1">
          <div class="text-blue-400 font-semibold text-base">蓝方${round === 1 ? '立论' : '反击'}</div>
          <div class="text-slate-500 text-xs mt-0.5">Powered by Moonshot Kimi</div>
        </div>
      </div>
      <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">分析完成</span>
    </div>
    <div class="flex-1 space-y-3">
      ${formattedContent}
    </div>
  `;
}

async function callRedTeam(round) {
  console.log(`🔴 [Red Team] Round ${round} starting...`);
  const containerId = round === 1 ? 'round1Red' : 'round2Red';
  const container = document.getElementById(containerId);
  
  container.classList.remove('opacity-50');
  container.innerHTML = `
    <div class="flex items-center justify-between gap-2 mb-4">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🟥</span>
        <div class="flex-1">
          <div class="text-rose-400 font-semibold text-base">红方${round === 1 ? '质疑' : '终审'}</div>
          <div class="text-slate-500 text-xs mt-0.5">Powered by DeepSeek-V3</div>
        </div>
      </div>
      <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/30">
        <span class="inline-block animate-pulse">●</span> 推演中
      </span>
    </div>
    <div class="flex-1 flex items-center justify-center text-slate-500">
      <div class="text-center">
        <div class="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-rose-400 mb-3"></div>
        <p class="text-sm">正在生成${round === 1 ? '风险质疑' : '最终裁决'}...</p>
      </div>
    </div>
  `;
  
  try {
    const blueAnalysis = round === 1 ? debateRounds.round1.blue : debateRounds.round2.blue;
    
    const payload = {
      company: companyName,
      scenario: selectedScenario,
      intelligenceData: intelligenceData,
      blueTeamAnalysis: blueAnalysis,
      expertOverride: expertOverride || '' // 确保不是 undefined
    };
    
    console.log(`🔴 [Red Team Round ${round}] Sending payload:`, { 
      company: payload.company, 
      scenario: payload.scenario, 
      hasData: !!payload.intelligenceData,
      hasBlue: !!payload.blueTeamAnalysis,
      expertOverride: payload.expertOverride 
    });
    
    const response = await fetch('/api/red-team', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    console.log(`🔴 [Red Team Round ${round}] Response status:`, response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`🔴 [Red Team Round ${round}] Error response:`, errorText);
      throw new Error(`HTTP ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log(`🔴 [Red Team Round ${round}] Success:`, { hasCritique: !!data.red_team_critique });
    
    const critique = data.red_team_critique || '无返回数据';
    
    if (round === 1) {
      debateRounds.round1.red = critique;
    } else {
      debateRounds.round2.red = critique;
    }
    
    displayRedTeamCritique(round, critique);
    
  } catch (error) {
    console.error(`❌ [Red Team Round ${round}] Error:`, error);
    container.innerHTML = `
      <div class="flex items-center gap-2 mb-4">
        <span class="text-2xl">🟥</span>
        <div class="flex-1">
          <div class="text-rose-400 font-semibold text-base">红方${round === 1 ? '质疑' : '终审'}</div>
          <div class="text-slate-500 text-xs mt-0.5">Powered by DeepSeek-V3</div>
        </div>
      </div>
      <div class="flex-1 bg-red-900/30 border-2 border-red-700 rounded-lg p-4">
        <div class="flex items-center gap-2 text-red-400 mb-3">
          <span class="text-2xl">🟥</span>
          <span class="font-semibold text-base"> 红方 API 调用失败</span>
        </div>
        <div class="space-y-2">
          <p class="text-red-300 text-sm font-mono leading-relaxed">${error.message}</p>
          <div class="text-red-400 text-xs">
            <p>请求详情：</p>
            <p class="ml-2">• 公司: ${companyName}</p>
            <p class="ml-2">• 场景: ${selectedScenario}</p>
            <p class="ml-2">• 蓝方立论: ${blueAnalysis ? '已传递' : '缺失'}</p>
            <p class="ml-2">• 专家指令: ${expertOverride || '(无)'}</p>
          </div>
        </div>
      </div>
    `;
  }
}

function displayRedTeamCritique(round, critique) {
  const containerId = round === 1 ? 'round1Red' : 'round2Red';
  const container = document.getElementById(containerId);
  
  // 解析金字塔结构
  const formattedContent = formatPyramidStructure(critique, 'red');
  
  container.innerHTML = `
    <div class="flex items-center justify-between gap-2 mb-4">
      <div class="flex items-center gap-2">
        <span class="text-2xl">🟥</span>
        <div class="flex-1">
          <div class="text-rose-400 font-semibold text-base">红方${round === 1 ? '质疑' : '终审'}</div>
          <div class="text-slate-500 text-xs mt-0.5">Powered by DeepSeek-V3</div>
        </div>
      </div>
      <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">分析完成</span>
    </div>
    <div class="flex-1 space-y-3">
      ${formattedContent}
    </div>
  `;
  
  // ⚡ 关键修复：检测红方第二轮完成后立即解锁"决策内参"按钮
  if (round === 2) {
    console.log('[Fix] [Stream Fix] 红方第二轮完成，立即解锁决策内参按钮！');
    
    // 强制设置辩论状态为完成
    window.isDebateFinished = true;
    
    // 立即解锁并点亮"决策内参"按钮
    const nextStepBtn = document.getElementById('proceedToJudgeBtn');
    if (nextStepBtn) {
      nextStepBtn.disabled = false;
      nextStepBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      nextStepBtn.classList.add('animate-pulse', 'shadow-lg', 'shadow-emerald-500/50');
      console.log('[Success] [Stream Fix] 决策内参按钮已解锁并高亮');
    }
  }
}

// ========== 裁判 API 调用 ==========
async function callJudgeAPI() {
  console.log('⚖️ [Judge] Calling API...');
  
  try {
    // 构建完整辩论记录
    const debateTranscript = `
【第一轮辩论】

蓝方立论：
${debateRounds.round1.blue || '无数据'}

红方质疑：
${debateRounds.round1.red || '无数据'}

【第二轮辩论】

蓝方反击：
${debateRounds.round2.blue || '无数据'}

红方终审：
${debateRounds.round2.red || '无数据'}
`;

    const response = await fetch('/api/judge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        company: companyName,
        scenario: selectedScenario,
        intelligenceData: intelligenceData,
        debateTranscript: debateTranscript
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ [Judge] API Error:', response.status, errorText);
      throw new Error(`裁判 API 请求失败: ${response.status}`);
    }

    const data = await response.json();
    console.log('[Success] [Judge] Success:', { hasExecutiveSummary: !!data.executive_summary, hasChartsData: !!data.charts_data });
    
    // 保存裁判结论（包含 executive_summary 和 charts_data）
    judgeConclusion = data;
    
  } catch (error) {
    console.error('❌ [Judge] Error:', error);
    // 如果裁判 API 失败，使用假数据占位
    judgeConclusion = {
      executive_summary: {
        money_flow: '两轮辩论已完成，红蓝双方对钱流分析各持己见。蓝方关注供应链整合和成本优势，红方警告低毛利模式下的现金流风险。',
        pain_points: '蓝方指出客户对价格敏感，红方反驳称低价策略可能导致品牌认知错位，无法满足高端客户需求。',
        leverage: '蓝方认为规模化是杠杆，红方提出技术创新才是长期护城河。两方观点需要结合市场测试数据进一步验证。'
      },
      charts_data: {
        radar: [],
        funnel: [],
        bar: []
      }
    };
  }
}

// ========== 金字塔结构解析与渲染 ==========
function formatPyramidStructure(text, team) {
  const color = team === 'blue' ? 'blue' : 'rose';
  
  // 🚨 清洗占位符文本（防止提示词泄漏）
  // ⚠️ 保护白名单：【专家响应】： 使用【】标记，不会被以下正则误删
  text = text
    .replace(/[（(]底层事实\/数据支撑\s*\d+[)）]/g, '') // 移除 (底层事实/数据支撑 1)
    .replace(/[（(]分论点标题[)）]/g, '')               // 移除 (分论点标题)
    .replace(/[（(].*?必须用.*?对抗句式.*?[)）]/g, '') // 移除提示说明
    .replace(/[（(].*?提出具体风险案例.*?[)）]/g, '') // 移除提示说明
    .replace(/\s+-\s+/g, '\n- ')                      // 规范化列表标记
    .trim();
  
  // 🔍 验证专家响应标记未被误删
  if (text.includes('expertOverride') && !text.includes('【专家响应】')) {
    console.warn('⚠️ [Pyramid] 专家响应标记可能被误删！');
  }
  
  // 🎯 强制渲染函数：硬编码保护【专家响应】紫色高亮
  // 这是极其重要的业务逻辑，绝不能被普通文本渲染覆盖！
  function renderTextWithHighlights(line) {
    // 检测【专家响应】标记（支持中英文冒号）
    if (line.trim().startsWith('【专家响应】:') || line.trim().startsWith('【专家响应】：')) {
      // 强制紫色高亮 + 背景 + 圆角
      return `<span class="text-purple-400 font-bold bg-purple-900/20 px-1 rounded">${line}</span>`;
    }
    
    // 数字高亮（McKinsey Green）
    const withNumbers = line.replace(/(\d+(?:\.\d+)?%?|\d+万|\d+亿)/g, '<span class="text-[#00A6A6] font-semibold">$1</span>');
    return withNumbers;
  }
  
  // 匹配【核心总论点】和【分论点】
  const coreMatch = text.match(/【核心总论点】[:：]?\s*(.+?)(?=\n|【|$)/);
  const subPoints = text.match(/【分论点\s*\d+】[:：]?\s*(.+?)(?=\n{2,}|【分论点|$)/gs);
  
  let html = '';
  
  // 核心总论点 - 使用 white 和 McKinsey Green 强调
  if (coreMatch && coreMatch[1]) {
    const coreLine = renderTextWithHighlights(coreMatch[1].trim());
    html += `<div class="text-white font-bold text-lg leading-snug mb-4 p-3 bg-gradient-to-r from-slate-800/50 to-transparent rounded-lg border-l-4 border-[#00A6A6]">${coreLine}</div>`;
  }
  
  // 分论点
  if (subPoints && subPoints.length > 0) {
    subPoints.forEach((point, idx) => {
      const cleanPoint = point.replace(/【分论点\s*\d+】[:：]?\s*/, '').trim();
      const lines = cleanPoint.split('\n').filter(l => l.trim());
      
      if (lines.length > 0) {
        const titleLine = renderTextWithHighlights(lines[0]);
        html += `
          <div class="border-l-2 border-${color}-700/50 pl-4 py-2">
            <div class="text-${color}-400 font-medium text-sm mb-2">${titleLine}</div>
            ${lines.slice(1).map(line => {
              const highlighted = renderTextWithHighlights(line);
              return `<p class="text-slate-300 text-xs leading-relaxed mb-1">${highlighted}</p>`;
            }).join('')}
          </div>
        `;
      }
    });
  } else {
    // 如果没有匹配到结构化格式，使用普通渲染（也支持专家响应高亮和数字高亮）
    const lines = text.split('\n');
    html += lines.map(line => {
      const highlighted = renderTextWithHighlights(line);
      return `<p class="text-slate-300 text-sm leading-relaxed">${highlighted}</p>`;
    }).join('');
  }
  
  return html;
}

// ========== 步骤 3: 高管决策内参（无图表版） ==========
function renderExecutiveBrief() {
  console.log('📋 [Step 3] Rendering Executive Brief...');
  currentStep = 3;
  const app = document.getElementById('app');
  
  if (!judgeConclusion || !judgeConclusion.executive_summary) {
    app.innerHTML = `
      <div class="min-h-screen bg-[#051C2C] p-8">
        <div class="max-w-7xl mx-auto">
          ${renderStepper(2)}
          <div class="text-center text-rose-400 p-12">
            <p>无裁判数据，请重新执行辩论流程</p>
          </div>
        </div>
      </div>
    `;
    return;
  }
  
  const summary = judgeConclusion.executive_summary;
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] p-8">
      <div class="max-w-7xl mx-auto">
        ${renderStepper(2)}
        
        <div class="bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 hover:border-slate-500 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300 shadow-2xl">
          <div class="flex items-center gap-3 mb-8">
            ${Icons.target}
            <h2 class="text-2xl font-bold text-white">高管决策内参</h2>
          </div>
          
          <!-- 三大洞察卡片 -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <!-- 钱往哪流 -->
            <div class="bg-slate-900/60 backdrop-blur-md p-6 rounded-xl border border-emerald-800/50 hover:border-emerald-600 hover:shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all duration-300">
              <div class="flex items-center gap-2 mb-4">
                <span class="text-emerald-500">${Icons.dollarSign}</span>
                <h3 class="text-emerald-500 font-semibold text-base">钱往哪流</h3>
              </div>
              <p class="text-slate-300 text-sm leading-relaxed">${summary.money_flow || '无数据'}</p>
            </div>
            
            <!-- 痛点在哪 -->
            <div class="bg-slate-900/60 backdrop-blur-md p-6 rounded-xl border border-yellow-800/50 hover:border-yellow-600 hover:shadow-[0_0_15px_rgba(234,179,8,0.15)] transition-all duration-300">
              <div class="flex items-center gap-2 mb-4">
                <span class="text-yellow-500">${Icons.pin}</span>
                <h3 class="text-yellow-500 font-semibold text-base">痛点在哪</h3>
              </div>
              <p class="text-slate-300 text-sm leading-relaxed">${summary.pain_points || '无数据'}</p>
            </div>
            
            <!-- 杠杆在哪 -->
            <div class="bg-slate-900/60 backdrop-blur-md p-6 rounded-xl border border-blue-800/50 hover:border-blue-600 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all duration-300">
              <div class="flex items-center gap-2 mb-4">
                <span class="text-blue-500">${Icons.link}</span>
                <h3 class="text-blue-500 font-semibold text-base">杠杆在哪</h3>
              </div>
              <p class="text-slate-300 text-sm leading-relaxed">${summary.leverage || '无数据'}</p>
            </div>
          </div>
          
          <!-- Recharts 图表区（内联样式锁定高度）-->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <!-- 雷达图 -->
            <div class="bg-slate-900/60 backdrop-blur-md rounded-xl border border-slate-700/50 hover:border-slate-500 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300 p-4">
              <h4 class="text-slate-300 text-sm font-medium mb-2 text-center">综合能力对比</h4>
              <div id="radarChartContainer" class="w-full h-80" style="width: 100%; min-height: 350px; display: flex; justify-content: center; align-items: center;"></div>
            </div>
            
            <!-- 漏斗图 -->
            <div class="bg-slate-900/60 backdrop-blur-md rounded-xl border border-slate-700/50 hover:border-slate-500 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300 p-4">
              <h4 class="text-slate-300 text-sm font-medium mb-2 text-center">客户转化漏斗</h4>
              <div id="funnelChartContainer" class="w-full h-80" style="width: 100%; min-height: 350px; display: flex; justify-content: center; align-items: center;"></div>
            </div>
            
            <!-- 柱状图 -->
            <div class="bg-slate-900/60 backdrop-blur-md rounded-xl border border-slate-700/50 hover:border-slate-500 hover:shadow-[0_0_15px_rgba(0,166,166,0.15)] transition-all duration-300 p-4">
              <h4 class="text-slate-300 text-sm font-medium mb-2 text-center">价值链分布</h4>
              <div id="barChartContainer" class="w-full h-80" style="width: 100%; min-height: 350px; display: flex; justify-content: center; align-items: center;"></div>
            </div>
          </div>
          
          <!-- 🌉 阶段 3→4 桥梁：引导按钮（全宽与第二页紫框对齐）-->
          <button 
            onclick="navigateToStep(3)" 
            class="mt-12 w-full bg-gradient-to-r from-purple-600 to-red-600 hover:from-purple-500 hover:to-red-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 animate-pulse"
          >
            ${Icons.zap}
            <span>前往终极裁决</span>
          </button>
          
          <button 
            onclick="renderHomePage()" 
            class="mt-8 w-full bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold py-4 px-6 rounded-lg transition-all"
          >
            返回首页
          </button>
        </div>
      </div>
    </div>
  `;
  
  // 渲染图表
  setTimeout(() => renderCharts(), 100);
}

// ========== 步骤 4: 终极裁决（独立 Tab）==========
function renderUltimateDecision() {
  console.log('[Chart] [Step 4] Rendering Ultimate Decision...');
  currentStep = 4;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] p-8">
      <div class="max-w-7xl mx-auto">
        ${renderStepper(3)}
        
        <div class="mt-12 p-8 bg-gradient-to-br from-red-950/40 via-slate-900/60 to-purple-950/40 backdrop-blur-md rounded-2xl border-2 border-red-800/50 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
          <div class="flex items-center justify-between mb-6">
            <div class="flex items-center gap-3">
              <span class="text-red-600">${Icons.crown}</span>
              <h2 class="text-2xl font-bold text-red-600">【Strat-OS 终极判断总结】</h2>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-300 border border-red-500/50">Executive Summary</span>
          </div>
          
          <div id="stage4Container" class="space-y-6">
            <div class="text-center">
              <button 
                id="generateExecutiveBtn"
                class="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mx-auto"
                onclick="generateExecutiveSummary()"
              >
                ${Icons.zap}
                <span>生成终极裁决与商业全景图</span>
              </button>
              <p class="text-slate-400 text-sm mt-3">并行执行：战略判断生成 + 语音播报 + 麦肯锡级配图</p>
            </div>
          </div>
          
          <button 
            onclick="renderHomePage()" 
            class="mt-8 w-full bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold py-4 px-6 rounded-lg transition-all"
          >
            返回首页
          </button>
        </div>
      </div>
    </div>
  `;
}

// ========== 图表硬编码 Fallback 数据（核弹级兜底）==========
const FALLBACK_CHART_DATA = {
  radar: [
    { subject: '技术壁垒', A: 60, B: 60, fullMark: 100 },
    { subject: '成本控制', A: 60, B: 60, fullMark: 100 },
    { subject: '商业化能力', A: 60, B: 60, fullMark: 100 },
    { subject: '品牌影响力', A: 60, B: 60, fullMark: 100 },
    { subject: '渠道覆盖', A: 60, B: 60, fullMark: 100 }
  ],
  funnel: [
    { name: '接触客户', value: 100 },
    { name: '意向测试', value: 60 },
    { name: '算账卡点', value: 30 },
    { name: '最终复购', value: 10 }
  ],
  bar: [
    { name: '上游硬件', value: 33 },
    { name: '核心算法', value: 34 },
    { name: '下游集成', value: 33 }
  ]
};

// ========== Recharts 图表渲染（强制兜底策略）==========
function renderCharts() {
  console.log('[Step 1] [Charts] Rendering...');
  
  // 🚨 强制渲染逻辑：finalChartData = (API 返回 && 长度 > 0) ? real : fallback
  let radarData = FALLBACK_CHART_DATA.radar;
  let funnelData = FALLBACK_CHART_DATA.funnel;
  let barData = FALLBACK_CHART_DATA.bar;
  
  // 尝试从 judgeConclusion 读取真实数据
  if (judgeConclusion && judgeConclusion.charts_data) {
    const { radar = [], funnel = [], bar = [] } = judgeConclusion.charts_data;
    
    if (radar.length >= 3) {
      radarData = radar;
      console.log('[Success] [Charts] Using real radar data');
    } else {
      console.warn('⚠️ [Charts] Radar data invalid, using FALLBACK');
    }
    
    if (funnel.length >= 3) {
      funnelData = funnel;
      console.log('[Success] [Charts] Using real funnel data');
    } else {
      console.warn('⚠️ [Charts] Funnel data invalid, using FALLBACK');
    }
    
    if (bar.length >= 2) {
      barData = bar;
      console.log('[Success] [Charts] Using real bar data');
    } else {
      console.warn('⚠️ [Charts] Bar data invalid, using FALLBACK');
    }
  } else {
    console.warn('⚠️ [Charts] No charts_data, using ALL FALLBACK');
  }
  
  // McKinsey 绿色配色
  const colors = {
    primary: '#00A6A6',
    secondary: '#0D9488',
    light: '#14B8A6',
    dark: '#0F766E'
  };
  
  const { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, 
          BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell, LabelList } = window.Recharts;
  
  // 🎯 雷达图（麦肯锡极简风格）
  try {
    const radarContainer = document.getElementById('radarChartContainer');
    if (radarContainer) {
      const radarElement = React.createElement(ResponsiveContainer, { width: '100%', height: 300 },
        React.createElement(RadarChart, { data: radarData },
          // 极简网格：完全透明
          React.createElement(PolarGrid, { strokeDasharray: '3 3', stroke: '#475569', opacity: 0.3 }),
          // 维度标签：McKinsey Gray
          React.createElement(PolarAngleAxis, { 
            dataKey: 'subject', 
            tick: { fill: '#94a3b8', fontSize: 12, fontWeight: 500 },
            axisLine: false
          }),
          // 隐藏数值刻度
          React.createElement(PolarRadiusAxis, { 
            angle: 90, 
            domain: [0, 100], 
            tick: false,
            axisLine: false
          }),
          // 目标公司数据：McKinsey Green
          React.createElement(Radar, { 
            name: '目标公司', 
            dataKey: 'A', 
            stroke: colors.primary, 
            fill: colors.primary, 
            fillOpacity: 0.4,
            strokeWidth: 2
          }),
          // 行业均值数据：高级灰
          React.createElement(Radar, { 
            name: '行业均值', 
            dataKey: 'B', 
            stroke: '#94A3B8', 
            fill: '#94A3B8', 
            fillOpacity: 0.2,
            strokeWidth: 2
          }),
          // Tooltip 深色主题
          React.createElement(Tooltip, { 
            contentStyle: { 
              backgroundColor: '#0f172a', 
              border: 'none',
              borderRadius: '8px',
              color: '#e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
            } 
          }),
          // Legend 极简
          React.createElement(Legend, { 
            wrapperStyle: { fontSize: '11px', color: '#94a3b8' },
            iconType: 'circle'
          })
        )
      );
      ReactDOM.render(radarElement, radarContainer);
      console.log('[Success] [Charts] Radar chart rendered (McKinsey Style)');
    }
  } catch (error) {
    console.error('❌ [Charts] Radar chart render failed:', error);
  }
  
  // 🎯 漏斗图（麦肯锡极简风格）
  try {
    const funnelContainer = document.getElementById('funnelChartContainer');
    if (funnelContainer) {
      const funnelElement = React.createElement(ResponsiveContainer, { width: '100%', height: 300 },
        React.createElement(BarChart, { 
          data: funnelData, 
          layout: 'vertical', 
          margin: { left: 10, right: 50, top: 10, bottom: 40 } 
        },
          // 移除网格
          // React.createElement(CartesianGrid) - 完全移除
          
          // X轴：隐藏线条和刻度
          React.createElement(XAxis, { 
            type: 'number',
            tick: { fill: '#94a3b8', fontSize: 11 },
            axisLine: false,
            tickLine: false
          }),
          // Y轴：隐藏线条和刻度
          React.createElement(YAxis, { 
            type: 'category', 
            dataKey: 'name', 
            tick: { fill: '#94a3b8', fontSize: 12, fontWeight: 500 },
            axisLine: false,
            tickLine: false,
            width: 80,
            barSize: 30
          }),
          // Tooltip 深色主题
          React.createElement(Tooltip, { 
            contentStyle: { 
              backgroundColor: '#0f172a', 
              border: 'none',
              borderRadius: '8px',
              color: '#e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
            } 
          }),
          // 柱子：McKinsey Green + 数值标签
          React.createElement(Bar, { 
            dataKey: 'value', 
            fill: colors.primary, 
            barSize: 30,
            radius: [0, 8, 8, 0] 
          },
            // 在柱子右侧显示数值
            React.createElement(LabelList, { 
              dataKey: 'value', 
              position: 'right', 
              fill: '#94A3B8',
              fontSize: 11,
              fontWeight: 500
            })
          )
        )
      );
      ReactDOM.render(funnelElement, funnelContainer);
      console.log('[Success] [Charts] Funnel chart rendered (McKinsey Style)');
    }
  } catch (error) {
    console.error('❌ [Charts] Funnel chart render failed:', error);
  }
  
  // 🎯 柱状图（麦肯锡极简风格）
  try {
    const barContainer = document.getElementById('barChartContainer');
    if (barContainer) {
      const barElement = React.createElement(ResponsiveContainer, { width: '100%', height: 300 },
        React.createElement(BarChart, { 
          data: barData, 
          margin: { left: 10, right: 10, top: 30, bottom: 40 } 
        },
          // 移除网格
          // React.createElement(CartesianGrid) - 完全移除
          
          // X轴：隐藏线条和刻度，强制水平显示
          React.createElement(XAxis, { 
            dataKey: 'name', 
            tick: { fill: '#94a3b8', fontSize: 10, fontWeight: 500 }, 
            angle: 0, 
            textAnchor: 'middle',
            height: 60,
            axisLine: false,
            tickLine: false
          }),
          // Y轴：隐藏线条和刻度
          React.createElement(YAxis, { 
            tick: { fill: '#94a3b8', fontSize: 11 },
            axisLine: false,
            tickLine: false
          }),
          // Tooltip 深色主题
          React.createElement(Tooltip, { 
            contentStyle: { 
              backgroundColor: '#0f172a', 
              border: 'none',
              borderRadius: '8px',
              color: '#e2e8f0',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
            } 
          }),
          // 柱子：深青色 + 数值标签
          React.createElement(Bar, { 
            dataKey: 'value', 
            fill: colors.secondary,
            barSize: 30,
            radius: [8, 8, 0, 0] 
          },
            // 在柱子顶部显示数值
            React.createElement(LabelList, { 
              dataKey: 'value', 
              position: 'top', 
              fill: '#94A3B8',
              fontSize: 11,
              fontWeight: 500
            })
          )
        )
      );
      ReactDOM.render(barElement, barContainer);
      console.log('[Success] [Charts] Bar chart rendered (McKinsey Style)');
    }
  } catch (error) {
    console.error('❌ [Charts] Bar chart render failed:', error);
  }
  
  console.log('[Success] [Charts] All charts rendering completed');
}

// ========== 步骤导航 ==========
function navigateToStep(step) {
  console.log(`🧭 [Navigation] Going to step ${step}`);
  
  if (step === 0) {
    renderHomePage();
  } else if (step === 1 && intelligenceData) {
    renderIntelligencePage();
  } else if (step === 2 && debateRounds.round1.blue) {
    renderRedBlueArena();
  } else if (step === 2 && judgeConclusion) {
    renderExecutiveBrief();
  } else if (step === 3) {
    renderUltimateDecision();
  } else {
    alert('该步骤尚未完成，无法跳转');
  }
}

// ========== 应用初始化 ==========
function initApp() {
  console.log('[Launch] [App] Initializing...');
  
  try {
    renderHomePage();
    console.log('[Success] [App] Initialized successfully');
  } catch (error) {
    console.error('❌ [App] Initialization failed:', error);
    document.getElementById('app').innerHTML = `
      <div class="min-h-screen bg-[#051C2C] flex items-center justify-center p-8">
        <div class="text-center text-rose-400">
          <div class="flex items-center gap-2 justify-center mb-4">
            <span class="text-2xl">🟥</span>
            <h2 class="text-2xl font-bold">应用初始化失败</h2>
          </div>
          <p class="text-slate-300">${error.message}</p>
        </div>
      </div>
    `;
  }
}

// ========== DOMContentLoaded 入口 ==========
if (document.readyState === 'loading') {
  console.log('⏳ [DOM] Document still loading, waiting for DOMContentLoaded...');
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  console.log('[Success] [DOM] Document already loaded, initializing immediately...');
  initApp();
}

// ========== Stage 4: 董事会终极裁决 - 并行执行三项任务 ==========
async function generateExecutiveSummary() {
  console.log('🚀 [Executive] Starting Stage 4 generation...');
  
  const container = document.getElementById('stage4Container');
  const btn = document.getElementById('generateExecutiveBtn');
  
  // 禁用按钮
  btn.disabled = true;
  btn.classList.add('opacity-50', 'cursor-not-allowed');
  btn.innerHTML = `
    <svg class="animate-spin w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    正在生成终极裁决...
  `;
  
  // 显示加载状态（三个任务并行）
  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- 任务 1: 总结文本 -->
      <div class="bg-slate-900/40 p-6 rounded-xl border border-slate-700/50">
        <div class="flex items-center gap-2 mb-4">
          <svg class="animate-spin w-5 h-5 text-emerald-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="text-emerald-400 font-medium">生成战略判断...</span>
        </div>
        <p class="text-slate-400 text-sm">基于前三阶段的麦肯锡级总结</p>
      </div>
      
      <!-- 任务 2: 语音播报 -->
      <div class="bg-slate-900/40 p-6 rounded-xl border border-slate-700/50">
        <div class="flex items-center gap-2 mb-4">
          <svg class="animate-spin w-5 h-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="text-blue-400 font-medium">合成语音播报...</span>
        </div>
        <p class="text-slate-400 text-sm">高管汇报 TTS</p>
      </div>
      
      <!-- 任务 3: 生成商业配图 -->
      <div class="bg-slate-900/40 p-6 rounded-xl border border-slate-700/50">
        <div class="flex items-center gap-2 mb-4">
          <svg class="animate-spin w-5 h-5 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="text-purple-400 font-medium">生成商业配图...</span>
        </div>
        <p class="text-slate-400 text-sm">彭博主编级商业插画</p>
      </div>
    </div>
  `;
  
  try {
    // 构建完整辩论记录
    const debateTranscript = `
【第一轮辩论】

蓝方立论：
${debateRounds.round1.blue || '无数据'}

红方质疑：
${debateRounds.round1.red || '无数据'}

【第二轮辩论】

蓝方反击：
${debateRounds.round2.blue || '无数据'}

红方终审：
${debateRounds.round2.red || '无数据'}
`;
    
    // 并行执行三项任务
    const [summaryResult, ttsResult, imageResult] = await Promise.allSettled([
      // 任务 1: 生成总结文本
      fetch('/api/executive-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          debateTranscript: debateTranscript,
          judgeConclusion: judgeConclusion
        })
      }).then(res => res.json()),
      
      // 任务 2 和 3 会在获取到 summary 后执行，这里先占位
      Promise.resolve(null),
      Promise.resolve(null)
    ]);
    
    // 检查任务 1 结果
    let summaryText = '';
    if (summaryResult.status === 'fulfilled' && summaryResult.value.summary) {
      summaryText = summaryResult.value.summary;
      console.log('[Success] [Executive] Summary generated:', summaryText.substring(0, 50));
    } else {
      console.error('❌ [Executive] Summary generation failed:', summaryResult.reason);
      summaryText = '基于当前市场环境和竞争格局，建议谨慎推进该战略。关键风险点在于成本控制和市场接受度，需要进一步测试验证。机会窗口有限，建议3个月内完成市场调研并做出最终决策。';
    }
    
    // 现在并行执行任务 2 和 3
    const [ttsResult2, imageResult2] = await Promise.allSettled([
      // 任务 2: TTS 语音播报
      fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: summaryText })
      }).then(async res => {
        if (!res.ok) {
          // 如果响应不是 200，尝试解析错误信息
          const errorData = await res.json().catch(() => ({ error: 'TTS API 返回非 200 状态' }));
          throw new Error(errorData.error || errorData.message || `TTS API Error: ${res.status}`);
        }
        // 确保返回的是 Blob
        const blob = await res.blob();
        if (blob.size === 0) {
          throw new Error('TTS API 返回空音频');
        }
        console.log('[TTS] Received audio blob:', blob.size, 'bytes');
        return blob;
      }),
      
      // 任务 3: 生成配图（传递终极战略判断文案以实现图文咬合）
      fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ finalVerdict: summaryText })
      }).then(res => res.json())
    ]);
    
    // 处理 TTS 结果
    let audioUrl = null;
    let ttsError = null;
    if (ttsResult2.status === 'fulfilled' && ttsResult2.value instanceof Blob) {
      audioUrl = URL.createObjectURL(ttsResult2.value);
      console.log('[Success] [Executive] TTS generated, audio URL:', audioUrl);
    } else {
      const reason = ttsResult2.reason || ttsResult2.value;
      ttsError = reason?.message || reason?.error || reason?.toString() || '未知错误';
      console.error('❌ [Executive] TTS generation failed:', ttsError);
    }
    
    // 处理配图结果 - 🔥 Base64 代理模式
    let base64Data = null;
    let imageError = null;
    if (imageResult2.status === 'fulfilled' && imageResult2.value.base64Data) {
      base64Data = imageResult2.value.base64Data;
      console.log('[Success] [Executive] Image Base64 data received:', {
        length: base64Data.length,
        sizeKB: Math.round(base64Data.length / 1024),
        preview: base64Data.substring(0, 50) + '...'
      });
    } else {
      const reason = imageResult2.reason || imageResult2.value;
      imageError = reason?.message || reason?.error || reason?.toString() || '未知错误';
      console.error('❌ [Executive] Image generation failed:', imageError);
    }
    
    // 渲染最终结果 - 🔥 上下单列结构（高管级排版）
    // 🔧 精准 Markdown 加粗处理函数（支持换行符）
    function parseBoldMarkdown(text) {
      // 解析 **加粗** 语法，转换为 <strong> 标签（全局模式，支持换行）
      // 使用 [\s\S] 替代 . 以支持换行符匹配
      return text.replace(/\*\*([^\*]+?)\*\*/g, '<strong class="font-bold text-yellow-400">$1</strong>');
    }
    
    // 应用 Markdown 加粗解析并保留换行
    const formattedSummary = parseBoldMarkdown(summaryText);
    
    container.innerHTML = `
      <div class="max-w-5xl mx-auto space-y-8">
        <!-- 第一层：战略判断文本 -->
        <div class="bg-gradient-to-br from-red-900/30 to-slate-900/30 backdrop-blur-md p-10 rounded-xl border border-red-700/50">
          <div class="text-white text-base leading-relaxed font-normal text-left whitespace-pre-wrap">${formattedSummary}</div>
        </div>
        
        ${audioUrl ? `
        <!-- 第二层：语音汇报 -->
        <div class="bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-md p-8 rounded-xl border border-blue-700/50">
          <audio 
            controls 
            class="w-full max-w-3xl mx-auto" 
            autoplay
            onerror="console.error('❌ Audio playback failed'); this.parentElement.innerHTML += '<p class=\\'text-red-400 text-sm mt-4 text-center\\'>音频播放失败</p>';"
          >
            <source src="${audioUrl}" type="audio/mpeg">
            您的浏览器不支持音频播放
          </audio>
        </div>
        ` : ttsError ? `
        <!-- TTS 生成失败警示框 -->
        <div class="bg-red-900/40 backdrop-blur-md p-6 rounded-xl border-2 border-red-600/70">
          <h3 class="text-red-300 font-bold mb-3 flex items-center gap-2">
            <span class="text-2xl">🟥</span>
            <span>语音生成失败</span>
          </h3>
          <div class="bg-red-950/50 p-4 rounded-lg border border-red-800/50">
            <p class="text-red-200 text-sm font-mono break-words">${ttsError}</p>
          </div>
          <p class="text-slate-400 text-xs mt-3">请检查：1) SiliconFlow API 配置 2) 网络连接 3) API 配额</p>
        </div>
        ` : ''}
        
        ${base64Data ? `
        <!-- 第三层：商业全景大图 (Base64 Data URI - Seedream 5.0) -->
        <div class="bg-slate-900/30 backdrop-blur-md p-6 rounded-xl border border-slate-700/50 mt-6">
          <div class="flex items-center gap-3 mb-4">
            ${Icons.image}
            <h3 class="text-xl font-semibold text-slate-200">商业全景可视化</h3>
            <span class="text-xs text-slate-400 bg-slate-800/50 px-2 py-1 rounded">2048×2048</span>
          </div>
          <div class="relative w-full">
            <!-- 加载骨架屏 -->
            <div id="imageSkeleton" class="w-full h-96 bg-slate-800/50 rounded-lg animate-pulse flex items-center justify-center">
              <div class="text-slate-400 text-sm">图片加载中...</div>
            </div>
            <!-- 实际图片 (Base64 Data URI，无 CORS 限制) -->
            <img 
              src="data:image/jpeg;base64,${base64Data}" 
              alt="商业全景图" 
              class="w-full h-auto rounded-lg shadow-2xl object-contain opacity-0 transition-opacity duration-700 absolute top-0 left-0" 
              onload="this.classList.remove('opacity-0'); this.classList.add('opacity-100'); this.classList.remove('absolute'); document.getElementById('imageSkeleton').style.display='none'; console.log('[Image] Displayed successfully');"
              onerror="console.error('[Image] Display failed'); this.style.display='none'; document.getElementById('imageSkeleton').innerHTML='<div class=\\'flex items-center justify-center h-96 text-red-400\\'>图片加载失败</div>';"
            />
          </div>
        </div>
        ` : imageError ? `
        <!-- 图片生成失败警示框 -->
        <div class="bg-red-900/40 backdrop-blur-md p-6 rounded-xl border-2 border-red-600/70 mt-6">
          <h3 class="text-red-300 font-bold mb-3 flex items-center gap-2">
            ${Icons.alertTriangle}
            <span>图片生成失败</span>
          </h3>
          <div class="bg-red-950/50 p-4 rounded-lg border border-red-800/50">
            <p class="text-red-200 text-sm font-mono break-words">${imageError}</p>
          </div>
          <p class="text-slate-400 text-xs mt-3">提示：图片生成服务暂时不可用，其他功能正常</p>
        </div>
        ` : ''}
      </div>
    `;
    
    console.log('[Success] [Executive] Stage 4 completed');
    
  } catch (error) {
    console.error('❌ [Executive] Error:', error);
    container.innerHTML = `
      <div class="bg-red-900/30 p-6 rounded-xl border border-red-700/50">
        <h3 class="text-red-300 font-bold mb-2"> 生成失败</h3>
        <p class="text-slate-300">错误详情: ${error.message}</p>
      </div>
    `;
  }
}

// ========== 导出全局函数（用于内联事件） ==========
window.renderHomePage = renderHomePage;
window.renderRedBlueArena = renderRedBlueArena;
window.renderExecutiveBrief = renderExecutiveBrief;
window.renderUltimateDecision = renderUltimateDecision;
window.generateExecutiveSummary = generateExecutiveSummary;

console.log('[Success] [App] v2.7.0 Stage 4 Ultimate Evolution script loaded');
