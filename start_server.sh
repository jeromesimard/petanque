#!/bin/bash

echo "========================================"
echo "Petanque App - Local Server"
echo "========================================"
echo ""
echo "Starting server..."
echo ""

# Function to get all local IPs
get_all_ips() {
    if command -v ipconfig &> /dev/null; then
        # Windows (Git Bash)
        ipconfig | grep "IPv4" | awk '{print $NF}' | grep -v "^127\." | grep -v "^100\."
    elif command -v ip &> /dev/null; then
        # Linux
        ip addr show | grep "inet " | awk '{print $2}' | cut -d/ -f1 | grep -v "^127\." | grep -v "^100\."
    elif command -v ifconfig &> /dev/null; then
        # macOS/BSD
        ifconfig | grep "inet " | awk '{print $2}' | grep -v "^127\." | grep -v "^100\."
    fi
}

LOCAL_IPS=$(get_all_ips)

# Try Python first
if command -v python3 &> /dev/null; then
    echo "Using Python 3 server"
    echo ""
    echo "🌐 Server running at:"
    echo ""
    echo "  📱 On this computer:"
    echo "     http://localhost:8000"
    echo ""
    if [ -n "$LOCAL_IPS" ]; then
        echo "  📱 On your phone (try these URLs):"
        for ip in $LOCAL_IPS; do
            echo "     http://$ip:8000"
        done
    else
        echo "  ⚠️  Could not detect local IP address"
        echo "     Run 'ipconfig' (Windows) or 'ifconfig' (Mac/Linux)"
        echo "     Look for IP starting with 192.168.x.x or 10.x.x.x"
    fi
    echo ""
    echo "📶 Make sure your phone is on the same WiFi network!"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Using Python server"
    echo ""
    echo "🌐 Server running at:"
    echo ""
    echo "  📱 On this computer:"
    echo "     http://localhost:8000"
    echo ""
    if [ -n "$LOCAL_IPS" ]; then
        echo "  📱 On your phone (try these URLs):"
        for ip in $LOCAL_IPS; do
            echo "     http://$ip:8000"
        done
    else
        echo "  ⚠️  Could not detect local IP address"
        echo "     Run 'ipconfig' (Windows) or 'ifconfig' (Mac/Linux)"
        echo "     Look for IP starting with 192.168.x.x or 10.x.x.x"
    fi
    echo ""
    echo "📶 Make sure your phone is on the same WiFi network!"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m http.server 8000
elif command -v npx &> /dev/null; then
    echo "Using Node.js server"
    echo ""
    if [ -n "$LOCAL_IPS" ]; then
        echo "📱 Try these URLs on your phone:"
        for ip in $LOCAL_IPS; do
            echo "   http://$ip:8000"
        done
        echo ""
    fi
    echo "📶 Make sure your phone is on the same WiFi network!"
    echo ""
    echo "Starting server..."
    echo ""
    npx serve -p 8000 -l 8000
elif command -v php &> /dev/null; then
    echo "Using PHP server"
    echo ""
    echo "🌐 Server running at:"
    echo ""
    echo "  📱 On this computer:"
    echo "     http://localhost:8000"
    echo ""
    if [ -n "$LOCAL_IPS" ]; then
        echo "  📱 On your phone (try these URLs):"
        for ip in $LOCAL_IPS; do
            echo "     http://$ip:8000"
        done
    fi
    echo ""
    echo "📶 Make sure your phone is on the same WiFi network!"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    php -S 0.0.0.0:8000
else
    echo "❌ ERROR: No server found!"
    echo ""
    echo "Please install one of:"
    echo "  - Python: https://www.python.org/downloads/"
    echo "  - Node.js: https://nodejs.org/"
    echo "  - PHP: https://www.php.net/downloads"
    echo ""
    exit 1
fi
