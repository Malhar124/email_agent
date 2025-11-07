#!/usr/bin/env bash
# Start Ollama & backend (assumes ollama installed)
# Run ollama serve separately if needed.

echo "Make sure you have ollama running: ollama serve"
uvicorn main:app --reload --host 0.0.0.0 --port 8000