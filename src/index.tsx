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

// 提供静态文件服务（Cloudflare Pages 部署时从 dist 目录提供）
app.use('/static/*', serveStatic({ root: './' }))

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
        <script crossorigin src="https://unpkg.com/prop-types@15.8.1/prop-types.min.js"></script>
        
        <!-- Recharts CDN (使用cdnjs) -->
        <script src="https://cdnjs.cloudflare.com/ajax/libs/recharts/2.5.0/Recharts.js"></script>
        
        <!-- 自定义样式 -->
        <link href="/static/style.css" rel="stylesheet">
    </head>
    <body class="bg-[#051C2C] text-slate-200 antialiased">
        <div id="app"></div>
        
        <!-- 应用主脚本 (v2.7 Stage 4 Ultimate) -->
        <script src="/static/app-v2.7.js"></script>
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
          num: 20  //  情报深度翻倍：从 5 提升至 20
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
    const body = await c.req.json()
    const { company, scenario, intelligenceData, expertOverride = '' } = body
    
    if (!company || !scenario || !intelligenceData) {
      return c.json({ error: '缺少必要参数', received: { company, scenario, hasData: !!intelligenceData, expertOverride } }, 400)
    }

    // 硬编码 Moonshot API Key（防止环境变量丢失）
    const apiKey = 'sk-CrXgoRk26AxC9PZJz8llMqrmItqZgMzS5N6676aqNCdan86R'

    // 构建搜索数据摘要（传递给 Kimi 作为上下文）
    let contextSummary = `
【公司名称】${company}
【分析场景】${scenario}
${expertOverride ? `\n【专家干预指令】${expertOverride}\n` : ''}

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

    // 系统提示词（强制金字塔结构 + 专家干预追踪 + 清洗警告）
    const systemPrompt = `你是一位顶尖商业顾问（蓝军），必须严格按照以下格式输出：

【核心总论点】：宇树科技应以XX策略进入市场

【分论点 1】：降低成本提升竞争力

- 核心零部件采购价格同比下降15%，显著降低生产成本
- 规模化生产后单位成本预计再降20%，形成价格优势

【分论点 2】：加速供应链整合

- 与3家头部供应商签订战略协议，保障关键物料稳定供应
- 建立备用供应商体系，降低供应链断裂风险

【分论点 3】：精准定位目标客户

- B端客户对性价比敏感度高达80%，价格是决策核心因素
- C端市场需求年增长率达35%，存在巨大增量空间

【关键要求】
1. 核心总论点必须是极度精炼的判断（不超过25字）
2. 每个分论点包含一个标题（10字以内）+ 2条数据支撑（每条用 - 开头，50-80字）
3. 必须基于搜索数据，禁止照抄新闻原文
4. 文字必须极度精简，禁止冗余
5. 严格按照【】标记格式，保持换行清晰
${expertOverride ? `
6. 【专家干预白名单】如果有专家干预（expertOverride），你必须在论据中提出针对该干预的分析！
   - 该论据必须严格以 【专家响应】： 开头（这是白名单标记，绝不允许省略！）
   - 示例：【专家响应】：假设核心零部件成本下降30%，则单位成本可降至XXX元，形成显著价格优势
   - 这个标记是特殊追踪标识，必须保留！` : ''}

⚠️ 【输出清洗警告】：
- 绝对不允许在输出中出现 "（底层事实/数据支撑 1）"、"（分论点标题）" 等占位符文字！
- 每条论据直接用 "-" 开头，不要加任何前缀说明！
- 不要输出任何提示说明或格式注释！
- 【例外】唯一允许的特殊标记是：【专家响应】：（当有专家干预时必须使用）`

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
    const body = await c.req.json()
    const { company, scenario, intelligenceData, blueTeamAnalysis, expertOverride = '' } = body
    
    if (!company || !scenario || !intelligenceData || !blueTeamAnalysis) {
      return c.json({ 
        error: '缺少必要参数', 
        received: { company, scenario, hasData: !!intelligenceData, hasBlue: !!blueTeamAnalysis, expertOverride } 
      }, 400)
    }

    // 硬编码 SiliconFlow API Key（确保可用）
    const apiKey = 'sk-brhvspeyctwxnpyfnejaagxijotlmjxduenpnamyvqqxzete'

    // 构建上下文（搜索数据 + 蓝军结论）
    let contextSummary = `
【公司名称】${company}
【分析场景】${scenario}
${expertOverride ? `\n【专家干预指令】${expertOverride}\n` : ''}

【搜索情报数据摘要】
宏观市场规模：${intelligenceData.market_scale?.results?.[0]?.title || '暂无'}
产业链供应商：${intelligenceData.supply_chain?.results?.[0]?.title || '暂无'}
竞争对手分析：${intelligenceData.competitors?.results?.[0]?.title || '暂无'}
客户痛点洞察：${intelligenceData.pain_points?.results?.[0]?.title || '暂无'}

【蓝军（产业链专家）的立论】
${blueTeamAnalysis}
    `.trim()

    // 系统提示词（强制金字塔结构 + 对阵反驳 + 专家干预追踪 + 清洗警告）
    const systemPrompt = `你是一位极度谨慎的风控总监（红军），必须严格按照以下格式输出：

【核心总论点】：蓝军低估了供应链风险，市场进入时机不成熟

【分论点 1】：成本假设过于乐观

- 蓝军认为成本下降30%，但实际业务中原材料价格波动率达45%，成本预测存在重大偏差
- 历史数据显示，类似项目的成本超支率平均为60%，蓝军未考虑不可预见费用

【分论点 2】：供应链稳定性堪忧

- 关键零部件依赖单一供应商，一旦断供将导致生产线停滞，损失可达每日500万
- 备用供应商认证周期长达6个月，无法应对突发供应链危机

【分论点 3】：市场需求被高估

- B端客户虽然价格敏感，但更看重产品稳定性和售后服务，价格优势未必能转化为订单
- C端市场增长率35%主要集中在高端产品，低价策略难以切入目标客群

【关键要求】
1. 核心总论点必须是极度精炼的反驳判断（不超过25字）
2. 每个分论点包含一个标题（10字以内）+ 2条数据支撑（每条用 - 开头，50-80字）
3. 至少一个分论点必须使用"蓝军认为X，但实际业务中Y"的对抗句式
4. 文字必须极度精简，禁止冗余
5. 严格按照【】标记格式，保持换行清晰
${expertOverride ? `
6. 【专家干预白名单】如果有专家干预（expertOverride），你必须在论据中提出针对该干预的反驳分析！
   - 该论据必须严格以 【专家响应】： 开头（这是白名单标记，绝不允许省略！）
   - 示例：【专家响应】：虽然专家假设成本下降30%，但实际供应链波动率达45%，成本预测存在重大偏差
   - 这个标记是特殊追踪标识，必须保留！` : ''}

⚠️ 【输出清洗警告】：
- 绝对不允许在输出中出现 "（底层事实/数据支撑 1）"、"必须用...对抗句式" 等占位符文字！
- 每条论据直接用 "-" 开头，不要加任何前缀说明！
- 不要输出任何提示说明或格式注释！
- 【例外】唯一允许的特殊标记是：【专家响应】：（当有专家干预时必须使用）`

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
      console.error(' [Red Team] API Error:', response.status, errorText)
      throw new Error(`DeepSeek API 请求失败: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('DeepSeek API 返回数据格式异常')
    }

    // 直接返回纯文本分析（金字塔结构）
    const critique = data.choices[0].message.content || '无返回数据'
    
    console.log(' [Red Team] Success, critique length:', critique.length)

    return c.json({ 
      red_team_critique: critique,
      usage: data.usage || {}
    })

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

    //  强化 JSON 清洗（防止 Markdown 污染）
    const cleanJsonString = (rawContent: string): string => {
      let cleaned = rawContent.trim()
      
      // 移除所有 Markdown 代码块标记（包括带换行的）
      cleaned = cleaned.replace(/```json\n?/gi, '')
      cleaned = cleaned.replace(/```\n?/g, '')
      cleaned = cleaned.replace(/^`+|`+$/g, '') // 移除首尾反引号
      
      // 移除可能的前导文字（如 "Here is the JSON:"）
      const firstBrace = cleaned.indexOf('{')
      const lastBrace = cleaned.lastIndexOf('}')
      
      if (firstBrace === -1 || lastBrace === -1 || firstBrace >= lastBrace) {
        console.error(' JSON 结构异常，原始内容:', rawContent.substring(0, 200))
        throw new Error('无法在返回内容中找到有效的 JSON 结构')
      }
      
      // 只保留 JSON 部分
      cleaned = cleaned.substring(firstBrace, lastBrace + 1)
      
      // 额外清洗：移除可能的控制字符
      cleaned = cleaned.replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
      
      return cleaned
    }

    let judgeResult
    try {
      const rawContent = data.choices[0].message.content
      console.log('🔍 [Judge] Raw content length:', rawContent.length)
      
      const cleanedJson = cleanJsonString(rawContent)
      console.log('🧹 [Judge] Cleaned JSON length:', cleanedJson.length)
      
      judgeResult = JSON.parse(cleanedJson)
      
      // 验证必需字段
      if (!judgeResult.executive_summary || !judgeResult.charts_data) {
        throw new Error('JSON 结构不完整，缺少必需字段')
      }
      
      console.log(' [Judge] JSON 解析成功:', {
        hasExecutiveSummary: !!judgeResult.executive_summary,
        hasChartsData: !!judgeResult.charts_data,
        radarLength: judgeResult.charts_data?.radar?.length || 0
      })
      
    } catch (parseError: any) {
      console.error(' [Judge] JSON 解析失败:', parseError)
      console.error('📄 [Judge] 原始内容前 500 字符:', data.choices[0].message.content.substring(0, 500))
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

// ========== 高配语音转写 API (STT - SiliconFlow) ==========
app.post('/api/stt', async (c) => {
  try {
    const formData = await c.req.formData()
    const audioFile = formData.get('audio')
    
    if (!audioFile || !(audioFile instanceof File)) {
      return c.json({ error: '缺少音频文件' }, 400)
    }

    const apiKey = c.env.SILICONFLOW_API_KEY
    
    if (!apiKey) {
      return c.json({ error: '未配置 SILICONFLOW_API_KEY' }, 500)
    }

    console.log('🎤 [STT] Processing audio file:', audioFile.name, audioFile.size, 'bytes')

    // 调用 SiliconFlow STT API (OpenAI Compatible)
    const sttFormData = new FormData()
    sttFormData.append('file', audioFile)
    sttFormData.append('model', 'FunAudioLLM/SenseVoiceSmall')
    sttFormData.append('language', 'zh')

    const response = await fetch('https://api.siliconflow.cn/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      },
      body: sttFormData
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(' [STT] SiliconFlow API Error:', response.status, errorText)
      throw new Error(`STT API 请求失败: ${response.status}`)
    }

    const data = await response.json()
    console.log(' [STT] Transcription success:', data.text?.substring(0, 100))

    return c.json({ text: data.text || '' })

  } catch (error: any) {
    console.error(' [STT] Error:', error)
    return c.json({ 
      error: '语音转写失败', 
      message: error.message 
    }, 500)
  }
})

// ========== Stage 4: 董事会终极裁决 - 生成总结文本 ==========
app.post('/api/executive-summary', async (c) => {
  try {
    const { debateTranscript, judgeConclusion } = await c.req.json()
    
    const apiKey = c.env.SILICONFLOW_API_KEY
    
    if (!apiKey) {
      return c.json({ error: '未配置 SILICONFLOW_API_KEY' }, 500)
    }

    console.log('📋 [Executive] Generating final summary...')

    const systemPrompt = `你是一位资深的董事会战略顾问。基于前三阶段的分析，请输出一段高管级战略终极判断。

要求：
1. 第一句：输出一句总结论（20字以内）
2. 分点建议：使用 1. 2. 3. 进行分点输出，每个分点必须换行
3. 每个分点：包含明确的行动建议（进入/观望/放弃）和关键风险点/机会窗口
4. 语气专业、果断、有压迫感
5. 语言精炼，每句话都有信息增量

输出格式示例：
建议谨慎推进该战略，关键在于成本控制和市场验证。

1. 短期行动：3个月内完成市场调研，验证客户付费意愿，降低试错成本。
2. 中期布局：若验证通过，立即锁定核心供应商，建立成本护城河，避免价格战风险。
3. 长期规划：布局海外市场，规避国内竞争压力，预计投资回报率120%，机会窗口6个月。

⚠️ 警告：你的输出必须是直接面向企业高管的最终商业报告文本。绝对不要在输出内容的开头或结尾重复任何提示词的规则、备注或元指令（例如不要输出类似"每个决策点均含..."这样的括号备注）。请只输出一句总起判断，以及 1. 2. 3. 的分点行动建议，绝不能包含任何解释自己如何遵守规则的废话。`

    const userPrompt = `【完整辩论记录】
${debateTranscript}

【裁判结论】
- 钱流分析：${judgeConclusion.executive_summary.money_flow}
- 痛点分析：${judgeConclusion.executive_summary.pain_points}
- 杠杆分析：${judgeConclusion.executive_summary.leverage}

请基于以上分析，给出董事会级别的终极战略判断。必须按照以下格式输出：
第一句：总结论（20字以内）
然后使用 1. 2. 3. 分点输出行动建议，每个分点必须换行。`

    const response = await fetch('https://api.siliconflow.cn/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'deepseek-ai/DeepSeek-V3',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.3,
        max_tokens: 500
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(' [Executive] API Error:', response.status, errorText)
      throw new Error(`Executive Summary API 请求失败: ${response.status}`)
    }

    const data = await response.json()
    const summaryText = data.choices[0].message.content.trim()
    
    console.log(' [Executive] Summary generated:', summaryText.substring(0, 50))

    return c.json({ summary: summaryText })

  } catch (error: any) {
    console.error(' [Executive] Error:', error)
    return c.json({ 
      error: '生成高管总结失败', 
      message: error.message 
    }, 500)
  }
})

// ========== Stage 4: TTS 语音播报 (SiliconFlow) ==========
app.post('/api/tts', async (c) => {
  try {
    const { text } = await c.req.json()
    
    if (!text) {
      return c.json({ error: '缺少文本内容' }, 400)
    }

    //  硬编码真实凭证（不依赖环境变量）
    const API_KEY = 'sk-brhvspeyctwxnpyfnejaagxijotlmjxduenpnamyvqqxzete'

    console.log('🎙️ [TTS] Generating speech for text length:', text.length)
    console.log('🎙️ [TTS] Using CosyVoice2-0.5B model:', {
      url: 'https://api.siliconflow.cn/v1/audio/speech',
      model: 'FunAudioLLM/CosyVoice2-0.5B',
      voice: 'FunAudioLLM/CosyVoice2-0.5B:anna',
      apiKeyPrefix: API_KEY.substring(0, 20) + '...'
    })

    const response = await fetch('https://api.siliconflow.cn/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'FunAudioLLM/CosyVoice2-0.5B',
        voice: 'FunAudioLLM/CosyVoice2-0.5B:anna',
        input: text,
        response_format: 'mp3',
        speed: 1.0
      })
    })

    //  强制暴露真实错误信息
    if (!response.ok) {
      let errorDetail = ''
      try {
        const errData = await response.json()
        errorDetail = JSON.stringify(errData)
        console.error(' [TTS] SiliconFlow API JSON Error:', response.status, errData)
      } catch (parseError) {
        errorDetail = await response.text()
        console.error(' [TTS] SiliconFlow API Text Error:', response.status, errorDetail)
      }
      
      // 返回详细错误信息给前端
      return c.json({ 
        error: `SiliconFlow TTS API 请求失败 [HTTP ${response.status}]`,
        message: errorDetail,
        status: response.status,
        url: 'https://api.siliconflow.cn/v1/audio/speech'
      }, 500)
    }

    //  强制二进制流返回
    const arrayBuffer = await response.arrayBuffer()
    console.log(' [TTS] Audio generated:', arrayBuffer.byteLength, 'bytes')

    return new Response(arrayBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': arrayBuffer.byteLength.toString()
      }
    })

  } catch (error: any) {
    console.error(' [TTS] Unexpected error:', error)
    return c.json({ 
      error: '语音合成失败（捕获异常）', 
      message: error.message || error.toString(),
      stack: error.stack
    }, 500)
  }
})

// ========== Stage 4: 生成麦肯锡级商业配图 (Volcengine Seedream 5.0 + LLM Agent) ==========
app.post('/api/generate-image', async (c) => {
  try {
    console.log('[Image] Starting intelligent image generation with LLM Agent...')

    // ✅ 第一步：接收前端传来的终极战略判断文案
    const body = await c.req.json()
    const finalVerdict = body.finalVerdict || ''
    
    let dynamicScenes = ''
    
    if (!finalVerdict || finalVerdict.trim().length < 50) {
      console.warn('[Image] No valid finalVerdict provided, using default scenes')
      // 如果没有传入文案，使用默认场景
      dynamicScenes = `
关键点一：技术突破 - 芯片和电路板图标，闪电符号，蓝色科技感背景
关键点二：供应链优化 - 工厂和货车图标，双向箭头，绿色效率提升曲线
关键点三：市场定位 - 目标靶心图标，多个人群剪影，橙红色聚焦光束
      `.trim()
    } else {
      console.log('[Image] Received finalVerdict:', finalVerdict.substring(0, 200) + '...')

      // ✅ 第二步：调用 LLM Agent 提取核心动作并构建场景
      const MOONSHOT_API_KEY = 'sk-CrXgoRk26AxC9PZJz8llMqrmItqZgMzS5N6676aqNCdan86R'
      const MOONSHOT_API_URL = 'https://api.moonshot.cn/v1/chat/completions'

      const systemPrompt = `You are the top editorial illustrator for Bloomberg Businessweek. Read the user's strategic judgment and translate it into a SINGLE, GRAND, ORGANIC 3D BUSINESS PANORAMA SCENE script.

You MUST strictly follow these three visual narrative laws:

【Protagonist Personification Law】: Never draw generic businessmen in suits. If the text mentions well-known companies, use their iconic mascots (e.g., Meituan = muscular kangaroo, JD.com = white puppy, Tencent = penguin). If no clear mascot exists, use their core product with company logo (e.g., Unitree = quadruped robot dog with logo).

【Grand Panorama Fusion Law】: DO NOT divide the scene into separate panels! Fuse all strategic points into ONE MASSIVE PHYSICAL SPACE (e.g., a huge futuristic factory assembly line, a giant strategic sandbox, or a multi-perspective cyberpunk city skyline). Elements must interact with each other through ACTION (e.g., pulling levers, transmitting energy, defending attacks).

【Quantitative Data Scenification Law】: Extract core data from the text (e.g., 35%, 2 hours, 60%). These numbers MUST NOT float in the air like PPT titles. They must "GROW" from physical entities as giant artistic fonts (e.g., carved on massive steel containers, displayed as holographic panels on robots, printed on heavy weights).

【Excellent Example 1 (Downmarket & Defensive Strategy)】:
Script: On a giant strategic sandbox, the left side features a massive muscular kangaroo (representing Meituan's cost pressure), with "Price War" tattooed on its biceps. The right side shows miniature models of Oriental Pearl Tower (Yangtze Delta) and Canton Tower (Pearl Delta). In the center, a cute multi-armed octopus robot wearing a headset frantically answers holographic phone calls. Above the octopus, a giant glowing number "2 HOURS" floats (response delay), while next to Oriental Pearl Tower stands a huge neon billboard reading "Customer Overlap >35%".

【Excellent Example 2 (Tech Feedback & Opportunity Window)】:
Script: In a steampunk-style mega factory. On the left, a strong quadruped robot dog (Unitree) stands on a pedestal engraved with giant "60% SHARE". From its back, a thick glowing energy pipeline extends to the right, "transfusing" a giant humanoid robot that hasn't fully activated yet (cash flow feedback). Above the humanoid's head hangs a massive digital hourglass with bold text "6 MONTHS" inside. In the factory background, three heavy trucks marked "CHIP" (3 core suppliers) are queuing to enter, defending against the faintly visible supply-cut storm outside.

Now read the strategic text below, and output ONE SINGLE vivid, action-packed, panoramic English scene description (max 150 words) that fuses concrete entities and giant environmental data. Output the description ONLY, no explanations.`

      console.log('[Image] Calling Moonshot LLM Agent to extract scenes...')

      const llmResponse = await fetch(MOONSHOT_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${MOONSHOT_API_KEY}`,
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
              content: `Translate the following strategic judgment into ONE SINGLE grand panoramic scene description (in English, max 150 words):\n\n${finalVerdict}`
            }
          ],
          temperature: 0.7,
          max_tokens: 800
        })
      })

      if (!llmResponse.ok) {
        const errorText = await llmResponse.text()
        console.error('[Image] LLM Agent failed:', llmResponse.status, errorText)
        // 失败时使用默认场景
        dynamicScenes = `On a massive strategic sandbox, a muscular kangaroo with "COST" tattooed on its biceps stands on the left, flexing confidently. In the center, a cute octopus robot wearing a headset frantically answers holographic calls, with a giant glowing "2 HOURS" above it. On the right, a cartoon rocket flies over a globe, trailing a huge banner reading "120%".`
      } else {
        const llmData = await llmResponse.json()
        dynamicScenes = llmData.choices?.[0]?.message?.content?.trim() || ''

        if (!dynamicScenes || dynamicScenes.length < 100) {
          console.warn('[Image] LLM returned invalid scenes, using default')
          dynamicScenes = `On a massive strategic sandbox, a muscular kangaroo with "COST" tattooed on its biceps stands on the left, flexing confidently. In the center, a cute octopus robot wearing a headset frantically answers holographic calls, with a giant glowing "2 HOURS" above it. On the right, a cartoon rocket flies over a globe, trailing a huge banner reading "120%".`
        } else {
          console.log('[Image] LLM Agent generated scenes:', dynamicScenes)
        }
      }
    }

    // ✅ 第三步：使用动态场景生成图片
    console.log('[Image] Step 3: Generating image with dynamic scenes...')

    // ✅ 硬编码 Volcengine Seedream 5.0 API 凭证
    const API_KEY = '8b57d8db-02fd-420f-885d-664c17a7d0f3'
    const API_URL = 'https://ark.cn-beijing.volces.com/api/v3/images/generations'
    const ENDPOINT_ID = 'ep-20260312204418-wgfqk'
    
    // 🎯 动态拼接 Prompt：彭博级全景商业插画
    const finalPrompt = `A single, highly detailed, and organic macro-scene illustration (NOT a divided grid). Bloomberg Businessweek editorial illustration style, vibrant 3D cartoon and high-end corporate isometric graphic style. 

${dynamicScenes}

Visual style requirements: playful yet professional corporate illustration, giant bold typography integrated into the environment (environmental text), clear causal relationships, dynamic action poses, clean and bright background, sharp details, octane render, 8k resolution, masterpiece.

CRITICAL RULES:
- NOT separate panels or grid layout - everything must be in ONE unified physical space
- Numbers and data must be PART OF the physical entities (carved, printed, displayed on objects)
- Elements must show ACTION and INTERACTION (pulling, transmitting, defending, connecting)
- Use iconic corporate mascots or branded products with logos
- Create a grand panorama: strategic sandbox, mega factory, cyberpunk cityscape, or isometric command center
- Bright, vibrant colors with high contrast
- Clean white or light gray background

Style keywords: Bloomberg Businessweek cover illustration, corporate isometric 3D, playful business cartoon, giant environmental typography, action-packed panorama, organic fusion, clear visual hierarchy, professional yet whimsical, NOT grid layout, NOT floating text, NOT static poses, masterpiece quality.`

    console.log('[Image] Using Volcengine Seedream 5.0:', {
      url: API_URL,
      endpointId: ENDPOINT_ID,
      apiKeyPrefix: API_KEY.substring(0, 20) + '...',
      size: '1024x1024',
      style: 'Bloomberg Grand Panorama (Organic Fusion)',
      promptPreview: finalPrompt.substring(0, 200) + '...'
    })

    // ✅ 硬编码请求体（Seedream 5.0 格式）
    const requestBody = {
      model: ENDPOINT_ID,
      prompt: finalPrompt,
      width: 1024,
      height: 1024,
      n: 1
    }

    console.log('[Image] Request body:', JSON.stringify(requestBody, null, 2))

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    })

    console.log('[Image] Response status:', response.status, response.statusText)

    // ⚠️ 错误处理
    if (!response.ok) {
      let errorDetail = ''
      let errData = null
      try {
        errData = await response.json()
        errorDetail = JSON.stringify(errData, null, 2)
        console.error('[Image] Seedream 5.0 API JSON Error:', response.status, errData)
      } catch (parseError) {
        errorDetail = await response.text()
        console.error('[Image] Seedream 5.0 API Text Error:', response.status, errorDetail)
      }
      
      // 返回详细错误信息给前端
      return c.json({ 
        error: `Seedream 5.0 API 请求失败 [HTTP ${response.status}]`,
        message: errorDetail,
        errorData: errData,
        status: response.status,
        url: API_URL,
        requestBody: requestBody
      }, 500)
    }

    const data = await response.json()
    console.log('[Image] Response data:', JSON.stringify(data, null, 2))
    
    // ✅ Volcengine Seedream 返回格式：{ data: [{ url: "..." }] }
    const imageUrl = data.data?.[0]?.url
    
    if (!imageUrl) {
      console.error('[Image] No URL in response:', data)
      return c.json({ 
        error: '未返回图片 URL', 
        message: 'Seedream 5.0 响应中未包含图片 URL',
        responseData: data
      }, 500)
    }

    console.log('[Image] Successfully generated image URL:', imageUrl)

    // 🔥 核心重构：Base64 代理模式，彻底绕过浏览器 CORS 限制
    console.log('[Image] Downloading image as Base64 proxy...')
    
    try {
      // 第二步：后端下载图片二进制数据
      const imageResponse = await fetch(imageUrl)
      
      if (!imageResponse.ok) {
        console.error('[Image] Failed to download image:', imageResponse.status)
        return c.json({ 
          error: '图片下载失败', 
          message: `无法从 Volcengine 下载图片 [HTTP ${imageResponse.status}]`,
          imageUrl: imageUrl
        }, 500)
      }

      // 第三步：转换为 ArrayBuffer 并编码为 Base64
      const arrayBuffer = await imageResponse.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const base64Data = buffer.toString('base64')
      
      console.log('[Image] Successfully converted to Base64:', {
        originalUrl: imageUrl,
        base64Length: base64Data.length,
        bufferSize: buffer.length,
        estimatedSizeKB: Math.round(buffer.length / 1024)
      })

      // 第四步：返回 Base64 数据（不再返回 URL）
      return c.json({ base64Data })

    } catch (downloadError: any) {
      console.error('[Image] Base64 conversion error:', downloadError)
      return c.json({ 
        error: 'Base64 转换失败', 
        message: downloadError.message || downloadError.toString(),
        imageUrl: imageUrl
      }, 500)
    }

  } catch (error: any) {
    console.error('[Image] Error in image generation workflow:', error)
    return c.json({ 
      error: '图片生成失败', 
      message: error.message || error.toString(),
      stack: error.stack
    }, 500)
  }
})

export default app
