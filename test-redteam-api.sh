#!/bin/bash

echo "=== Testing Red Team API with detailed error logging ==="
echo ""

# 模拟一个简单的红军请求
curl -X POST http://localhost:3000/api/red-team \
  -H "Content-Type: application/json" \
  -d '{
    "company": "测试公司",
    "scenario": "市场进入策略",
    "intelligenceData": {
      "market_scale": [{"title": "test", "snippet": "test", "link": "http://test.com"}],
      "supply_chain": [],
      "competitors": [],
      "pain_points": []
    },
    "blueTeamAnalysis": "测试蓝军分析结果"
  }' \
  -w "\n\nHTTP Status: %{http_code}\n" \
  -s | jq .

echo ""
echo "=== Check PM2 logs for detailed error ==="
pm2 logs strat-os --nostream --lines 10 | grep -A 5 "红军分析失败"
