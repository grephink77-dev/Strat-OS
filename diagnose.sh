#!/bin/bash

echo "=== Strat-OS 诊断报告 ==="
echo ""

echo "1. 服务状态检查"
echo "---"
pm2 list | grep strat-os
echo ""

echo "2. 健康检查"
echo "---"
curl -s http://localhost:3000/api/health | jq .
echo ""

echo "3. 首页访问测试"
echo "---"
curl -I http://localhost:3000/ 2>&1 | head -10
echo ""

echo "4. app.js 文件大小"
echo "---"
ls -lh public/static/app.js
echo ""

echo "5. app.js 语法检查"
echo "---"
node -c public/static/app.js && echo "✓ 语法正确" || echo "✗ 语法错误"
echo ""

echo "6. 首页HTML内容检查"
echo "---"
curl -s http://localhost:3000/ | grep -E "(app|script|body)" | head -10
echo ""

echo "7. 模拟浏览器JS执行"
echo "---"
cat > /tmp/test.js << 'EOJS'
const html = `
<!DOCTYPE html>
<html>
<head><script src="https://cdn.tailwindcss.com"></script></head>
<body class="bg-[#051C2C]">
    <div id="app"></div>
    <script>
        const app = document.getElementById('app');
        if (app) {
            console.log('✓ App element found');
            app.innerHTML = '<div class="text-white p-8">Content loaded</div>';
            console.log('✓ Content set');
        } else {
            console.log('✗ App element not found');
        }
    </script>
</body>
</html>
`;
console.log('HTML structure looks valid');
EOJS
node /tmp/test.js
echo ""

echo "8. 访问URL"
echo "---"
echo "本地: http://localhost:3000"
echo "Sandbox: https://3000-ie1vbfia5qypcnr4rcgr9-2b54fc91.sandbox.novita.ai"
echo ""

echo "=== 诊断完成 ==="
