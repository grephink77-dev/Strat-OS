import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

type Bindings = {
  SERPER_API_KEY: string;
  MOONSHOT_API_KEY: string;
  SILICONFLOW_API_KEY: string;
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
        
        <!-- React & ReactDOM CDN -->
        <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
        <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
        
        <!-- Recharts CDN -->
        <script src="https://unpkg.com/recharts@2.10.3/dist/Recharts.js"></script>
        
        <!-- 自定义样式 -->
        <link href="/static/style.css" rel="stylesheet">
    </head>
    <body class="bg-[#051C2C] text-slate-200 antialiased">
        <div id="app"></div>
        
        <!-- 应用主脚本 (v2.6 企业级版本) -->
        <script src="/static/app-v2.6.js"></script>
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

    // 系统提示词（金字塔原理 + 结论先行）
    const systemPrompt = `你是一位顶尖商业顾问（蓝军），采用麦肯锡金字塔原理进行分析。

【输出结构要求】
1. 第一行：一句话核心洞察（20字以内，结论先行）
2. 接下来：3个支撑论据（每个论据50-80字，基于真实搜索数据）
3. 禁止照抄新闻原文，必须提炼关键商业逻辑
4. 禁止输出 Markdown 表格或代码块
5. 语言精炼、数据驱动、逻辑严密

【输出格式示例】
宇树科技的核心壁垒在于成本控制能力而非技术创新。

1. 市场规模：人形机器人市场2024年达到XX亿，但宇树以低价策略（单价X万元）切入消费级市场，而非高端工业场景，这意味着其目标客群对价格敏感度高于技术性能。

2. 供应链布局：宇树80%核心部件依赖深圳供应链（伺服电机、减速器），成本优势来自本土供应链整合，而非自主研发突破。

3. 竞争格局：对比Boston Dynamics（单价XX万美元）和Tesla Optimus（预计X万美元），宇树的定价策略显示其在技术壁垒上处于劣势，只能通过极致性价比抢占市场。`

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

// 红军分析接口 (DeepSeek-V3 API + 强 JSON 输出)
app.post('/api/red-team', async (c) => {
  try {
    const { company, scenario, intelligenceData, blueTeamAnalysis } = await c.req.json()
    
    if (!company || !scenario || !intelligenceData || !blueTeamAnalysis) {
      return c.json({ error: '缺少必要参数' }, 400)
    }

    // 硬编码 SiliconFlow API Key（确保可用）
    const apiKey = 'sk-brhvspeyctwxnpyfnejaagxijotlmjxduenpnamyvqqxzete'

    // 构建上下文（搜索数据 + 蓝军结论）
    const contextSummary = `
【公司名称】${company}
【分析场景】${scenario}

【搜索情报数据摘要】
宏观市场规模：${intelligenceData.market_scale?.results?.[0]?.title || '暂无'}
产业链供应商：${intelligenceData.supply_chain?.results?.[0]?.title || '暂无'}
竞争对手分析：${intelligenceData.competitors?.results?.[0]?.title || '暂无'}
客户痛点洞察：${intelligenceData.pain_points?.results?.[0]?.title || '暂无'}

【蓝军（产业链专家）的立论】
${blueTeamAnalysis}
    `.trim()

    // 系统提示词（极值风控 + 对阵反驳格式）
    const systemPrompt = `你是一位极度谨慎的风控总监（红军），必须直接反驳蓝军观点。

【输出结构要求 - 对阵格式】
采用 "蓝军认为X，但实际业务中Y" 的对抗句式：

1. 第一句：直接指出蓝军结论的致命缺陷（20字以内）
2. 第二句：用 "蓝军认为..." 复述蓝军核心观点
3. 第三句：用 "但实际业务中..." 给出相反证据
4. 最后：提出3个极值风险点（每个30-50字）

【输出格式示例】
蓝军高估了成本控制的护城河价值。

蓝军认为宇树的核心优势在于供应链成本控制，但实际业务中，低价策略会导致三重死亡陷阱：

1. 价格战陷阱：一旦竞品（如小米、华为）入场，宇树的成本优势将被瞬间抹平，因其无技术专利护城河。

2. 现金流危机：消费级机器人需要重度售后支持，低毛利模型下，每台设备的LTV（生命周期价值）可能为负。

3. 品牌认知错位：低价定位会永久性锁死其在高端市场的天花板，无法切入工业级应用场景。

【关键任务】
1. 对蓝军结论提出极值风险警告（red_team_critique）
2. 整合双方观点，输出高管决策内参（executive_summary）
3. 生成 MBB 商业沙盘图表数据（charts_data）

【JSON 输出格式要求】
你必须且只能输出以下严格的 JSON 格式，绝不可包含任何 Markdown 标记、代码块或其他文本：

{
  "red_team_critique": "作为红军风控总监，对蓝军结论的一段冷酷反驳与极值风险提示（200-300字）。",
  "executive_summary": {
    "money_flow": "钱往哪流的结论（分析资金流向和价值链，100-150字）",
    "pain_points": "痛点在哪的结论（识别核心痛点和卡点，100-150字）",
    "leverage": "杠杆在哪的结论（找到战略杠杆点和突破口，100-150字）"
  },
  "charts_data": {
    "radar": [
      {"subject": "技术壁垒", "A": 90, "B": 60, "fullMark": 100},
      {"subject": "成本控制", "A": 70, "B": 85, "fullMark": 100},
      {"subject": "商业化能力", "A": 80, "B": 70, "fullMark": 100},
      {"subject": "品牌影响力", "A": 60, "B": 75, "fullMark": 100},
      {"subject": "渠道覆盖", "A": 75, "B": 65, "fullMark": 100}
    ],
    "funnel": [
      {"name": "接触客户", "value": 100},
      {"name": "意向测试", "value": 40},
      {"name": "算账卡点", "value": 15},
      {"name": "最终复购", "value": 5}
    ],
    "bar": [
      {"name": "上游硬件", "value": 30},
      {"name": "核心算法", "value": 50},
      {"name": "下游集成", "value": 20}
    ]
  }
}

【重要】
- radar 中 A 代表目标公司，B 代表行业平均水平
- funnel 代表客户转化漏斗，value 必须递减
- bar 代表价值链分布或市场规模
- 所有数据必须基于搜索情报和蓝军分析进行合理推断`

    // 调用 DeepSeek API (SiliconFlow) - 使用硬编码 API Key
    const response = await fetch('https://api.siliconflow.cn/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'deepseek-ai/DeepSeek-V3',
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
        max_tokens: 3000
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`DeepSeek API 请求失败: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('DeepSeek API 返回数据格式异常')
    }

    // 鲁棒性 JSON 清洗函数
    const cleanJsonString = (rawContent: string): string => {
      let cleaned = rawContent.trim()
      
      // 1. 移除 Markdown 代码块标记（```json 和 ```）
      cleaned = cleaned.replace(/^```json\s*/i, '')
      cleaned = cleaned.replace(/^```\s*/i, '')
      cleaned = cleaned.replace(/\s*```$/i, '')
      
      // 2. 提取第一个 { 和最后一个 } 之间的内容
      const firstBrace = cleaned.indexOf('{')
      const lastBrace = cleaned.lastIndexOf('}')
      
      if (firstBrace === -1 || lastBrace === -1 || firstBrace >= lastBrace) {
        throw new Error('无法在返回内容中找到有效的 JSON 结构')
      }
      
      cleaned = cleaned.substring(firstBrace, lastBrace + 1)
      
      return cleaned
    }

    // 解析 JSON 输出（带清洗）
    let analysisResult
    try {
      const rawContent = data.choices[0].message.content
      const cleanedJson = cleanJsonString(rawContent)
      analysisResult = JSON.parse(cleanedJson)
      
      // 验证必需字段
      if (!analysisResult.red_team_critique || 
          !analysisResult.executive_summary || 
          !analysisResult.charts_data) {
        throw new Error('JSON 结构不完整，缺少必需字段')
      }
      
    } catch (parseError: any) {
      console.error('JSON 解析失败:', parseError)
      console.error('原始内容:', data.choices[0].message.content)
      throw new Error(`DeepSeek 返回的内容解析失败: ${parseError.message}`)
    }

    return c.json(analysisResult)

  } catch (error: any) {
    console.error('红军分析失败:', error)
    return c.json({ 
      error: '红军分析失败', 
      message: error.message 
    }, 500)
  }
})

// 裁判接口（整合两轮辩论，生成最终结论和图表数据）
app.post('/api/judge', async (c) => {
  try {
    const { company, scenario, intelligenceData, debateTranscript } = await c.req.json()
    
    if (!company || !scenario || !intelligenceData || !debateTranscript) {
      return c.json({ error: '缺少必要参数' }, 400)
    }

    // 硬编码 SiliconFlow API Key
    const apiKey = 'sk-brhvspeyctwxnpyfnejaagxijotlmjxduenpnamyvqqxzete'

    // 构建裁判系统提示词
    const systemPrompt = `你是一位资深的战略咨询裁判，负责整合红蓝军的辩论结果，输出最终的高管决策建议。

你必须基于以下内容：
1. 四维度情报数据（市场规模、供应链、竞品、痛点）
2. 两轮红蓝军完整辩论记录

输出严格的 JSON 格式，包含三大洞察和图表数据：

{
  "executive_summary": {
    "money_flow": "资金流向分析（150字以内）",
    "pain_points": "核心痛点识别（150字以内）",
    "leverage": "杠杆点建议（150字以内）"
  },
  "charts_data": {
    "radar": [
      {"subject": "技术壁垒", "A": 50, "B": 60, "fullMark": 100},
      {"subject": "成本控制", "A": 40, "B": 65, "fullMark": 100},
      {"subject": "商业化能力", "A": 30, "B": 70, "fullMark": 100},
      {"subject": "品牌影响力", "A": 20, "B": 55, "fullMark": 100},
      {"subject": "渠道覆盖", "A": 10, "B": 60, "fullMark": 100}
    ],
    "funnel": [
      {"name": "接触客户", "value": 100},
      {"name": "意向测试", "value": 30},
      {"name": "算账卡点", "value": 10},
      {"name": "最终复购", "value": 3}
    ],
    "bar": [
      {"name": "上游硬件", "value": 35},
      {"name": "核心算法", "value": 45},
      {"name": "下游集成", "value": 20}
    ]
  }
}

【重要】
- radar 中 A 代表目标公司，B 代表行业平均水平，数值必须是 0-100 的整数
- funnel 代表客户转化漏斗，value 必须递减，数值为整数
- bar 代表价值链分布，value 为百分比整数，总和应接近 100
- 所有数据必须基于情报和辩论内容进行合理推断
- 禁止使用 Markdown 格式，只返回纯 JSON`

    const contextSummary = `
【公司名称】${company}
【分析场景】${scenario}

【四维度情报摘要】
市场规模：${JSON.stringify(intelligenceData.market_scale?.results?.slice(0, 2) || [])}
供应链：${JSON.stringify(intelligenceData.supply_chain?.results?.slice(0, 2) || [])}
竞争对手：${JSON.stringify(intelligenceData.competitors?.results?.slice(0, 2) || [])}
客户痛点：${JSON.stringify(intelligenceData.pain_points?.results?.slice(0, 2) || [])}

【完整辩论记录】
${debateTranscript}

请综合以上信息，输出符合 JSON Schema 的裁判结论。
`

    // 调用 DeepSeek API
    const response = await fetch('https://api.siliconflow.cn/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'deepseek-ai/DeepSeek-V3',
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
        max_tokens: 3000
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`DeepSeek API 请求失败: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('DeepSeek API 返回数据格式异常')
    }

    // 鲁棒性 JSON 清洗
    const cleanJsonString = (rawContent: string): string => {
      let cleaned = rawContent.trim()
      cleaned = cleaned.replace(/^```json\s*/i, '')
      cleaned = cleaned.replace(/^```\s*/i, '')
      cleaned = cleaned.replace(/\s*```$/i, '')
      
      const firstBrace = cleaned.indexOf('{')
      const lastBrace = cleaned.lastIndexOf('}')
      
      if (firstBrace === -1 || lastBrace === -1 || firstBrace >= lastBrace) {
        throw new Error('无法在返回内容中找到有效的 JSON 结构')
      }
      
      return cleaned.substring(firstBrace, lastBrace + 1)
    }

    let judgeResult
    try {
      const rawContent = data.choices[0].message.content
      const cleanedJson = cleanJsonString(rawContent)
      judgeResult = JSON.parse(cleanedJson)
      
      // 验证必需字段
      if (!judgeResult.executive_summary || !judgeResult.charts_data) {
        throw new Error('JSON 结构不完整，缺少必需字段')
      }
      
    } catch (parseError: any) {
      console.error('JSON 解析失败:', parseError)
      console.error('原始内容:', data.choices[0].message.content)
      throw new Error(`DeepSeek 返回的内容解析失败: ${parseError.message}`)
    }

    return c.json(judgeResult)

  } catch (error: any) {
    console.error('裁判分析失败:', error)
    return c.json({ 
      error: '裁判分析失败', 
      message: error.message 
    }, 500)
  }
})

export default app
