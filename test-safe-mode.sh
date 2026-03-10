#!/bin/bash

echo "🔧 Strat-OS 安全模式验证"
echo ""

echo "1. 服务状态"
pm2 list | grep strat-os

echo ""
echo "2. 健康检查"
curl -s http://localhost:3000/api/health | jq .

echo ""
echo "3. 检查首页是否使用安全版本"
if curl -s http://localhost:3000/ | grep -q "app-safe.js"; then
    echo "✓ 使用安全版本 app-safe.js"
else
    echo "✗ 未使用安全版本"
fi

echo ""
echo "4. 检查安全版本文件是否存在"
if [ -f "public/static/app-safe.js" ]; then
    echo "✓ app-safe.js 文件存在"
    ls -lh public/static/app-safe.js
else
    echo "✗ app-safe.js 文件不存在"
fi

echo ""
echo "5. 检查安全版本是否可访问"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/static/app-safe.js)
if [ "$STATUS" = "200" ]; then
    echo "✓ app-safe.js 可访问 (HTTP $STATUS)"
else
    echo "✗ app-safe.js 访问失败 (HTTP $STATUS)"
fi

echo ""
echo "6. 检查控制台日志标记"
if curl -s http://localhost:3000/static/app-safe.js | grep -q "🚀 App script loaded"; then
    echo "✓ 安全版本包含调试日志"
else
    echo "✗ 安全版本缺少调试日志"
fi

echo ""
echo "📱 访问URL测试页面："
echo "   本地: http://localhost:3000"
echo "   Sandbox: https://3000-ie1vbfia5qypcnr4rcgr9-2b54fc91.sandbox.novita.ai"
echo ""
echo "⚠️  打开浏览器控制台 (F12) 查看详细日志"
echo "   应该看到："
echo "   - 🚀 App script loaded"
echo "   - 📱 Rendering homepage..."
echo "   - ✓ #app element found"
echo "   - ✓ HTML rendered"
echo "   - ✓ Launch button found, binding event"
echo ""
