"""FIX Protocol Training Lab - Web Application."""
from pathlib import Path
from fastapi import FastAPI, Request
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from starlette.middleware.base import BaseHTTPMiddleware
from fix_parser import parse_fix_message, build_fix_message, validate_fix_message, get_fix_dictionary

app = FastAPI(title="FIX Lab")

class NoCacheMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        response = await call_next(request)
        if request.url.path.endswith((".html", ".js", ".css")):
            response.headers["Cache-Control"] = "no-cache, must-revalidate"
        return response

app.add_middleware(NoCacheMiddleware)

STATIC_DIR = Path(__file__).parent / "static"
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

@app.get("/")
async def index():
    return FileResponse(STATIC_DIR / "index.html")

# --- FIX Parser API ---
@app.post("/api/fix/parse")
async def api_parse(request: Request):
    """Parse a raw FIX message string into structured fields."""
    body = await request.json()
    return parse_fix_message(body.get("message", ""))

@app.post("/api/fix/build")
async def api_build(request: Request):
    """Build a FIX message from structured fields."""
    body = await request.json()
    return build_fix_message(body.get("msg_type", "D"), body.get("fields", {}))

@app.post("/api/fix/validate")
async def api_validate(request: Request):
    """Validate a FIX message for correctness."""
    body = await request.json()
    return validate_fix_message(body.get("message", ""))

@app.get("/api/fix/dictionary")
async def api_dictionary():
    """Get FIX tag dictionary."""
    return get_fix_dictionary()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8081, reload=True)
