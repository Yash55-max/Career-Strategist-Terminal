import time
from flask import Flask, request, jsonify
from flask_cors import CORS
import threading

app = Flask(__name__)
# Allow CORS for local development (Vite runs on 5173)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# --- Agent Simulation Logic ---
def analyze_gaps(resume: str, jd: str):
    # Simulate processing time
    time.sleep(1)
    return [
        {"id": "1", "category": "framework", "name": "PyTorch", "severity": "high", "action": "Build an image classifier"},
        {"id": "2", "category": "keyword", "name": "MLOps", "severity": "high", "action": "Read Google Cloud MLOps whitepaper"},
        {"id": "3", "category": "soft-skill", "name": "Cross-functional communication", "severity": "medium", "action": "Highlight PM collaboration in past projects"}
    ]

def fetch_company_context(jd: str):
    time.sleep(1)
    return [
        "> [SYSTEM] Scraping recent DS interview questions...",
        "> Analyzing Data Structures & Algorithms frequency: Medium",
        "> High focus on System Design & Model Deployment.",
        "> Behavioral trend identified: 'Tell me about a time your model failed in production.'"
    ]

def generate_talking_points(gaps, context):
    time.sleep(0.5)
    return [
        "I noticed the JD emphasizes deployment. In my project X, I containerized my model...",
        "While I primarily use TensorFlow, I have studied PyTorch concepts and...",
        "I ensure my data science work is aligned with business metrics by..."
    ]

# --- API Endpoints ---
@app.route("/api/analyze", methods=["POST"])
def run_gap_engine():
    data = request.json
    resume = data.get("resume", "")
    job_description = data.get("jobDescription", "")
    
    # In a real async app we'd run these concurrently, but threading works for the mock
    gaps = []
    context = []
    
    def run_gaps(): nonlocal gaps; gaps = analyze_gaps(resume, job_description)
    def run_context(): nonlocal context; context = fetch_company_context(job_description)
    
    t1 = threading.Thread(target=run_gaps)
    t2 = threading.Thread(target=run_context)
    t1.start()
    t2.start()
    t1.join()
    t2.join()
    
    # Run Agent C
    talking_points = generate_talking_points(gaps, context)
    
    return jsonify({
        "gaps": gaps,
        "interviewTrends": context,
        "talkingPoints": talking_points
    })

if __name__ == "__main__":
    # Run the Flask app on port 8000
    app.run(host="0.0.0.0", port=8000, debug=True)
