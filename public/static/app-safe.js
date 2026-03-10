// Strat-OS - 安全降级版本（无React依赖）

console.log('🚀 App script loaded');

// 全局状态
let currentStep = 0;
let companyName = '';
let selectedScenario = '';

// 场景选项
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

// 渲染首页
function renderHomePage() {
  console.log('📱 Rendering homepage...');
  
  const app = document.getElementById('app');
  if (!app) {
    console.error('❌ #app element not found!');
    return;
  }
  
  console.log('✓ #app element found');
  
  try {
    app.innerHTML = `
      <div class="min-h-screen bg-[#051C2C] flex items-center justify-center px-4">
        <div class="max-w-2xl mx-auto w-full">
          <!-- Logo -->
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
              <!-- 公司输入 -->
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

              <!-- 场景选择 -->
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

              <!-- 启动按钮 -->
              <button 
                id="launchBtn"
                class="w-full bg-[#00A6A6] hover:bg-teal-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <span>启动战略尽调</span>
              </button>
            </div>
          </div>

          <div class="text-center mt-8 text-slate-500 text-sm">
            Powered by MBB Framework · v2.0.0 Safe Mode
          </div>
        </div>
      </div>
    `;
    
    console.log('✓ HTML rendered');
    
    // 绑定按钮事件
    const launchBtn = document.getElementById('launchBtn');
    if (launchBtn) {
      console.log('✓ Launch button found, binding event');
      launchBtn.addEventListener('click', () => {
        console.log('🎯 Launch button clicked');
        alert('系统正在恢复中...\n已进入安全模式');
      });
    } else {
      console.error('❌ Launch button not found');
    }
    
  } catch (error) {
    console.error('❌ Error rendering homepage:', error);
    app.innerHTML = `
      <div class="min-h-screen bg-[#051C2C] flex items-center justify-center px-4">
        <div class="max-w-2xl mx-auto text-center">
          <div class="bg-red-900/50 border border-red-500 rounded-lg p-8 text-white">
            <h2 class="text-2xl font-bold mb-4">⚠️ 渲染错误</h2>
            <p class="text-red-200 mb-4">${error.message}</p>
            <pre class="text-left text-xs bg-black/50 p-4 rounded overflow-auto">${error.stack}</pre>
          </div>
        </div>
      </div>
    `;
  }
}

// 初始化
function initApp() {
  console.log('🎬 Initializing app...');
  console.log('Document ready state:', document.readyState);
  
  renderHomePage();
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  console.log('⏳ Document still loading, waiting for DOMContentLoaded...');
  document.addEventListener('DOMContentLoaded', () => {
    console.log('✓ DOMContentLoaded fired');
    initApp();
  });
} else {
  console.log('✓ Document already loaded');
  initApp();
}

console.log('📝 Script execution complete');
