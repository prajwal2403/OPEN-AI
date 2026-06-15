from fastapi import FastAPI
from pydantic import BaseModel
from dsa import textgeneration
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()



app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Student(BaseModel):
    Topic: str

    Audience: str

    Purpose: str

    Length: str

    Examples: bool

@app.post("/agent")
async def agent(student: Student):
    print(student)
    result = await textgeneration(student)
    return {"message": result}

