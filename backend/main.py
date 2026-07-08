from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from google import genai
import fitz
import os

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://ai-study-planner-dusky-omega.vercel.app",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "AI Study Planner Backend Running 🚀"
    }


@app.post("/generate")
async def generate(

    name: str = Form(...),
    subjects: str = Form(...),
    hours: str = Form(...),
    examDate: str = Form(...),

    syllabus: UploadFile = File(None)

):

    syllabus_text = ""

    if syllabus:

        filename = syllabus.filename.lower()

        if filename.endswith(".txt"):

            syllabus_text = (
                await syllabus.read()
            ).decode("utf-8")

        elif filename.endswith(".pdf"):

            pdf_bytes = await syllabus.read()

            pdf = fitz.open(
                stream=pdf_bytes,
                filetype="pdf"
            )

            for page in pdf:

                syllabus_text += page.get_text()

            pdf.close()

    prompt = f"""

You are an Expert AI Study Planner.

Return ONLY Markdown.

Student Information

Name:
{name}

Subjects:
{subjects}

Study Hours:
{hours}

Exam Date:
{examDate}

Uploaded Syllabus

{syllabus_text}

----------------------------------------

Create a professional report.

# 📚 Personalized Study Plan

## 👤 Student Profile

- Name

- Subjects

- Daily Hours

- Exam Date

----------------------------------------

## 📖 Syllabus Analysis

Find

- Total Topics

- Difficult Topics

- Easy Topics

- Important Chapters

- Estimated Completion Time

----------------------------------------

## ⭐ Priority Ranking

Rank topics from

★★★★★

★★★★☆

★★★☆☆

----------------------------------------

## 📅 Daily Study Schedule

Create a Markdown Table.

----------------------------------------

## 📆 Weekly Plan

Monday

Tuesday

Wednesday

Thursday

Friday

Saturday

Sunday

----------------------------------------

## 🔥 Revision Strategy

----------------------------------------

## 🧠 Smart Study Tips

Give 10 tips.

----------------------------------------

## ⚠ Common Mistakes

Give 5 mistakes.

----------------------------------------

## 💪 Motivation

----------------------------------------

## 🎯 Final Advice

Everything must be beautiful Markdown.

"""

    try:

        response = client.models.generate_content(

            model="gemini-2.5-flash",

            contents=prompt

        )

        return {

            "study_plan": response.text

        }

    except Exception as e:

        return {

            "study_plan": f"# ❌ Error\n\n{str(e)}"

        }