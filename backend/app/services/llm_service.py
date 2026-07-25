import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate_course(pdf_text: str):
    prompt = f"""
You are an expert instructional designer.

Convert the following PDF into a complete interactive learning course.

Return ONLY valid JSON.
Do NOT use markdown.
Do NOT wrap the response inside ```json.

Return EXACTLY this JSON format:

{{
  "course_title": "",
  "course_description": "",
  "estimated_learning_time": "",
  "difficulty": "",
  "learning_objectives": [],
  "prerequisites": [],
  "chapters": [
    {{
      "chapter_title": "",
      "chapter_description": "",
      "topics": [
        {{
          "topic_title": "",
          "lessons": [
            {{
              "lesson_title": "",
              "explanation": "",
              "summary": "",
              "key_takeaways": [],
              "important_notes": [],
              "real_world_example": ""
            }}
          ]
        }}
      ]
    }}
  ]
}}

Rules:
- Create 4–6 chapters.
- Each chapter must contain 2–4 topics.
- Each topic must contain 2–3 lessons.
- Every lesson must have explanation, summary, key_takeaways, important_notes and real_world_example.
- Return valid JSON only.

PDF Content:

{pdf_text[:5000]}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0.2,
        max_completion_tokens=4096,
    )

    content = response.choices[0].message.content.strip()

    if "```json" in content:
        content = content.split("```json")[1]

    if "```" in content:
        content = content.split("```")[0]

    content = content.strip()

    print("\n========== RAW LLM RESPONSE ==========\n")
    print(content)
    print("\n======================================\n")

    try:
        return json.loads(content)

    except json.JSONDecodeError:
        print("\nInvalid JSON received from Groq.\n")
        print(content)
        raise Exception(
            "Groq returned invalid JSON. Try again or use a shorter document."
        )