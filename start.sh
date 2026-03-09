#!/bin/bash

# Strat-OS 快速启动脚本

echo "========================================="
echo "🚀 Strat-OS 快速启动"
echo "========================================="
echo ""

# 检查依赖
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: npm 未安装"
    exit 1
fi

# 检查环境变量
if [ ! -f .dev.vars ]; then
    echo "⚠️  警告: .dev.vars 文件不存在"
    echo "正在创建示例配置..."
    echo "SERPER_API_KEY=your_api_key_here" > .dev.vars
    echo "✅ 已创建 .dev.vars，请编辑并填入真实的 Serper API Key"
    echo ""
fi

# 安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
    echo ""
fi

# 构建项目
echo "🔨 构建项目..."
npm run build
echo ""

# 清理端口
echo "🧹 清理 3000 端口..."
fuser -k 3000/tcp 2>/dev/null || true
sleep 1
echo ""

# 启动服务
echo "🚀 启动服务..."
pm2 start ecosystem.config.cjs
echo ""

# 等待服务启动
echo "⏳ 等待服务就绪..."
sleep 3
echo ""

# 测试服务
echo "🧪 测试服务..."
curl -s http://localhost:3000/api/health | jq . 2>/dev/null || echo "服务未就绪，请稍后访问"
echo ""

# 显示访问信息
echo "========================================="
echo "✨ 启动成功！"
echo "========================================="
echo ""
echo "📊 服务状态:"
pm2 list
echo ""
echo "🌐 访问地址:"
echo "  • 本地: http://localhost:3000"
echo "  • Sandbox: https://3000-ie1vbfia5qypcnr4rcgr9-2b54fc91.sandbox.novita.ai"
echo ""
echo "📝 常用命令:"
echo "  • 查看日志: pm2 logs strat-os --nostream"
echo "  • 重启服务: pm2 restart strat-os"
echo "  • 停止服务: pm2 stop strat-os"
echo "  • 运行测试: ./test.sh"
echo ""
echo "========================================="
