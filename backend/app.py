from fastapi import FastAPI, Request
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from langchain_community.chat_models import ChatOllama
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field
from typing import List, Dict, Any
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DocRequest(BaseModel):
    document: str
    focus: str

class ChartData(BaseModel):
    name: str = Field(description="Name of the data point")
    value: int = Field(description="Quantitative value")

class Entity(BaseModel):
    name: str = Field(description="Name of the entity")
    role: str = Field(description="Role or significance of the entity in the context")

class DocResponse(BaseModel):
    thought_process: str = Field(description="A detailed explanation of your reasoning process before generating the final output.")
    summary: str = Field(description="Markdown-formatted summary.")
    keyEntities: List[Entity] = Field(description="Key entities/actors found in the text.")
    anomalies: List[str] = Field(description="Any contradictions, outliers, or unusual data points found.")
    confidenceScore: int = Field(description="Your confidence score from 0 to 100 based on the clarity of the document.")
    chartData: List[ChartData] = Field(description="Data points for visualization.")

# Instantiate local Ollama model - assumes gemma4:e2b is available
llm = ChatOllama(model="gemma4:e2b", format="json", temperature=0.1)

parser = JsonOutputParser(pydantic_object=DocResponse)

prompt = ChatPromptTemplate.from_messages([
    ("system", """You are DocuSift Pro, an elite analytical AI powered by the Gemma 4 architecture. Your capabilities include multi-step reasoning, deep textual analysis, and structured knowledge extraction.

You MUST adhere strictly to the following execution plan:
1. ANALYZE: Read the document carefully against the user's focus.
2. REASON: Document your step-by-step thinking process in the 'thought_process' field.
3. SYNTHESIZE: Draft a comprehensive markdown summary.
4. EXTRACT: Identify key entities, anomalies, and quantitative chart data.
5. EVALUATE: Assign a confidence score (0-100) based on how well the document addresses the focus.

CRITICAL: Your output must perfectly match the requested JSON schema.

{format_instructions}"""),
    ("human", "Document: {document}\n\nFocus: {focus}")
])

chain = prompt | llm | parser

async def generate_response_stream(document: str, focus: str):
    try:
        # Use V2 API for streaming events
        events = chain.astream_events(
            {"document": document, "focus": focus, "format_instructions": parser.get_format_instructions()},
            version="v2"
        )
        
        has_started_generation = False
        
        async for event in events:
            kind = event["event"]
            name = event["name"]
            
            if kind == "on_chain_start":
                if name == "RunnableSequence":
                    yield f"data: {json.dumps({'type': 'status', 'message': 'Initializing extraction sequence...'})}\n\n"
            elif kind == "on_chat_model_start":
                yield f"data: {json.dumps({'type': 'status', 'message': 'Running local reasoning model (gemma4)...'})}\n\n"
            elif kind == "on_chat_model_stream" and not has_started_generation:
                has_started_generation = True
                yield f"data: {json.dumps({'type': 'status', 'message': 'Model is actively thinking and streaming response...'})}\n\n"
            elif kind == "on_chat_model_stream":
                chunk = event["data"].get("chunk")
                if chunk and chunk.content:
                    yield f"data: {json.dumps({'type': 'token', 'content': chunk.content})}\n\n"
            elif kind == "on_parser_start":
                yield f"data: {json.dumps({'type': 'status', 'message': 'Validating JSON payload structure...'})}\n\n"
            elif kind == "on_chain_end" and name == "JsonOutputParser":
                result = event["data"].get("output")
                if result:
                    yield f"data: {json.dumps({'type': 'result', 'data': result})}\n\n"
                yield f"data: {json.dumps({'type': 'status', 'message': 'Process completed successfully.'})}\n\n"
                
        yield f"data: [DONE]\n\n"
        
    except Exception as e:
        yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"
        yield f"data: [DONE]\n\n"

@app.post("/api/extract")
async def extract_info(req: DocRequest):
    return StreamingResponse(
        generate_response_stream(req.document, req.focus), 
        media_type="text/event-stream"
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
