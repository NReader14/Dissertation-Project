# Dissertation Project: Navigability of Code-Generating LLM Website Code

> **BSc (Hons) Computing Dissertation** — University of Worcester (2026)  
> **Author:** Nathan Reader | **Supervisor:** Bradley Carwardine

## 📖 Overview

This repository contains the functionally equivalent web applications and testing folders used in my BSc (Hons) Computing dissertation comparing the code navigability of **specialised agentic code-generating LLMs** against an **experienced human web developer**.

With over 252,000 new websites created daily, AI tools are rapidly changing how web applications are built. While prior studies largely focus on general-purpose chatbots (such as ChatGPT) or compare LLMs solely against one another, this study evaluates specialised developer tools against human-written code using **ISO/IEC 25010** software quality standards—specifically **analysability** (readability) and **modifiability** (maintainability)—to answer:

> *"How proficient are experienced website developers in navigating and identifying core website components within an LLM-generated codebase?"*

*(Note: This repository houses the codebases and test layout used during evaluation; the full dissertation document is not hosted here.)*

---

## 🧪 Methodology

Four functionally identical single-page To-Do List web applications (split into separate `HTML`, `CSS`, and `JavaScript` files) were developed using identical functional, layout, and accessibility (WCAG AA) specifications:

1. **Claude Code** (Anthropic)
2. **Cursor** (Multi-model automatic selection)
3. **Gemini CLI** (Google)
4. **Human Baseline** (Researcher-written baseline)

### Testing Setup
* **Tasks:** 12 structured debugging tasks across HTML, CSS, and JavaScript.
* **Bias Mitigation:** Codebases were anonymised across numbered test folders and presented using reverse counterbalancing (`Testing Folder A` and `Testing Folder B`).
* **Metrics:** Task completion time (`MM:SS`), a 1–5 Likert difficulty rating (`Very Easy` to `Very Hard`), and qualitative developer justifications.

---

## 📊 Key Findings

### 1. Average Task Completion Time (`MM:SS`)

| Language | Claude Code | Cursor | Gemini CLI | Human Baseline |
| :--- | :---: | :---: | :---: | :---: |
| **HTML** | 02:54 | 03:56 | **02:11** | 03:46 |
| **CSS** | 02:25 | **01:29** | 03:10 | 02:59 |
| **JavaScript** | **02:28** | 04:01 | 04:02 | 05:35 |

### 2. Core Takeaways
* **LLMs Produce More Navigable Code—With Caveats:** At least one LLM beat the human baseline in every language, and faster completion times strongly correlated with easier difficulty ratings.
* **Tool Specialisation:**
  * **Gemini CLI** excelled in **HTML** (`02:11` avg, `2.0` difficulty), praised for clean structure and distinguishable components.
  * **Cursor** excelled in **CSS** (`01:29` avg), though its automatic model routing led to inconsistent results in HTML (`03:56` avg).
  * **Claude Code** excelled in **JavaScript** (`02:28` avg, `2.0` difficulty) and delivered the most consistent cross-language performance, though it tended to generate more verbose code.
* **Conclusion:** Specialised code-generating LLMs are effective workflow accelerators for developers, though inconsistencies across files mean human oversight remains essential in professional production environments.

---

## ⚠️ Disclaimer & Study Limitations

* **Human Baseline Code Quality:** The human baseline codebase included in this repository was written rapidly under tight project time constraints rather than through a polished production workflow, resulting in rougher structure and occasional inconsistencies. While the human code is not a gold-standard representation of manual development, **the study's core findings remain valid**: the comparative trends across the three LLMs, the strong correlation between debugging speed and perceived difficulty, and the overall readability scores align closely with existing peer-reviewed industry literature.
* **Sample Size:** Time constraints resulted in a small testing cohort ($n = 5$), limiting broad statistical generalisability despite consistent directional patterns.
* **Error Design:** Some seeded logical bugs remained partially functional, unintentionally increasing task difficulty for participants.

---

## 📂 Repository Structure

```text
Dissertation-Project/
├── Testing Folder A/
│   └── TestFolder/
│       ├── TestFolder1/
│       │   ├── TestItemCSS1.css
│       │   ├── TestItemHTML1.html
│       │   └── TestItemJS1.js
│       ├── TestFolder2/
│       ├── TestFolder3/
│       ├── TestFolder4/
│       └── KeyTesting1.txt
├── Testing Folder B/       # Reverse-counterbalanced testing set
└── README.md