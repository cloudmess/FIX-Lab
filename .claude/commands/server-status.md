Check the full status of the FIX-Lab server.

Steps:
1. Check if the web app is running: `ssh veos 'ps aux | grep "FIX-Lab.*main.py" | grep -v grep'`
2. Check server resources: `ssh veos 'echo "=== CPU ===" && uptime && echo "=== Memory ===" && free -h && echo "=== Disk ===" && df -h /'`
3. Check the app is responding: `ssh veos 'curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:8081/'`
4. Test the FIX parser API: `ssh veos 'curl -s -X POST http://127.0.0.1:8081/api/fix/parse -H "Content-Type: application/json" -d "{\"message\": \"8=FIX.4.4|9=5|35=0|10=000|\"}" | python3 -m json.tool | head -10'`
5. Summarize: app status, HTTP response, API health
