from groq import Groq
import os

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def ask_llm(context, question):

    prompt = f"""
    Context:
    {context}

    Question:
    {question}
    """

    chat = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        temperature=0.3,
        messages=[{"role":"user","content":prompt}]
    )

    return chat.choices[0].message.content