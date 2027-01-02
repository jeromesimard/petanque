#!/bin/bash

cd "$(dirname "$0")"

if [ ! -f "API_KEY.txt" ]; then
    echo "❌ API_KEY.txt not found!"
    exit 1
fi

API_KEY=$(cat API_KEY.txt | tr -d '\n\r ')

if [ "$API_KEY" = "PASTE_YOUR_API_KEY_HERE" ] || [ -z "$API_KEY" ]; then
    echo "❌ Please paste your API key in API_KEY.txt first!"
    exit 1
fi

echo "✅ API Key loaded: ${API_KEY:0:10}..."
echo ""
echo "🧪 Testing Gemini API..."
echo ""

RESPONSE=$(curl -s -w "\nHTTP_CODE:%{http_code}" -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-helium",
    "input": [
      {
        "type": "text",
        "text": "Say hello in one sentence"
      }
    ]
  }')

HTTP_CODE=$(echo "$RESPONSE" | grep "HTTP_CODE:" | cut -d: -f2)
BODY=$(echo "$RESPONSE" | sed '/HTTP_CODE:/d')

echo "HTTP Status: $HTTP_CODE"
echo ""
echo "Response:"
echo "$BODY" | jq '.' 2>/dev/null || echo "$BODY"
echo ""

if [ "$HTTP_CODE" = "200" ]; then
    echo "✅ API is working!"
else
    echo "❌ API returned error code $HTTP_CODE"
fi
