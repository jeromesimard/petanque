#!/bin/bash

# Test Gemini API with curl

echo "Enter your API key:"
read -s API_KEY

echo ""
echo "========================================="
echo "Test 1: Simple text-only request"
echo "========================================="

curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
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
  }' | jq '.'

echo ""
echo ""
echo "========================================="
echo "Test 2: With image (URL)"
echo "========================================="

curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-helium",
    "input": [
      {
        "type": "text",
        "text": "What do you see in this image?"
      },
      {
        "type": "image",
        "uri": "https://storage.googleapis.com/generativeai-downloads/images/scones.jpg",
        "mime_type": "image/jpeg"
      }
    ]
  }' | jq '.'
