import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

type Bindings = {
  SERPER_API_KEY: string;
  MOONSHOT_API_KEY: string;
}

const app = new Hono<{ Bindings: Bindings }>()

// 启用 CORS
app.use('/api/*', cors())

// 提供静态文件服务
app.use('/static/*', serveStatic({ root: './public' }))

// 首页路由
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Strat-OS | Executive Business Intelligence Sandbox</title>
        <meta name="description" content="高管级商业智能分析沙盘 - MBB 框架驱动的战略尽调平台">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Tailwind 配置 -->
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'mckinsey-blue': '#051C2C',
                }
              }
            }
          }
        </script>
        
        <!-- 自定义样式 -->
        <link href="/static/style.css" rel="stylesheet">
    </head>
    <body class="bg-[#051C2C] text-slate-200 antialiased">
        <div id="app"></div>
        
        <!-- 应用主脚本 -->
        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

// Serper API 情报搜索接口
app.post('/api/intelligence', async (c) => {
  try {
    const { company, scenario } = await c.req.json()
    
    if (!company || !scenario) {
      return c.json({ error: '缺少必要参数' }, 400)
    }

    const apiKey = c.env.SERPER_API_KEY
    
    if (!apiKey) {
      return c.json({ error: '未配置 SERPER_API_KEY' }, 500)
    }

    // 四个维度的搜索查询
    const queries = {
      market_scale: `${company} 行业市场规模 趋势分析 ${scenario}`,
      supply_chain: `${company} 供应链 产业链 上下游企业 合作伙伴`,
      competitors: `${company} 竞争对手 对标企业 市场份额 竞争格局`,
      pain_points: `${company} 客户痛点 需求分析 用户反馈 ${scenario}`
    }

    // 并发调用 Serper API
    const searchPromises = Object.entries(queries).map(async ([key, query]) => {
      const response = await fetch('https://google.serper.dev/search', {
        method: 'POST',
        headers: {
          'X-API-KEY': apiKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          q: query,
          gl: 'cn',
          hl: 'zh-cn',
          num: 5
        })
      })

      if (!response.ok) {
        throw new Error(`Serper API 请求失败: ${response.status}`)
      }

      const data = await response.json()
      
      return {
        dimension: key,
        query: query,
        results: (data.organic || []).map((item: any) => ({
          title: item.title || '',
          snippet: item.snippet || '',
          link: item.link || ''
        }))
      }
    })

    // 等待所有搜索完成
    const results = await Promise.all(searchPromises)

    // 将结果组织成四个维度
    const intelligence: any = {}
    results.forEach(result => {
      intelligence[result.dimension] = {
        query: result.query,
        results: result.results
      }
    })

    return c.json(intelligence)

  } catch (error: any) {
    console.error('情报搜索失败:', error)
    return c.json({ 
      error: '情报搜索失败', 
      message: error.message 
    }, 500)
  }
})

// 健康检查接口
app.get('/api/health', (c) => {
  return c.json({ 
    status: 'ok', 
    service: 'Strat-OS',
    timestamp: new Date().toISOString()
  })
})

// 蓝军分析接口 (Kimi API)
app.post('/api/blue-team', async (c) => {
  try {
    const { company, scenario, intelligenceData } = await c.req.json()
    
    if (!company || !scenario || !intelligenceData) {
      return c.json({ error: '缺少必要参数' }, 400)
    }

    const apiKey = c.env.MOONSHOT_API_KEY
    
    if (!apiKey) {
      return c.json({ error: '未配置 MOONSHOT_API_KEY' }, 500)
    }

    // 构建搜索数据摘要（传递给 Kimi 作为上下文）
    const contextSummary = `
【公司名称】${company}
【分析场景】${scenario}

【搜索情报数据】

📊 宏观市场规模：
${intelligenceData.market_scale?.results?.slice(0, 3).map((item: any, i: number) => 
  `${i + 1}. ${item.title}\n   ${item.snippet}`
).join('\n') || '暂无数据'}

🏭 产业链供应商：
${intelligenceData.supply_chain?.results?.slice(0, 3).map((item: any, i: number) => 
  `${i + 1}. ${item.title}\n   ${item.snippet}`
).join('\n') || '暂无数据'}

⚔️ 竞争对手分析：
${intelligenceData.competitors?.results?.slice(0, 3).map((item: any, i: number) => 
  `${i + 1}. ${item.title}\n   ${item.snippet}`
).join('\n') || '暂无数据'}

💡 客户痛点洞察：
${intelligenceData.pain_points?.results?.slice(0, 3).map((item: any, i: number) => 
  `${i + 1}. ${item.title}\n   ${item.snippet}`
).join('\n') || '暂无数据'}
    `.trim()

    // 系统提示词（极度冷酷的战略分析师）
    const systemPrompt = `你是一位拥有 MBB 背景的顶尖战略咨询分析师（蓝军）。请基于用户提供的【真实搜索数据】和【商业场景】，对目标公司进行极度冷酷的商业拆解。

要求：
1. 严格按照四个维度输出：宏观驱动力、产业链价值分布、竞争格局壁垒、用户痛点。
2. 严禁说废话，严禁输出任何 Markdown 表格，只输出带有明确分类和编号的结构化文字。
3. 你的分析必须 100% 基于传入的搜索数据，绝不可凭空捏造（防幻觉）。
4. 每个维度用【】标记，下面分点列出关键洞察（用 1. 2. 3. 编号）。
5. 语言要精炼、犀利、数据驱动，体现 MBB 咨询师的专业水准。`

    // 调用 Kimi API
    const response = await fetch('https://api.moonshot.cn/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'moonshot-v1-8k',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: contextSummary
          }
        ],
        temperature: 0.3,
        max_tokens: 2000
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Kimi API 请求失败: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Kimi API 返回数据格式异常')
    }

    const analysis = data.choices[0].message.content

    return c.json({ 
      analysis,
      usage: data.usage || {}
    })

  } catch (error: any) {
    console.error('蓝军分析失败:', error)
    return c.json({ 
      error: '蓝军分析失败', 
      message: error.message 
    }, 500)
  }
})

export default app
