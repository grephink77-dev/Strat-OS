import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

type Bindings = {
  SERPER_API_KEY: string;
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

export default app
