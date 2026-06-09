# Yield Intelligence Dashboard: Bridging the Trust Gap with Explainable AI (XAI)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Tech Stack](https://img.shields.io/badge/stack-Next.js%20|%20TypeScript%20|%20Recharts-green)

## 🚀 Project Vision
The **Yield Intelligence Dashboard** is a specialized Decision Support System (DSS) designed to transform "black-box" machine learning outputs into transparent, actionable agricultural intelligence. Our vision is to bridge the gap between predictive accuracy and human trust by providing an interface where Explainable AI (XAI) meets Human-in-the-loop (HITL) expertise.

## 🔍 The Problem Space: The "Black Box" Dilemma
In precision agriculture, high-accuracy forecasting models often suffer from a critical lack of interpretability. When a model predicts a significant yield drop due to complex environmental interactions, agronomists face a dilemma: **trust the algorithm blindly or ignore it.**

The core challenges addressed are:
*   **Interpretability Gap:** The inability to trace a prediction back to specific environmental drivers (e. Im: Soil Moisture, Temperature).
*   **Decision Inertia:** High-stakes decisions (e.g., harvesting schedules) are hindered by low confidence in unexplainable automated systems.
Bleeding-edge models provide the *what*, but stakeholders need the *why*.

## 🛠️ The Solution: Transparent & Interactive Forecasting
This solution leverages a modern web stack to demonstrate how technical implementation can drive product usability and trust.

### Key Technical Pillars:
*   **Explainable AI (XAI) Engine:** A custom-built attribution layer that decomposes complex model outputs into interpretable feature importance percentages, allowing users to see exactly which drivers are pushing yields up or down.
*   **Human-in-the-loop (HITL) Interface:** A seamless override mechanism where domain experts can inject qualitative knowledge (e.g., "Unseasonable frost detected") by adjusting confidence intervals, effectively creating a continuous feedback loop between human expertise and automated prediction.
*   **Uncertainty Quantization:** Implementation of P10/P90 confidence intervals to visualize volatility, ensuring users are aware of the predictive risk margin.

### Technical Stack:
*   **Framework:** Next.js 15 (App Router) for high-performance, SEO-friendly architecture.
*   **State Management & Logic:** Custom React Hooks (`useYieldEngine`) implementing complex deterministic forecasting logic and override reconciliation.
*   **Data Visualization:** Recharts for responsive, interactive time-series analysis.
*   **Type Safety:** Strict TypeScript implementation to ensure data integrity across the prediction pipeline.

## 📈 Product Impact & Strategic Value
While this prototype serves as a technical proof-of-concept, its deployment in a production environment targets several critical business KPIs:

*   **Decision Confidence Score:** A measurable metric tracking the alignment between automated forecasts and expert overrides, aimed at reducing "reversion to mean" errors.
*   **Model Trust Index (MTI):** Measuring user engagement with XAI panels as a proxy for trust in autonomous systems.
*   **Operational Efficiency:** Reducing the time-to-action for harvest planning by providing instant, interpretable justifications for predicted yield variances.

## 🎥 Visual Walkthrough

Below is a step-by-step walkthrough of the interactive dashboard. The recording demonstrates the core Human-in-the-Loop (HITL) and Explainable AI (XAI) workflows.

![Demo Recording](./assets/demo_recording.gif)

### What to Observe

| Step | Action | What to Look For |
|------|--------|------------------|
| 1 | **Dashboard Loads** | Full dashboard displays: Yield Forecast chart (bar chart with error bars for P10/P90 uncertainty), Forecast Uncertainty meter (visual range indicator), and Key Drivers list (sorted by absolute impact). |
| 2 | **Select "Soil Moisture" Driver** | Clicking a driver card highlights it in blue. The card shows the driver name, SHAP-like impact percentage, and current measurement value. The bar chart remains visible for cross-referencing. |
| 3 | **Apply Expert Override** | Clicking the "Override" button on the selected driver triggers `useYieldEngine.applyOverride()`. The overridden block turns **red** in the chart, and the uncertainty range adjusts dynamically. The Override Action panel appears with adjustment controls. |
| 4 | **Open XAI Explanation Panel** | The "Show XAI Explanation" button reveals a panel that decomposes each driver's contribution. **Positive drivers** (e.g., Rainfall, Soil Moisture) are displayed in green with their percentage contribution, while **negative drivers** (e.g., Canopy Health) appear in red — providing full transparency into what drives the yield prediction. |
| 5 | **Select "Canopy Health" (Negative Impact)** | Switching to a negative-impact driver demonstrates the XAI panel's ability to surface driving factors that *reduce* yield. The confidence and uncertainty adjust accordingly. |
| 6 | **Final Dashboard State** | The dashboard remains fully interactive with all panels synchronized. The chart reflects any applied overrides, and the Forecast Uncertainty meter visualizes the range between P10 (worst case) and P90 (best case). |

### Key Interactions to Notice

- **🔵 Chart Bars** turn from blue to **🔴 red** when a block has an active expert override — providing instant visual feedback.
- **📊 Uncertainty Meter** dynamically recalculates the P10–P90 range based on confidence adjustments from overrides.
- **🧩 Driver List** aggregates drivers across all harvesting blocks and sorts them by absolute impact magnitude — the most influential features appear first.
- **💡 XAI Panel** provides granular breakdown of *why* each driver contributes positively or negatively, bridging the "black box" gap between AI predictions and human decision-making.

---

## 🏗️ Repository Architecture
The project follows a clean, modular architecture designed for scalability and separation of concerns:

```text
├── assets/             # Visuals: Demo recordings, screenshots, and architectural diagrams
├── docs/               # Product & Technical Documentation (Architecture, API, Research)
├── public/             # Static web assets and fonts
├── src/                # Core Application Source
│   ├── app/            # Next.js App Router (Page routing and Layouts)
│   ├── components/     # Reusable UI Components (XAI Panels, Charts, Overrides)
│   ├── data/           # Domain-specific Mock Data & Scenarios
│   ├── hooks/          # Business Logic (Yield Engine, State management)
│   ├── types/          # TypeScript Definitions (Schema & Interfaces)
│   └── ...
├── package.json        # Dependencies and automation scripts
└── tsconfig.json       # TypeScript configuration
```

## 🛠️ Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm or yarn

### Installation & Execution
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/yield-forecasting-visualisation.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

