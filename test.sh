#!/bin/bash

# Strat-OS 功能测试脚本

echo "========================================="
echo "🧪 Strat-OS 功能测试"
echo "========================================="
echo ""

# 测试 1: 健康检查
echo "✅ 测试 1: 健康检查接口"
curl -s http://localhost:3000/api/health | jq .
echo ""

# 测试 2: 首页访问
echo "✅ 测试 2: 首页 HTML 结构"
curl -s http://localhost:3000 | grep -o '<title>.*</title>'
echo ""

# 测试 3: 静态资源
echo "✅ 测试 3: 静态资源访问"
echo "CSS: $(curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/static/style.css)"
echo "JS: $(curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/static/app.js)"
echo ""

# 测试 4: 情报 API（模拟调用）
echo "✅ 测试 4: 情报搜索 API（真实调用 - 需要 Serper API Key）"
echo "注意: 此测试会真实调用 Serper API，产生费用"
echo "发送测试请求到 /api/intelligence..."

# 取消注释以下行进行真实 API 测试
# curl -X POST http://localhost:3000/api/intelligence \
#   -H "Content-Type: application/json" \
#   -d '{"company": "特斯拉", "scenario": "市场进入策略"}' \
#   | jq .

echo "⏭️  已跳过真实 API 调用（取消注释以启用）"
echo ""

echo "========================================="
echo "✨ 测试完成！"
echo "========================================="
echo ""
echo "📊 应用状态:"
pm2 list
echo ""
echo "🌐 访问地址:"
echo "- 本地: http://localhost:3000"
echo "- Sandbox: https://3000-ie1vbfia5qypcnr4rcgr9-2b54fc91.sandbox.novita.ai"
