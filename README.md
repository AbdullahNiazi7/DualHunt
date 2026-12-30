# DualHunt

**An AI-based platform for hiring and client finding.** Final Year Project (R&D with Development Track), BS Software Engineering, International Islamic University Islamabad.

- **Students:** Muhammad Abdullah Khan (4747-FOC/BSSE/F23), Muhammad Usman (4763-FOC/BSSE/F23)
- **Supervisor:** Dr. Ahmad Mustafa
- **Project ID:** A5 (Group 5)
- **Status:** SDP-1 (Semester 7) complete: research design and a clickable prototype. Code for the two pipelines starts in SDP-2 (Feb to May 2027).

DualHunt has two pipelines that share one platform:

| Pipeline | Who uses it | What it does |
|---|---|---|
| **Pipeline 1: Employee Hunting** | Recruiters and candidates | Screens CVs, writes interview questions from each CV while covering a shared competency map, runs a voice interview (Whisper), scores answers on one rubric with evidence, and ranks candidates. A person makes every hiring decision. |
| **Pipeline 2: Client Hunting** | Freelancers and small agencies | Imports leads from allowed sources only, scores fit, and drafts outreach with RAG over the sender's own knowledge base. Every claim cites a source, and nothing is sent without approval. |

Everything is planned on free and open-source tools: React + TypeScript, FastAPI, PostgreSQL + pgvector, Redis, Ollama (Llama), Whisper and Sentence-BERT.

## What is in this repository (SDP-1)

```
prototype/
  screens/   19 PNG screenshots of the prototype (one per screen)
  html/      the same 19 screens as static HTML pages, linked to each other
             open html/index.html in a browser to click through
docs/
  diagrams/  architecture, methodology, use case, pipeline flows, UML class diagrams
tools/
  figma-wiring/  script used to add the click-through links in Figma
```

## Prototype

- **Figma file (editable, with prototype links):** https://www.figma.com/design/yHH9d0Q0TyVvkyvwwy2mV3
- **Click-through in the browser:** open `prototype/html/index.html`

The prototype uses sample data only. Scores, names and companies on the screens are placeholders, not results.

| Code | Screen | Flow |
|---|---|---|
| S0 | Start and role picker | All |
| A1 | Admin: fairness, grounding, audit | Admin |
| R1 | Jobs | Recruiter |
| R2 | New job (requirements, weights, competency map) | Recruiter |
| R3 | Ranked candidates | Recruiter |
| R4 | Candidate report (score evidence) | Recruiter |
| R5 | Compare candidates | Recruiter |
| R6 | Rubric and competency editor | Recruiter |
| C0 | Job page and application | Candidate |
| C1 | Invite and consent | Candidate |
| C2 | Mic check | Candidate |
| C3 | Interview | Candidate |
| C4 | Done | Candidate |
| C5 | Phone view | Candidate |
| F1 | Knowledge base | Freelancer |
| F2 | Leads | Freelancer |
| F3 | Lead workspace (grounded draft) | Freelancer |
| F4 | Approval inbox | Freelancer |
| F5 | Conversation thread | Freelancer |

![Start screen](prototype/screens/S0-Start.png)

## Planned stack (SDP-2)

| Layer | Tools |
|---|---|
| Frontend | React, TypeScript, Web Speech API |
| Backend | FastAPI, Redis background jobs |
| Data | PostgreSQL + pgvector |
| AI | Llama via Ollama, Whisper (local), Sentence-BERT |
| Ops | Docker Compose, GitHub Actions |

## Data rules

No LinkedIn scraping or automation. Leads come from CSV files, official APIs and public company pages only. Candidate data in experiments is dummy or consented, and names are hidden from scoring.
