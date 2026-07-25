import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate_quiz(chapter):
    """
    Generates a quiz for a single chapter.
    """

    prompt = f"""
You are an expert educational assessment creator.

Generate a quiz ONLY from the chapter provided below.

Rules:

1. Generate exactly:
   - 5 Multiple Choice Questions
   - 3 True/False Questions
   - 2 Short Answer Questions

2. Every question MUST include:
   - question
   - type
   - correct_answer
   - explanation

3. MCQs must also include:
   - options (exactly 4)

4. Return ONLY valid JSON.

JSON format:

{{
  "chapter_title": "{chapter['chapter_title']}",
  "questions": [
    {{
      "type": "mcq",
      "question": "",
      "options": ["", "", "", ""],
      "correct_answer": "",
      "explanation": ""
    }},
    {{
      "type": "true_false",
      "question": "",
      "correct_answer": true,
      "explanation": ""
    }},
    {{
      "type": "short_answer",
      "question": "",
      "correct_answer": "",
      "explanation": ""
    }}
  ]
}}

Chapter:

{json.dumps(chapter, indent=2)}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0.3,
    )

    content = response.choices[0].message.content.strip()

    if content.startswith("```json"):
        content = content.replace("```json", "", 1)

    if content.startswith("```"):
        content = content.replace("```", "", 1)

    if content.endswith("```"):
        content = content[:-3]

    content = content.strip()

    return json.loads(content)