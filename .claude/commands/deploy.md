Deploy the web app to the remote server.

Steps:
1. Sync files to server: `rsync -avz --exclude='.git' --exclude='.venv' --exclude='__pycache__' /Users/nsoe-read/workspace/labs/FIX-Lab/ veos:/root/FIX-Lab/`
2. Restart the app process: `ssh veos 'pkill -f "python.*FIX-Lab.*main.py" 2>/dev/null; sleep 1; cd /root/FIX-Lab/app && nohup /root/FIX-Lab/.venv/bin/python main.py > /tmp/fix-lab.log 2>&1 &'`
   Note: .venv is symlinked to /root/cEO-Lab/.venv (shared venv)
4. Wait 2 seconds then verify the app is running: `ssh veos 'curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:8081/'`
5. Report the HTTP status code and confirm deployment success
