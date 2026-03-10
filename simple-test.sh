#!/bin/bash

echo "=== 简单功能测试 ==="
echo ""

echo "测试 1: 首页加载"
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/)
if [ "$RESPONSE" = "200" ]; then
    echo "✓ 首页返回 200 OK"
else
    echo "✗ 首页返回 $RESPONSE"
fi

echo ""
echo "测试 2: 首页包含关键元素"
PAGE=$(curl -s http://localhost:3000/)

if echo "$PAGE" | grep -q '<div id="app">'; then
    echo "✓ 找到 #app 元素"
else
    echo "✗ 未找到 #app 元素"
fi

if echo "$PAGE" | grep -q '/static/app.js'; then
    echo "✓ 找到 app.js 脚本引用"
else
    echo "✗ 未找到 app.js 脚本引用"
fi

if echo "$PAGE" | grep -q 'tailwindcss.com'; then
    echo "✓ 找到 Tailwind CSS CDN"
else
    echo "✗ 未找到 Tailwind CSS CDN"
fi

if echo "$PAGE" | grep -q 'react'; then
    echo "✓ 找到 React CDN"
else
    echo "✗ 未找到 React CDN"
fi

if echo "$PAGE" | grep -q 'recharts'; then
    echo "✓ 找到 Recharts CDN"
else
    echo "✗ 未找到 Recharts CDN"
fi

echo ""
echo "测试 3: app.js 加载"
JS_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/static/app.js)
if [ "$JS_RESPONSE" = "200" ]; then
    echo "✓ app.js 返回 200 OK"
else
    echo "✗ app.js 返回 $JS_RESPONSE"
fi

echo ""
echo "测试 4: app.js 包含核心函数"
JS=$(curl -s http://localhost:3000/static/app.js)

if echo "$JS" | grep -q 'function renderHomePage'; then
    echo "✓ 找到 renderHomePage 函数"
else
    echo "✗ 未找到 renderHomePage 函数"
fi

if echo "$JS" | grep -q 'function initApp'; then
    echo "✓ 找到 initApp 函数"
else
    echo "✗ 未找到 initApp 函数"
fi

if echo "$JS" | grep -q "DOMContentLoaded"; then
    echo "✓ 找到 DOMContentLoaded 事件监听"
else
    echo "✗ 未找到 DOMContentLoaded 事件监听"
fi

echo ""
echo "测试 5: API 端点"
for endpoint in "/api/health" "/api/intelligence" "/api/blue-team" "/api/red-team" "/api/judge"; do
    if echo "$JS" | grep -q "$endpoint"; then
        echo "✓ 代码中包含 $endpoint"
    else
        echo "⚠ 代码中未找到 $endpoint"
    fi
done

echo ""
echo "=== 测试完成 ==="
echo ""
echo "📱 请在浏览器中打开以下URL进行真实测试："
echo "   https://3000-ie1vbfia5qypcnr4rcgr9-2b54fc91.sandbox.novita.ai"
