# Firewall Troubleshooting

## Quick Test: Temporarily Disable Firewall

1. Press `Windows + R`
2. Type `firewall.cpl` and press Enter
3. Click "Turn Windows Defender Firewall on or off" (left side)
4. Select "Turn off" for Private network
5. Click OK
6. Try accessing `http://10.0.0.46:8000` from your phone
7. **Important:** Turn firewall back ON after testing!

If it works with firewall off, then run `allow_firewall.bat` as administrator to add a proper rule.

---

## Alternative: Use Python's specific address binding

Instead of running the regular server, try:

```bash
python -m http.server 8000 --bind 0.0.0.0
```

This explicitly listens on all network interfaces.

---

## Check if server is actually listening:

```bash
netstat -an | grep 8000
```

Should show something like:
```
TCP    0.0.0.0:8000          0.0.0.0:0              LISTENING
```

---

## Still not working?

### Option 1: Use Ngrok (Creates public URL)

```bash
# Download ngrok from https://ngrok.com/download
# Then:
ngrok http 8000
```

This gives you a public URL that works anywhere!

### Option 2: Deploy online (5 minutes)

Just deploy to Netlify instead:
1. Go to https://app.netlify.com/drop
2. Drag the `petanque` folder
3. Get instant public URL
4. No firewall issues, works everywhere!
