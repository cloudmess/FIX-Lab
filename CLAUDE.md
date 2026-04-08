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

## Conventions

### Frontend
- Vanilla JS only — no frameworks, no build tools
- Dark theme (CSS vars in :root)
- Tab-based SPA with sidebar navigation

## Tech Stack

- **Python:** FastAPI, uvicorn
- **Frontend:** Vanilla JS, HTML, CSS
- **Port:** 8081 (to not conflict with cEO-Lab on 8080)

## Running

```bash
cd app
pip install -r ../requirements.txt
python main.py
# Access at http://localhost:8081/
```
