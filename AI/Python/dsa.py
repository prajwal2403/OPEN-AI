import asyncio
from groq import AsyncGroq
from dotenv import load_dotenv
from pathlib import Path
import os

load_dotenv(Path("D:/github/open ai/.env"))

client = AsyncGroq(
    api_key=os.getenv("API_KEY")
)



async def textgeneration(student):



    stream = await client.chat.completions.create(
        messages=[
            {
                "role": "system",
                "content": f"""You are an expert computer science teacher.
                          
                            Audience:
                            {student.Audience}.

                            Purpose:
                            {student.Purpose}.

                            Response Length:
                            {student.Length}

                            Include:
                            - Simple explanation
                            - {student.Examples}
                            - Key points for revision"""
            },
            {
                "role": "user",
                "content":str(student.Topic)           }
        ],
        model="llama-3.3-70b-versatile",
        stream=True
    )
    assistant_reply = ""
    async for chunk in stream:

        content = chunk.choices[0].delta.content

        if content:
            print(content, end="")
            assistant_reply += content
    return assistant_reply
