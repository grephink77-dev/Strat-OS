# 🚀 GitHub 部署指南

## 方法一：通过 GenSpark 界面授权（推荐）

### 步骤 1：授权 GitHub
1. 在 GenSpark 界面中，点击 **#github** 标签页
2. 完成 GitHub 授权（App + OAuth）
3. 授权完成后，返回此对话窗口

### 步骤 2：让 AI 完成推送
授权完成后，直接告诉我：
```
"GitHub 授权完成，请继续推送代码"
```

我将自动执行：
1. 创建公开仓库 `Strat-OS`
2. 推送所有代码和提交历史
3. 验证部署成功

---

## 方法二：手动推送（备选方案）

### 前提条件
- 已安装 Git
- 已配置 GitHub 个人访问令牌（Personal Access Token）

### 步骤 1：创建 GitHub 仓库

1. 访问 https://github.com/new
2. 仓库名称：`Strat-OS`
3. 描述（可选）：`Executive Business Intelligence Sandbox - MBB Framework`
4. **可见性**：选择 **Public（公开）**
5. **不要**勾选 "Initialize with README"（我们已有代码）
6. 点击 **Create repository**

### 步骤 2：获取 Personal Access Token

1. 访问 https://github.com/settings/tokens
2. 点击 **Generate new token** > **Generate new token (classic)**
3. **Note**：`Strat-OS Deployment`
4. **Expiration**：90 days（或自定义）
5. **权限勾选**：
   - ✅ `repo`（完整仓库访问权限）
6. 点击 **Generate token**
7. **复制生成的 token**（形如 `ghp_xxxxxxxxxxxxxxxxxxxx`）

### 步骤 3：配置 Git 远程仓库

在您的本地终端执行（将 `YOUR_USERNAME` 和 `YOUR_TOKEN` 替换为实际值）：

```bash
cd /home/user/webapp

# 添加远程仓库（使用 Token 认证）
git remote add origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/Strat-OS.git

# 验证远程仓库配置
git remote -v
```

### 步骤 4：推送代码到 GitHub

```bash
# 推送主分支到 GitHub
git push -u origin main

# 验证推送成功
git log --oneline -5
```

### 步骤 5：验证部署

访问您的 GitHub 仓库：
```
https://github.com/YOUR_USERNAME/Strat-OS
```

确认：
- ✅ 仓库为 Public（公开）
- ✅ 所有代码文件已上传
- ✅ `.env` 文件未被推送（被 .gitignore 忽略）
- ✅ 提交历史完整

---

## 🔐 安全检查清单

推送前请确认：

- ✅ `.env` 文件已在 `.gitignore` 中
- ✅ 所有 API Key 已脱敏为环境变量
- ✅ `SECURITY_AUDIT_REPORT.md` 显示安全评分 100/100
- ✅ 无硬编码密钥残留

---

## 📋 仓库信息

| 项目 | 内容 |
|------|------|
| **仓库名称** | `Strat-OS` |
| **可见性** | Public（公开） |
| **主分支** | `main` |
| **技术栈** | Hono + TypeScript + Cloudflare Pages |
| **代码行数** | ~1000+ lines |
| **安全评分** | 100/100 |

---

## 🎯 推送后的 README 建议

建议在 GitHub 仓库中添加以下内容到 `README.md`：

```markdown
# Strat-OS

Executive Business Intelligence Sandbox - MBB Framework Driven Strategic Due Diligence Platform

## 🚀 特性

- 🔍 Stage 1: 情报侦察（Serper API）
- 🤖 Stage 2: MoE 红蓝竞技场（Moonshot + SiliconFlow）
- 📊 Stage 3: 高管决策内参（DeepSeek V3）
- 👔 Stage 4: 终极战略判断（TTS + Seedream 商业插画）

## 🛠️ 技术栈

- **框架**: Hono (Cloudflare Workers)
- **语言**: TypeScript
- **部署**: Cloudflare Pages
- **AI 模型**: DeepSeek V3, Moonshot, Seedream 3.0

## 📦 本地开发

1. 安装依赖：
   \`\`\`bash
   npm install
   \`\`\`

2. 配置环境变量：
   \`\`\`bash
   cp .env.example .dev.vars
   # 填入您的 API Key
   \`\`\`

3. 启动开发服务器：
   \`\`\`bash
   npm run dev:sandbox
   \`\`\`

## 🔐 环境变量

详见 `.env.example` 文件。

## 📄 许可证

MIT License
```

---

## 🆘 遇到问题？

### 问题 1：推送失败 (403 Forbidden)
**原因**：Personal Access Token 权限不足  
**解决**：重新生成 Token，确保勾选 `repo` 权限

### 问题 2：推送失败 (authentication failed)
**原因**：Token 格式错误或已过期  
**解决**：检查 Token 是否正确复制，是否包含 `ghp_` 前缀

### 问题 3：.env 文件被推送
**原因**：`.gitignore` 配置错误  
**解决**：执行以下命令移除已提交的 `.env` 文件：
```bash
git rm --cached .env
git commit -m "Remove .env from repository"
git push
```

---

**部署准备完成时间**：2026-03-30  
**安全检查**：✅ 通过  
**推送状态**：⏳ 等待授权或手动执行  
