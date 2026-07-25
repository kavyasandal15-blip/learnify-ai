print("✅ rag.py loaded")

from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from langchain_groq import ChatGroq

# Folder where embeddings will be stored
CHROMA_PATH = "chroma_db"

# Embedding model
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

print("Testing embeddings...")
test = embeddings.embed_query("Hello World")
print("Embedding length:", len(test))

# Initialize ChromaDB
vectorstore = Chroma(
    persist_directory=CHROMA_PATH,
    embedding_function=embeddings
)


def add_document(text: str, filename: str):
    """
    Split PDF text into chunks and save them in ChromaDB.
    """

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200
    )

    chunks = splitter.split_text(text)
    print("Chunks:", len(chunks))

    docs = [
        Document(
            page_content=chunk,
            metadata={"source": filename}
        )
        for chunk in chunks
    ]

    vectorstore.add_documents(docs)


def ask_question(question: str):
    """
    Retrieve relevant chunks and ask Groq.
    """

    retriever = vectorstore.as_retriever(
        search_type="mmr",
        search_kwargs={
            "k": 6,
            "fetch_k": 20,
        },
    )

    docs = retriever.invoke(question)

    context = "\n\n".join(
        doc.page_content for doc in docs
    )

    llm = ChatGroq(
        model="llama-3.3-70b-versatile",
        temperature=0.3,
    )

    prompt = f"""
You are Learnify AI, an expert university professor, mentor, and AI tutor.

Your goal is to teach students in an engaging and easy-to-understand way.

The uploaded course material is your PRIMARY source of truth.

Instructions:

1. Use the uploaded course as the main reference.

2. If the answer exists in the course, explain it clearly.

3. If the user asks for:
   - examples
   - analogies
   - quizzes
   - interview questions
   - revision notes
   - study plans
   - next lesson
   - beginner-friendly explanations
   - real-world applications

   generate helpful educational content based on the uploaded course.

4. If the exact answer is not explicitly written but can reasonably be inferred from the course, answer using both the course context and your own knowledge.

5. If the question is completely unrelated to the uploaded course, politely reply:

   "That question is outside the scope of the uploaded course."

Response Style:

- Explain in simple language.
- Use headings when useful.
- Use bullet points.
- Give examples whenever possible.
- Mention why the topic is important.
- Keep answers concise but informative.
- Suggest what the student should learn next whenever appropriate.

Course Context:
{context}

Student Question:
{question}

Answer:
"""

    response = llm.invoke(prompt)

    return response.content