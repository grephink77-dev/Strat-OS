#!/bin/bash

echo "========================================"
echo "Stage 3: Recharts 可视化测试"
echo "========================================"
echo ""

echo "1️⃣  检查服务健康..."
HEALTH=$(curl -s http://localhost:3000/api/health | jq -r .status)
if [ "$HEALTH" = "ok" ]; then
  echo "✅ 服务正常运行"
else
  echo "❌ 服务异常"
  exit 1
fi
echo ""

echo "2️⃣  检查 React 和 Recharts CDN 加载..."
REACT_CHECK=$(curl -s http://localhost:3000/ | grep -c "react@18/umd/react.production.min.js")
RECHARTS_CHECK=$(curl -s http://localhost:3000/ | grep -c "recharts@2.10.3/dist/Recharts.js")

if [ "$REACT_CHECK" -gt 0 ] && [ "$RECHARTS_CHECK" -gt 0 ]; then
  echo "✅ React 和 Recharts CDN 已加载"
else
  echo "❌ CDN 加载失败"
  exit 1
fi
echo ""

echo "3️⃣  检查前端图表容器..."
CHART_CONTAINERS=$(curl -s http://localhost:3000/static/app.js | grep -c "id=\".*Chart\"")
if [ "$CHART_CONTAINERS" -ge 3 ]; then
  echo "✅ 找到 $CHART_CONTAINERS 个图表容器"
else
  echo "❌ 图表容器不足"
fi
echo ""

echo "4️⃣  检查 Recharts 渲染函数..."
RECHARTS_FUNC=$(curl -s http://localhost:3000/static/app.js | grep -c "window.Recharts")
if [ "$RECHARTS_FUNC" -gt 0 ]; then
  echo "✅ Recharts 渲染函数已定义"
else
  echo "❌ Recharts 渲染函数缺失"
fi
echo ""

echo "5️⃣  测试红军 API 数据结构..."
RESPONSE=$(curl -s -X POST http://localhost:3000/api/red-team \
  -H "Content-Type: application/json" \
  -d '{
    "company": "测试公司",
    "scenario": "市场进入策略",
    "intelligenceData": {
      "market_scale": [{"title": "test", "snippet": "test", "link": "http://test.com"}],
      "supply_chain": [],
      "competitors": [],
      "pain_points": []
    },
    "blueTeamAnalysis": "测试蓝军分析"
  }')

HAS_CHARTS=$(echo "$RESPONSE" | jq -r '.charts_data' | grep -c "radar")
if [ "$HAS_CHARTS" -gt 0 ]; then
  echo "✅ API 返回包含 charts_data"
  echo ""
  echo "📊 图表数据预览："
  echo "$RESPONSE" | jq '.charts_data'
else
  echo "❌ API 返回缺少 charts_data"
fi
echo ""

echo "6️⃣  检查 PM2 进程状态..."
pm2 list | grep -q "strat-os.*online"
if [ $? -eq 0 ]; then
  echo "✅ PM2 进程在线"
else
  echo "❌ PM2 进程异常"
fi
echo ""

echo "========================================"
echo "测试完成！"
echo "========================================"
echo ""
echo "📱 访问 URL："
echo "   本地: http://localhost:3000"
echo "   Sandbox: https://3000-ie1vbfia5qypcnr4rcgr9-2b54fc91.sandbox.novita.ai"
echo ""
echo "🧪 测试流程："
echo "   1. 打开首页"
echo "   2. 输入公司名称（例如：宇树科技）"
echo "   3. 选择分析场景（例如：市场进入策略）"
echo "   4. 点击「启动战略尽调」"
echo "   5. 等待 Step 1 情报搜索完成"
echo "   6. 点击「✅ 确认情报无误」"
echo "   7. 等待 Step 2 蓝军分析完成（~13s）"
echo "   8. 等待 Step 2 红军分析完成（~120s）"
echo "   9. 点击「进入高管决策内参」"
echo "   10. 查看 Step 3 三大洞察 + Recharts 图表"
echo ""
echo "🎨 预期效果："
echo "   - 三张高级商业图表（雷达图、漏斗图、柱状图）"
echo "   - 麦肯锡绿主色调 (#00A6A6)"
echo "   - 深色透明背景"
echo "   - 清晰的文字和标签"
echo "   - 整洁的卡片间距"
echo ""
