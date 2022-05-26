# agentflow-orchestrator

A complex framework for orchestrating intelligent workflows involving user interfaces, data parsing, API integration, and embedded AI capabilities.

This repository provides the backend framework and functional modules necessary to manage complex, multi-step agent flows. It seamlessly connects user interfaces, data processing mechanisms, external API services, and embedded Artificial Intelligence capabilities into a cohesive system.

## ✨ Features

*   **Intelligent Workflow Orchestration:** Design and manage complex series of operations from input parsing to external API calls.
*   **UI Integration:** Developed modules for creating interactive user interfaces (`sheet_ui.tsx`, `register_page.tsx`) to manage workflow states.
*   **API Management:** Robust handlers for external service communication, including endpoint routes and API key strategies (`swarm_api.ts`, `routes.ts`, `api_key_strategy.ts`).
*   **Data Handling & Parsing:** Utilities for processing structured and unstructured data, file operations, and sophisticated command-line interactions.
*   **Embedded AI Actions:** Integration points for large language models (e.g., Gemini) to enable agents to execute intelligent decision-making within the flow.
*   **Core Resource Management:** Centralized store and capability definitions (`use_resources_store.ts`, `capability.ts`) ensuring the workflow maintains consistency.

## 🏛 Architecture Overview

The `agentflow-orchestrator` framework is structured around distinct modules to ensure separation of concerns in workflow processing:

1.  **Core Logic (`src/core`):** The central component defining the actual flow logic and capability definitions (`capability.ts`, `use_resources_store.ts`).
2.  **User Interface (`src/ui`):** Modules handling frontend presentation and user interaction, enabling users to engage with and monitor the flow (`topbar_plugin.ts`, `sheet_ui.tsx`).
3.  **API Integration (`src/api`):** Services responsible for interacting with external systems and managing authentication (`swarm_api.ts`, `api_key_strategy.ts`).
4.  **Networking & Intelligence (`src/network`):** Communication handlers, specifically focusing on linking the orchestration to powerful AI services (`connect_gemini_action.ts`).
5.  **Utility & Parsing (`src/utils`):** Helper functions for data manipulation, file handling, command-line scripting, and result formatting (`parsers.ts`, `command_line_rewriter.ts`).

## 🚀 Setup Instructions

### Prerequisites

*   Node.js (v18+)
*   Docker

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/samantha-wu-1029/agentflow-orchestrator.git
    cd agentflow-orchestrator
    ```

2.  **Build and Run Docker:**
    The necessary environment is containerized via the provided `Dockerfile`.
    ```bash
    docker build -t agentflow-orchestrator .
    docker run -it --rm agentflow-orchestrator
    ```

### Usage

To develop or extend the workflow framework, start by exploring the provided source directories and API definitions:

*   **Workflow Configuration:** Reference the contents of `src/core/`.
*   **API Workflow:** Study how data is exposed and consumed via `src/api/`.
*   **AI Actions:** Examine methods available through `src/network/`.

**Note:** The framework heavily relies on interacting between the core flow engine, user input gathered through UI components, external API resources, and processing utilities to execute intelligent tasks.