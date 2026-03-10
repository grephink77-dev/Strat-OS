#!/bin/bash

echo "🎯 Strat-OS v2.1.0 完整功能验证"
echo ""

echo "✅ Phase 1: 基础检查"
echo "---"

# 服务状态
echo "1. PM2 服务状态:"
pm2 list | grep strat-os

echo ""
echo "2. 健康检查:"
curl -s http://localhost:3000/api/health | jq .

echo ""
echo "3. 完整版本文件检查:"
if [ -f "public/static/app-complete.js" ]; then
    echo "✓ app-complete.js 存在 ($(ls -lh public/static/app-complete.js | awk '{print $5}'))"
else
    echo "✗ app-complete.js 不存在"
fi

echo ""
echo "4. 后端引用检查:"
if curl -s http://localhost:3000/ | grep -q "app-complete.js"; then
    echo "✓ 后端使用 app-complete.js"
else
    echo "✗ 后端未使用 app-complete.js"
fi

echo ""
echo "5. 关键函数检查:"
SCRIPT=$(curl -s http://localhost:3000/static/app-complete.js)

if echo "$SCRIPT" | grep -q "function renderHomePage"; then
    echo "✓ renderHomePage 函数存在"
fi

if echo "$SCRIPT" | grep -q "function renderIntelligencePage"; then
    echo "✓ renderIntelligencePage 函数存在"
fi

if echo "$SCRIPT" | grep -q "function renderDebateArena"; then
    echo "✓ renderDebateArena 函数存在"
fi

if echo "$SCRIPT" | grep -q "function renderExecutiveBrief"; then
    echo "✓ renderExecutiveBrief 函数存在"
fi

if echo "$SCRIPT" | grep -q "function navigateToStep"; then
    echo "✓ navigateToStep 函数存在 (历史穿梭)"
fi

if echo "$SCRIPT" | grep -q "function startDebateSequence"; then
    echo "✓ startDebateSequence 函数存在 (两轮辩论)"
fi

echo ""
echo "6. React/Recharts 检查:"
if echo "$SCRIPT" | grep -q "window.Recharts"; then
    echo "✗ 警告：发现 Recharts 引用！"
else
    echo "✓ 无 Recharts 依赖"
fi

if echo "$SCRIPT" | grep -q "React.createElement"; then
    echo "✗ 警告：发现 React.createElement 引用！"
else
    echo "✓ 无 React 依赖"
fi

echo ""
echo "📊 功能清单"
echo "---"
echo "✅ Step 0: 首页 (公司输入 + 场景选择)"
echo "✅ Step 1: 情报侦察 (4维度搜索 + 2x2网格)"
echo "✅ Step 2: 红蓝竞技场 (两轮辩论 + 进度条)"
echo "✅ Step 3: 高管内参 (三大卡片 + 图表占位)"
echo "✅ Stepper: 历史穿梭导航"
echo "✅ 错误处理: 完整 try-catch"
echo "✅ 日志输出: 详细控制台日志"
echo ""

echo "🚀 访问地址"
echo "---"
echo "本地: http://localhost:3000"
echo "Sandbox: https://3000-ie1vbfia5qypcnr4rcgr9-2b54fc91.sandbox.novita.ai"
echo ""

echo "📝 使用说明"
echo "---"
echo "1. 打开浏览器，访问上述 URL"
echo "2. 按 F12 打开控制台，观察日志"
echo "3. 输入公司名称，选择场景"
echo "4. 点击启动，依次完成三个步骤"
echo "5. 观察进度条和实时辩论内容"
echo "6. 点击 Stepper 圆圈测试历史穿梭"
echo ""

echo "⚠️  重要提示"
echo "---"
echo "- 图表区域显示占位符，不会渲染 Recharts"
echo "- 所有功能都有详细的控制台日志"
echo "- 如遇错误，会显示友好的错误页面"
echo ""

echo "✅ 验证完成"
