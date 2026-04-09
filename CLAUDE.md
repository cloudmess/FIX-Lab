# FIX-Lab Project Guide

## Project Overview

FIX-Lab is a web-based training platform for FIX (Financial Information eXchange) protocol and related electronic trading protocols. It provides study materials, message reference, and interactive tools for parsing and building FIX messages.

## Architecture

### Web App (app/)

- **Backend:** FastAPI (main.py) — REST APIs for FIX message tools
- **Frontend:** Vanilla JS SPA (static/index.html, app.js, app.css) — dark theme, tabs
- **Key modules:**
  - `main.py` — FastAPI routes, serves static files
  - `fix_parser.py` — FIX message parsing, building, validation, tag dictionary
- **Learning resources** (static HTML, self-contained):
  - `static/study-guide.html` — Theory content for 6 modules (FIX basics, FIX 4.4, FX/derivatives, FIX 5.0, ITCH/OUCH, infrastructure)
  - `static/fix-reference.html` — FIX message types, tags, field values, ITCH/OUCH reference
  - `static/syllabus.html` — Course syllabus with 6 modules and lab descriptions

### API Endpoints

- `POST /api/fix/parse` — Parse raw FIX message into structured fields
- `POST /api/fix/build` — Build FIX message from type + fields
- `POST /api/fix/validate` — Validate FIX message structure
- `GET /api/fix/dictionary` — Get FIX tag dictionary

### Interactive Tools

- **Message Parser** — Paste FIX messages (SOH, pipe, or caret delimited), see parsed fields with tag names, values, and enum meanings
- **Message Builder** — Select message type, fill in fields with dropdowns for enums, generate properly formatted FIX message with checksum

## Curriculum

6 modules covering:
1. FIX Protocol Fundamentals — message structure, session layer, versions
2. FIX 4.4 Application Messages — orders, executions, market data
3. FX, Derivatives & Multi-Asset — FX spot/forward/swap/NDF, bonds, equities
4. FIX 5.0 and FIXT 1.1 — transport independence, versioning
5. ITCH & OUCH Protocols — binary market data, order entry
6. Infrastructure & Operations — FIX engines, performance, DR

## Server

- **Remote:** `root@204.168.194.178` (SSH alias: `veos`) — shared with cEO-Lab
- **Deploy:** `rsync` to server, then restart app process
- **App access:** `http://localhost:8081/` via SSH forwarding (`ssh -L 8081:localhost:8081 veos`). Never use direct server IP.
- **App process:** `/root/FIX-Lab/.venv/bin/python main.py` in `app/`
- **Venv:** Symlinked to `/root/cEO-Lab/.venv` (shared with cEO-Lab)
- **Log file:** `/tmp/fix-lab.log`
- **Restart app:** `ssh veos 'pkill -f "python.*FIX-Lab.*main.py" 2>/dev/null; sleep 1; cd /root/FIX-Lab/app && nohup /root/FIX-Lab/.venv/bin/python main.py > /tmp/fix-lab.log 2>&1 &'`

### Deployment

1. Sync: `rsync -avz --exclude='.git' --exclude='.venv' --exclude='__pycache__' . veos:/root/FIX-Lab/`
2. SSH to restart: kill old process, start new one
3. App auto-serves on port 8081

## Conventions

### Commits

- No `Co-Authored-By` trailers
- Use conventional commit style: `feat:`, `fix:`, `docs:`, etc.

### Frontend
- Vanilla JS only — no frameworks, no build tools
- Dark theme (CSS vars in :root)
- Tab-based SPA with sidebar navigation

## Tech Stack

- **Python:** FastAPI, uvicorn
- **Frontend:** Vanilla JS, HTML, CSS
- **Port:** 8081 (to not conflict with cEO-Lab on 8080)
