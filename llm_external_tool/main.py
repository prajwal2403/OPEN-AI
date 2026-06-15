import asyncio
from groq import AsyncGroq
import math
import json
from dotenv import load_dotenv
from pathlib import Path
import os


load_dotenv(Path("D:/github/open ai/.env"))

#api_key = os.getenv("API_KEY")
client = AsyncGroq(api_key=os.getenv("API_KEY"))  
history = []


def add_sum(num1, num2):
    return num1+num2


def prime(num):
    if num<2:
        return False

    for i in range(2,int(math.sqrt(num)) + 1):
        if num% i == 0:
            return False
    
    return True

def facti(num):
    temp = num
    res = 1
    while temp > 0:
        res *= temp
        temp = temp -1

    return res

available_tools = {
    "add_sum": add_sum,
    "prime": prime,
    "facti": facti
}

#function declaration
tools=[
{
    "type" : "function",
    "function": {
         "name": "add_sum",
         "description":"get sum of 2 numbers",
         "parameters": {
             "type": "object",
             "properties" : {
                 "num1" : {
                     "type" : "number",
                     "description": "first number to add"
                 },
                 "num2": {
                     "type":"number",
                     "description": "Second number to add"
                 }
             },
             "required": ["num1", "num2"]
         }
    }
},

{
    "type" : "function",
    "function": {
         "name": "facti",
         "description": "to Calculate factoial of the number",
         "parameters": {
             "type" : "object",
             "properties":{
                 "num":{
                     "type":"number",
                     "description": "Number whose factorial we want"
                 }
             },
             "required":["num"]
         }
    }
},


{
    "type" : "function",
    "function" : {
         "name": "prime",
          "description": "Check weather the number is prime or not",
          "parameters": {
              "type" : "object",
              "properties":{
                  "num":{
                      "type":"number",
                      "description": "The no to be checked"
                  }
              },
              "required":["num"]
          }
    }
   
}
]


async def runQuerry(querry):
    history.append({
        "role": "user",
        "content": querry
    })
    

    while True:
         response = await client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=history,
            tools=tools,
            tool_choice="auto"
        )

         message = response.choices[0].message
         # No tool needed
         if not message.tool_calls:

            print("\nAssistant:")
            print(message.content)

            history.append({
                "role": "assistant",
                "content": message.content
            })

            break

        # Save assistant tool request
         history.append(
            {
                 "role": "assistant",
                 "content": message.content,
                 "tool_calls": message.tool_calls
            }
        )

         for tool_call in message.tool_calls:
             try:
                function_name = tool_call.function.name
                arguments = json.loads(
                    tool_call.function.arguments
                )

                print(f"\nTool Called: {function_name}")

                result = available_tools[function_name](
                    **arguments
                )

                history.append({
                    "role": "tool",
                    "tool_call_id": tool_call.id,
                    "content": str(result)
                })

             except Exception as e:
                history.append({
                    "role": "tool",
                    "tool_call_id": tool_call.id,
                    "content": f"Error: {str(e)}"
                })



      

async def main():
    while True:
        try:
            querry = input("\nAsk Me Anything -> ")
        except EOFError:
            print("\nInput stream closed. Exiting...")
            break

        if querry.lower() in ["exit", "quit"]:
            break

        await runQuerry(querry)

asyncio.run(main())





    