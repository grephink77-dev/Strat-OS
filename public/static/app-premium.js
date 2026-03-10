// Strat-OS - Premium Edition v2.5.0
// 商业级 UI/UX + AI 逻辑重塑

console.log('🚀 [App] Loading Strat-OS v2.5.0 Premium...');

// ========== 全局状态管理 ==========
let currentStep = 0;
let companyName = '';
let selectedScenario = '';
let intelligenceData = null;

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

// ========== Lucide Icons SVG 定义 ==========
const Icons = {
  shield: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`,
  swords: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7l4-4m0 0l4 4m-4-4v18m-8-4l4-4m0 0l-4-4m4 4h12"/></svg>`,
  activity: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
  target: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>`,
  search: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`,
  trendingUp: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`,
  alertTriangle: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
  barChart: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`
};

// ========== 步骤 0: 首页 ==========
function renderHomePage() {
  console.log('📱 [Step 0] Rendering homepage...');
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

        <div class="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 shadow-2xl">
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
          Powered by MBB Framework · v2.5.0 Premium
        </div>
      </div>
    </div>
  `;

  document.getElementById('launchBtn').addEventListener('click', handleLaunch);
  console.log('✅ [Step 0] Homepage rendered');
}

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

  console.log(`🎯 [Launch] Company: ${companyName}, Scenario: ${selectedScenario}`);
  await renderIntelligencePage();
}

// ========== Stepper 组件 ==========
function renderStepper(activeStep) {
  const steps = [
    { num: 1, name: '全网情报侦察', complete: currentStep > 0 },
    { num: 2, name: 'MoE红蓝竞技场', complete: currentStep > 1 },
    { num: 3, name: '高管决策内参', complete: currentStep > 2 }
  ];

  return `
    <div class="flex items-center justify-center mb-8">
      ${steps.map((step, idx) => `
        <div class="flex items-center">
          <button 
            onclick="navigateToStep(${step.num})"
            class="flex flex-col items-center gap-2 group ${currentStep >= step.num - 1 ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}"
            ${currentStep < step.num - 1 ? 'disabled' : ''}
          >
            <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all
              ${activeStep === step.num - 1 
                ? 'bg-teal-500 text-white scale-110' 
                : step.complete 
                  ? 'bg-teal-600/50 text-teal-200 hover:bg-teal-600/70 hover:scale-105' 
                  : 'bg-slate-700 text-slate-400'
              }">
              ${step.num}
            </div>
            <span class="text-xs ${activeStep === step.num - 1 ? 'text-teal-400' : 'text-slate-500'}">${step.name}</span>
          </button>
          ${idx < steps.length - 1 ? '<div class="w-16 h-0.5 bg-slate-700 mx-2"></div>' : ''}
        </div>
      `).join('')}
    </div>
  `;
}

// ========== 历史穿梭导航 ==========
function navigateToStep(stepNum) {
  console.log(`🔄 [Navigate] Switching to step ${stepNum}`);
  
  if (stepNum - 1 > currentStep) {
    console.warn('⚠️ [Navigate] Cannot jump to future step');
    return;
  }

  switch(stepNum) {
    case 1:
      if (intelligenceData) {
        renderIntelligencePageWithData();
      }
      break;
    case 2:
      if (intelligenceData) {
        renderDebateArena();
      }
      break;
    case 3:
      if (judgeConclusion) {
        renderExecutiveBrief();
      }
      break;
  }
}

// ========== 步骤 1: 情报侦察 ==========
async function renderIntelligencePage() {
  console.log('📡 [Step 1] Starting intelligence gathering...');
  currentStep = 1;
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] p-6">
      ${renderStepper(1)}
      
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-8">
          <div class="inline-flex items-center gap-2 text-3xl font-bold text-white mb-2">
            ${Icons.search}
            <h2>全网深度情报侦察</h2>
          </div>
          <p class="text-slate-400">正在对 <span class="text-teal-400 font-semibold">${companyName}</span> 进行四维度搜索...</p>
        </div>

        <div id="loadingArea" class="flex flex-col items-center justify-center py-12">
          <div class="animate-spin rounded-full h-16 w-16 border-4 border-teal-500 border-t-transparent mb-4"></div>
          <p class="text-slate-400">正在搜索：宏观规模、供应链、竞品、客户痛点...</p>
        </div>

        <div id="gridArea" class="grid grid-cols-2 gap-6 hidden"></div>

        <div id="nextStepBtnContainer" class="text-center mt-8 hidden">
          <button 
            id="nextStepBtn"
            class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-3 px-8 rounded-lg transition-all shadow-lg inline-flex items-center gap-2"
          >
            <span>确认情报无误，进入红蓝军辩论</span>
            ${Icons.swords}
          </button>
        </div>
      </div>
    </div>
  `;

  try {
    await fetchIntelligence();
  } catch (error) {
    console.error('❌ [Step 1] Intelligence fetch failed:', error);
    showError('情报搜索失败: ' + error.message);
  }
}

async function fetchIntelligence() {
  console.log('🔍 [API] Fetching intelligence data...');
  
  const response = await fetch('/api/intelligence', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ company: companyName, scenario: selectedScenario })
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  intelligenceData = await response.json();
  console.log('✅ [API] Intelligence data received');

  renderIntelligenceGrid();
}

function renderIntelligenceGrid() {
  console.log('🎨 [Step 1] Rendering intelligence grid...');
  
  document.getElementById('loadingArea').classList.add('hidden');
  const grid = document.getElementById('gridArea');
  grid.classList.remove('hidden');

  const dimensions = [
    { title: '宏观市场规模', data: intelligenceData.market_scale, color: 'border-blue-500/30 bg-blue-900/10', icon: Icons.trendingUp },
    { title: '产业链供应商', data: intelligenceData.supply_chain, color: 'border-purple-500/30 bg-purple-900/10', icon: Icons.target },
    { title: '竞争对手分析', data: intelligenceData.competitors, color: 'border-orange-500/30 bg-orange-900/10', icon: Icons.swords },
    { title: '客户痛点洞察', data: intelligenceData.pain_points, color: 'border-green-500/30 bg-green-900/10', icon: Icons.alertTriangle }
  ];

  grid.innerHTML = dimensions.map(dim => `
    <div class="p-6 rounded-xl border ${dim.color} backdrop-blur-sm">
      <div class="flex items-center gap-2 mb-4">
        ${dim.icon}
        <h3 class="text-lg font-bold text-white">${dim.title}</h3>
      </div>
      <div class="space-y-3">
        ${(dim.data.results || []).slice(0, 3).map(item => `
          <div class="p-3 bg-slate-800/50 rounded-lg">
            <h4 class="text-sm font-semibold text-slate-200 mb-1">${item.title || '无标题'}</h4>
            <p class="text-xs text-slate-400 line-clamp-2">${item.snippet || '无摘要'}</p>
            ${item.link ? `<a href="${item.link}" target="_blank" class="text-xs text-teal-400 hover:underline mt-1 inline-block">查看详情 →</a>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  document.getElementById('nextStepBtnContainer').classList.remove('hidden');
  document.getElementById('nextStepBtn').addEventListener('click', () => {
    console.log('➡️ [Step 1] Proceeding to Step 2...');
    renderDebateArena();
  });

  console.log('✅ [Step 1] Grid rendered');
}

function renderIntelligencePageWithData() {
  currentStep = 1;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] p-6">
      ${renderStepper(1)}
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-8">
          <div class="inline-flex items-center gap-2 text-3xl font-bold text-white mb-2">
            ${Icons.search}
            <h2>全网深度情报侦察</h2>
          </div>
          <p class="text-slate-400"><span class="text-teal-400 font-semibold">${companyName}</span> - ${selectedScenario}</p>
        </div>
        <div id="gridArea" class="grid grid-cols-2 gap-6"></div>
        <div class="text-center mt-8">
          <button onclick="renderDebateArena()" class="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-3 px-8 rounded-lg inline-flex items-center gap-2">
            <span>进入红蓝军辩论</span>
            ${Icons.swords}
          </button>
        </div>
      </div>
    </div>
  `;
  
  renderIntelligenceGrid();
}

// ========== 步骤 2: 红蓝竞技场（商业级 UI）==========
async function renderDebateArena() {
  console.log('⚔️ [Step 2] Starting debate arena...');
  currentStep = 2;
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] p-6">
      ${renderStepper(2)}
      
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-8">
          <div class="inline-flex items-center gap-2 text-3xl font-bold text-white mb-2">
            ${Icons.swords}
            <h2>MoE 红蓝军对抗辩论</h2>
          </div>
          <p class="text-slate-400">${companyName} - ${selectedScenario}</p>
        </div>

        <!-- 进度条 -->
        <div class="mb-6">
          <div class="flex justify-between text-xs text-slate-400 mb-2">
            <span id="progressText">准备启动辩论...</span>
            <span id="progressPercent">0%</span>
          </div>
          <div class="w-full bg-slate-700 rounded-full h-2">
            <div id="progressBar" class="bg-teal-500 h-2 rounded-full transition-all duration-500" style="width: 0%"></div>
          </div>
        </div>

        <!-- ⭐ 关键：items-stretch 确保等高 -->
        <div class="grid grid-cols-2 gap-6 items-stretch">
          <!-- 左侧：蓝军 Kimi -->
          <div class="space-y-6 flex flex-col">
            <!-- ⭐ 使用 h-full flex flex-col -->
            <div class="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6 h-full flex flex-col">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  ${Icons.shield}
                </div>
                <div>
                  <h3 class="text-base font-semibold text-slate-100">蓝军 (Kimi)</h3>
                  <p class="text-xs text-slate-400">看多派 · 战略机会分析</p>
                </div>
              </div>
              <div id="blueRound1Content" class="flex-1 text-slate-400 text-sm leading-relaxed">
                <div class="flex items-center justify-center h-full text-slate-500">
                  <div class="animate-pulse">等待蓝军立论...</div>
                </div>
              </div>
            </div>

            <div id="blueRound2Container" class="bg-blue-900/10 border border-blue-500/20 rounded-xl p-6 hidden">
              <div class="flex items-center gap-2 text-xs text-blue-400 mb-2">
                ${Icons.shield}
                <span>回合2 · 蓝军二次反驳</span>
              </div>
              <div id="blueRound2Content" class="text-slate-400 text-sm leading-relaxed"></div>
            </div>
          </div>

          <!-- 右侧：红军 DeepSeek -->
          <div class="space-y-6 flex flex-col">
            <!-- ⭐ 使用 h-full flex flex-col -->
            <div class="bg-red-900/20 border border-red-500/30 rounded-xl p-6 h-full flex flex-col">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white font-bold">
                  ${Icons.alertTriangle}
                </div>
                <div>
                  <h3 class="text-base font-semibold text-slate-100">红军 (DeepSeek)</h3>
                  <p class="text-xs text-slate-400">看空派 · 风险隐患批判</p>
                </div>
              </div>
              <div id="redRound1Content" class="flex-1 text-slate-400 text-sm leading-relaxed">
                <div class="flex items-center justify-center h-full text-slate-500">
                  <div class="animate-pulse">等待红军反驳...</div>
                </div>
              </div>
            </div>

            <div id="redRound2Container" class="bg-red-900/10 border border-red-500/20 rounded-xl p-6 hidden">
              <div class="flex items-center gap-2 text-xs text-rose-400 mb-2">
                ${Icons.alertTriangle}
                <span>回合2 · 红军终极施压</span>
              </div>
              <div id="redRound2Content" class="text-slate-400 text-sm leading-relaxed"></div>
            </div>
          </div>
        </div>

        <div id="judgeButtonContainer" class="text-center mt-8 hidden">
          <button onclick="callJudgeAndProceed()" class="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-3 px-8 rounded-lg inline-flex items-center gap-2">
            ${Icons.target}
            <span>召唤裁判，进入高管内参</span>
          </button>
        </div>
      </div>
    </div>
  `;

  startDebateSequence();
}

async function startDebateSequence() {
  console.log('🎭 [Debate] Starting 2-round debate sequence...');
  
  try {
    updateProgress(10, '回合1: 蓝军正在立论...');
    await callBlueTeam(1);
    updateProgress(30, '回合1: 蓝军立论完成');

    updateProgress(40, '回合1: 红军正在反驳...');
    await callRedTeam(1);
    updateProgress(60, '回合1: 红军反驳完成');

    updateProgress(65, '回合2: 蓝军正在二次反驳...');
    await callBlueTeam(2);
    updateProgress(80, '回合2: 蓝军二次反驳完成');

    updateProgress(85, '回合2: 红军正在终极施压...');
    await callRedTeam(2);
    updateProgress(100, '辩论完成！');

    document.getElementById('judgeButtonContainer').classList.remove('hidden');
    console.log('✅ [Debate] 2-round sequence completed');
    
  } catch (error) {
    console.error('❌ [Debate] Sequence failed:', error);
    showError('辩论过程出错: ' + error.message);
  }
}

async function callBlueTeam(round) {
  console.log(`🔵 [API] Calling Blue Team (Round ${round})...`);
  
  const response = await fetch('/api/blue-team', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      company: companyName,
      scenario: selectedScenario,
      intelligenceData: intelligenceData
    })
  });

  if (!response.ok) {
    throw new Error(`Blue Team API failed: ${response.status}`);
  }

  const data = await response.json();
  
  if (round === 1) {
    debateRounds.round1.blue = data.analysis;
    document.getElementById('blueRound1Content').innerHTML = formatBlueOutput(data.analysis);
  } else {
    debateRounds.round2.blue = data.analysis;
    document.getElementById('blueRound2Container').classList.remove('hidden');
    document.getElementById('blueRound2Content').innerHTML = formatBlueOutput(data.analysis);
  }

  setTimeout(() => {
    const container = round === 1 ? 
      document.getElementById('blueRound1Content') : 
      document.getElementById('blueRound2Content');
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);

  console.log(`✅ [API] Blue Team Round ${round} completed`);
}

async function callRedTeam(round) {
  console.log(`🔴 [API] Calling Red Team (Round ${round})...`);
  
  const blueAnalysis = round === 1 ? debateRounds.round1.blue : debateRounds.round2.blue;
  
  const response = await fetch('/api/red-team', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      company: companyName,
      scenario: selectedScenario,
      intelligenceData: intelligenceData,
      blueTeamAnalysis: blueAnalysis
    })
  });

  if (!response.ok) {
    throw new Error(`Red Team API failed: ${response.status}`);
  }

  const data = await response.json();
  
  if (round === 1) {
    debateRounds.round1.red = data.red_team_critique;
    document.getElementById('redRound1Content').innerHTML = formatRedOutput(data.red_team_critique);
  } else {
    debateRounds.round2.red = data.red_team_critique;
    document.getElementById('redRound2Container').classList.remove('hidden');
    document.getElementById('redRound2Content').innerHTML = formatRedOutput(data.red_team_critique);
  }

  setTimeout(() => {
    const container = round === 1 ? 
      document.getElementById('redRound1Content') : 
      document.getElementById('redRound2Content');
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 100);

  console.log(`✅ [API] Red Team Round ${round} completed`);
}

// ⭐ 三级排版：核心洞察 + 论据列表
function formatBlueOutput(text) {
  const lines = text.split('\n').filter(l => l.trim());
  if (lines.length === 0) return `<div class="text-slate-400">${text}</div>`;
  
  // 第一行 = 核心洞察（一级标题）
  const title = lines[0];
  const rest = lines.slice(1);
  
  return `
    <div class="space-y-3">
      <div class="text-base font-semibold text-slate-100 leading-relaxed">${title}</div>
      ${rest.length > 0 ? `
        <div class="pl-4 border-l-2 border-blue-400/30 space-y-2">
          ${rest.map(line => `
            <div class="text-sm text-slate-400 leading-relaxed">${line}</div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function formatRedOutput(text) {
  const lines = text.split('\n').filter(l => l.trim());
  if (lines.length === 0) return `<div class="text-slate-400">${text}</div>`;
  
  // 第一行 = 反驳核心（一级标题）
  const title = lines[0];
  const rest = lines.slice(1);
  
  return `
    <div class="space-y-3">
      <div class="text-base font-semibold text-slate-100 leading-relaxed">${title}</div>
      ${rest.length > 0 ? `
        <div class="pl-4 border-l-2 border-rose-400/30 space-y-2">
          ${rest.map(line => `
            <div class="text-sm text-slate-400 leading-relaxed">${line}</div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function updateProgress(percent, text) {
  document.getElementById('progressBar').style.width = percent + '%';
  document.getElementById('progressPercent').textContent = percent + '%';
  document.getElementById('progressText').textContent = text;
}

async function callJudgeAndProceed() {
  console.log('👨‍⚖️ [Judge] Calling judge API...');
  updateProgress(90, '正在召唤裁判总结...');

  try {
    const debateTranscript = [
      { round: 1, speaker: 'blue', content: debateRounds.round1.blue },
      { round: 1, speaker: 'red', content: debateRounds.round1.red },
      { round: 2, speaker: 'blue', content: debateRounds.round2.blue },
      { round: 2, speaker: 'red', content: debateRounds.round2.red }
    ];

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
      throw new Error(`Judge API failed: ${response.status}`);
    }

    judgeConclusion = await response.json();
    console.log('✅ [Judge] Conclusion received');
    
    renderExecutiveBrief();
    
  } catch (error) {
    console.error('❌ [Judge] Failed:', error);
    showError('裁判总结失败: ' + error.message);
  }
}

// ========== 步骤 3: 高管决策内参（无图表）==========
function renderExecutiveBrief() {
  console.log('📊 [Step 3] Rendering executive brief (NO CHARTS)...');
  currentStep = 3;
  const app = document.getElementById('app');

  const summary = judgeConclusion.executive_summary || {};

  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] p-6">
      ${renderStepper(3)}
      
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-8">
          <div class="inline-flex items-center gap-2 text-3xl font-bold text-white mb-2">
            ${Icons.target}
            <h2>高管决策内参</h2>
          </div>
          <p class="text-slate-400">${companyName} - ${selectedScenario}</p>
        </div>

        <div class="grid grid-cols-3 gap-6 mb-8">
          <div class="bg-gradient-to-br from-blue-900/30 to-blue-800/20 border border-blue-500/30 rounded-xl p-6">
            <div class="flex items-center gap-2 text-blue-400 text-sm font-semibold mb-2">
              ${Icons.trendingUp}
              <span>钱往哪流</span>
            </div>
            <div class="text-white text-base leading-relaxed whitespace-pre-wrap">${summary.money_flow || '数据加载中...'}</div>
          </div>

          <div class="bg-gradient-to-br from-orange-900/30 to-orange-800/20 border border-orange-500/30 rounded-xl p-6">
            <div class="flex items-center gap-2 text-orange-400 text-sm font-semibold mb-2">
              ${Icons.alertTriangle}
              <span>痛点在哪</span>
            </div>
            <div class="text-white text-base leading-relaxed whitespace-pre-wrap">${summary.pain_points || '数据加载中...'}</div>
          </div>

          <div class="bg-gradient-to-br from-green-900/30 to-green-800/20 border border-green-500/30 rounded-xl p-6">
            <div class="flex items-center gap-2 text-green-400 text-sm font-semibold mb-2">
              ${Icons.target}
              <span>杠杆在哪</span>
            </div>
            <div class="text-white text-base leading-relaxed whitespace-pre-wrap">${summary.leverage || '数据加载中...'}</div>
          </div>
        </div>

        <div class="bg-slate-800/30 border-2 border-dashed border-slate-600 rounded-xl p-12">
          <div class="text-center">
            <div class="text-4xl mb-4">${Icons.barChart}</div>
            <h3 class="text-xl font-bold text-slate-400 mb-2">商业图表可视化</h3>
            <p class="text-slate-500 text-sm mb-4">图表功能正在优化中，暂不渲染</p>
            <div class="grid grid-cols-3 gap-4 mt-6">
              <div class="h-48 bg-slate-700/30 rounded-lg flex items-center justify-center">
                <span class="text-slate-600 text-xs">雷达图占位</span>
              </div>
              <div class="h-48 bg-slate-700/30 rounded-lg flex items-center justify-center">
                <span class="text-slate-600 text-xs">漏斗图占位</span>
              </div>
              <div class="h-48 bg-slate-700/30 rounded-lg flex items-center justify-center">
                <span class="text-slate-600 text-xs">柱状图占位</span>
              </div>
            </div>
          </div>
        </div>

        <div class="text-center mt-8">
          <button onclick="renderHomePage()" class="bg-slate-600 hover:bg-slate-700 text-white font-semibold py-3 px-8 rounded-lg">
            返回首页
          </button>
        </div>
      </div>
    </div>
  `;

  console.log('✅ [Step 3] Executive brief rendered (charts placeholder only)');
}

// ========== 错误处理 ==========
function showError(message) {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] flex items-center justify-center p-6">
      <div class="max-w-2xl w-full bg-red-900/20 border border-red-500/50 rounded-xl p-8 text-center">
        <div class="text-5xl mb-4">${Icons.alertTriangle}</div>
        <h2 class="text-2xl font-bold text-white mb-4">系统错误</h2>
        <p class="text-red-200 mb-6">${message}</p>
        <button onclick="renderHomePage()" class="bg-slate-600 hover:bg-slate-700 text-white font-semibold py-3 px-6 rounded-lg">
          返回首页
        </button>
      </div>
    </div>
  `;
}

// ========== 初始化 ==========
function initApp() {
  console.log('🎬 [Init] Initializing Strat-OS v2.5.0...');
  renderHomePage();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

window.renderHomePage = renderHomePage;
window.navigateToStep = navigateToStep;
window.renderDebateArena = renderDebateArena;
window.renderExecutiveBrief = renderExecutiveBrief;
window.callJudgeAndProceed = callJudgeAndProceed;

console.log('✅ [Init] Strat-OS v2.5.0 Premium loaded successfully');
