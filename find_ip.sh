#!/bin/bash

echo "🔍 Finding your WiFi IP address..."
echo ""

if command -v ipconfig &> /dev/null; then
    # Windows
    echo "=== All Network Adapters ==="
    ipconfig | grep -A 5 "adapter" | grep -E "(adapter|IPv4)"
    echo ""
    echo "👆 Look for 'Wireless LAN adapter Wi-Fi' or 'Ethernet adapter'"
    echo "    Use the IPv4 address that starts with 192.168.x.x or 10.x.x.x"
elif command -v ip &> /dev/null; then
    # Linux
    ip addr show | grep -E "^[0-9]+:|inet "
elif command -v ifconfig &> /dev/null; then
    # macOS
    ifconfig | grep -E "^[a-z]|inet "
fi

echo ""
echo "✅ Once you find your WiFi IP, start the server and use:"
echo "   http://YOUR_WIFI_IP:8000"
