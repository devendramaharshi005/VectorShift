# VectorShift Frontend Technical Assessment

This repository contains the completed frontend technical assessment for VectorShift. The core objective was to build a React-based node editing pipeline UI that communicates with a FastAPI backend to calculate nodes, edges, and perform Directed Acyclic Graph (DAG) validation.

## Assessment Parts Completed:

1. **Node Abstraction**: Created a reusable `BaseNode` component. Refactored the original `Input`, `Text`, `LLM`, and `Output` nodes. Added 5 new custom flexible nodes (`Math`, `API`, `Database`, `Condition`, `Note`).
2. **Beautiful Styling**: Hand-built a premium design system from scratch using pure CSS variables and modern `Inter` typography. The UI features responsive glassmorphism, dynamic hover effects, and clean toolbars.
3. **Dynamic Text Node Logic**: The central Text node automatically resizes its `<textarea>` based on text content. Additionally, entering variables wrapped in double curly braces (e.g. `{{ var_name }}`) immediately parses them using Regular Expressions and dynamically spawns Left Handles (targets) perfectly spaced on the node.
4. **Backend Integration**: The React app POSTs JSON payloads to the FastAPI backend at `http://localhost:8000/pipelines/parse` containing the `nodes` and `edges`. The backend calculates counts and implements an algorithmic cycle-detection (DFS approach) to identify if the pipeline forms a valid DAG, returning typed data structures via Pydantic back to the frontend.
5. **Interactive UI Modal**: Instead of a simple alert, analyzing the pipeline triggers a sleek, animated React modal cleanly displaying the pipeline's analytical results.

## Getting Started

### Prerequisites
- Node.js (for the React Frontend)
- Python 3+ (for the FastAPI Backend)

### 1. Running the Frontend
Navigate into the `frontend` directory and start the React app:
```bash
cd frontend
npm install
npm start
```

### 2. Running the Backend
Navigate into the `backend` directory, install requirements, and run the Uvicorn server:
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirement.txt
uvicorn main:app --reload --port 8000
```
Note: Ensure you are running Uvicorn on port `8000` so the UI submit button successfully communicates with the API.

## Usage
- Expand your pipeline by dragging and dropping node cards from the top "Pipeline Components" toolbar.
- Connect outputs (right handles) to inputs (left handles) using the robust ReactFlow canvas.
- Try creating a variable in the `Text` node by typing `{{ any_variable_name }}`.
- Click `Submit Pipeline` at the bottom of the screen to send your pipeline's Directed Graph over the network to FastAPI for cycle detection!
