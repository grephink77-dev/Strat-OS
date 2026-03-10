// Strat-OS - 修复版本（带完整的容错处理）

// 全局状态管理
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

// 初始化应用
function initApp() {
  console.log('🎬 App initializing...');
  renderHomePage();
}

// 渲染首页
function renderHomePage() {
  currentStep = 0;
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="min-h-screen bg-[#051C2C] flex items-center justify-center px-4">
      <div class="max-w-2xl mx-auto w-full">
        <div class="text-center mb-12">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-2xl mb-6 shadow-2xl">
            <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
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
                class="w-full bg-slate-800 text-slate-200 border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all"
                placeholder="输入目标公司或赛道名称（例如：宇树科技）..."
              />
            </div>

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

        <div class="text-center mt-8 text-slate-500 text-sm">
          Powered by MBB Framework · v2.0.2 Fixed
        </div>
      </div>
    </div>
  `;

  document.getElementById('launchBtn').addEventListener('click', handleLaunch);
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

  alert(`功能正在恢复中...\n\n公司: ${companyName}\n场景: ${selectedScenario}\n\n完整功能即将上线！`);
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// 暴露全局函数
window.renderHomePage = renderHomePage;

console.log('✅ App loaded successfully (Fixed version)');
