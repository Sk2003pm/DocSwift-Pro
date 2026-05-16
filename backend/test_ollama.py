import urllib.request
import json

data = json.dumps({
    "model": "gemma4:e2b",
    "messages": [{"role": "user", "content": "hi"}],
    "format": "json"
}).encode('utf-8')

req = urllib.request.Request('http://localhost:11434/api/chat', data=data, headers={'Content-Type': 'application/json'})

try:
    response = urllib.request.urlopen(req)
    print(response.read().decode())
except Exception as e:
    print(f"Error: {e}")
    if hasattr(e, 'read'):
        print(e.read().decode())
