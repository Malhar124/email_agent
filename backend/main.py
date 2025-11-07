from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from agent.pipeline import run_agent_pipeline

app = FastAPI()

# allow local extension to call
app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://localhost:3000', 'http://localhost:8000', 'chrome-extension://*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*']
)

class EmailRequest(BaseModel):
    subject: str
    email: str

@app.get('/')
def root():
    return {"message": "AI Email Agent backend running"}

@app.post('/generate-reply')
def generate_reply(req: EmailRequest):
    reply = run_agent_pipeline(req.email, req.subject)
    return {"reply": reply}