# SAJAK.md

## What is SAJAK?

SAJAK, or **Sahabat Pajak**, is an **Autonomous Indonesian Tax Compliance Platform** powered by Agentic AI.

SAJAK is built to help Indonesian taxpayers complete their tax obligations without having to manually navigate the complicated and repetitive workflows inside Coretax.

The fundamental idea is simple:

> **SAJAK does not just explain what you need to do. SAJAK does the work for you.**

Instead of requiring users to understand Coretax, manually enter information, and repeat the same filing workflow themselves, SAJAK combines document intelligence, AI reasoning, validation, and browser automation to execute the filing process on their behalf.

---

# Product Positioning

SAJAK should be positioned as:

**Automated Tax Compliance for Indonesia**

It is an **agentic tax compliance system**, not a conventional tax chatbot, calculator, or educational platform.

The key distinction is that SAJAK can autonomously execute the filing workflow inside Coretax rather than simply telling users how to complete it.

### The core product promise

> **Upload your documents. Review what SAJAK prepared. Submit when you're ready.**

The intended workflow is:

**UPLOAD → REVIEW → SUBMIT**

This simplicity is central to the product identity.

---

# The Problem

Tax compliance in Indonesia can become unnecessarily complicated, particularly when users have to interact directly with Coretax.

The problem is not simply that people do not understand taxes.

The problem is that completing tax obligations can require:

* Complicated Coretax workflows
* Repetitive form filling
* Manual data entry
* Understanding unfamiliar terminology
* Managing multiple documents
* Repeating similar processes
* Spending significant amounts of time on administrative work

For individuals and small businesses without dedicated finance resources, this creates a significant compliance burden.

The product should therefore focus on **removing administrative friction**, not merely providing more tax information.

---

# Who SAJAK Is For

## Primary Users

### Individuals and UMKM

SAJAK is designed for taxpayers who have obligations in Coretax but do not want to deal with the system manually.

Typical users include:

* Freelancers
* Digital creators
* Professionals
* Online sellers
* UMKM owners
* Individuals with multiple income sources
* Small businesses without dedicated finance teams

The target audience is digitally active, often searches for answers online when dealing with tax problems, and values convenience over learning the complexity of the tax system itself.

## Secondary Users

### Tax Consultants and KAP

SAJAK can provide a multi-client workflow for tax consultants and accounting firms, allowing them to manage multiple clients and automate repetitive filing processes.

### Enterprise and HR / Finance Teams

SAJAK can automate repetitive tax workflows such as mass PPh 21 filing for organizations with larger employee populations.

---

# What SAJAK Actually Does

SAJAK consists of several connected capabilities.

## 1. Document Intelligence

Users upload tax-related documents such as:

* Invoices
* Bukti potong
* Transaction reports
* Salary documents
* E-faktur
* Bank statements

The system processes these documents using AI and OCR to extract relevant information automatically.

The goal is to reduce manual data entry and human error.

---

## 2. AI Validation

Extracted information is processed and validated before being used for filing.

SAJAK uses AI reasoning and a tax knowledge layer to help validate the information before the agent performs the filing process.

The system is intended to combine document understanding with tax-specific reasoning rather than blindly transferring extracted information into forms.

---

## 3. Autonomous Coretax Filing

This is the defining capability of SAJAK.

An agent navigates Coretax through browser automation and performs the necessary filing workflow.

The system can:

* Open the relevant Coretax workflow
* Navigate through forms
* Populate information
* Validate inputs
* Execute repetitive filing actions
* Prepare the submission

The user does not need to manually operate Coretax throughout the process.

---

## 4. Review and Audit Trail

SAJAK should not behave like a black-box automation system.

Users should be able to see what the agent is doing.

The platform records filing activity through an audit trail so users can track, review, and understand the actions performed by the agent.

This is an important part of the trust model:

> **Trust through visibility, not promises.**

The user should be able to monitor the agent's work before confirming submission.

---

# The Core Experience

The entire product can be understood through three actions:

## Upload

Users provide the documents SAJAK needs.

## Review

SAJAK processes the documents, prepares the filing, and shows what the agent has done.

## Submit

The user reviews the result and proceeds with submission.

The interface should make this workflow immediately understandable.

Avoid introducing unnecessary steps.

---

# Why SAJAK Is Different

SAJAK should not compete as another source of tax information.

Its differentiation is **execution**.

Traditional approach:

**Understand → Open Coretax → Find the form → Enter data → Repeat → Submit**

SAJAK:

**Upload → SAJAK works → Review → Submit**

The product's strongest differentiator is that the agent performs the operational work inside Coretax instead of merely explaining how the user can do it themselves.

---

# Product Capabilities

The core product capabilities are:

### Document Intelligence

Automatically read, extract, and validate information from tax documents.

### Autonomous Filing Agent

Navigate and complete Coretax workflows through browser automation.

### Audit Trail

Provide transparent visibility into every important action performed by the agent.

### Bulk Processing

Support repetitive or high-volume filing workflows.

### Tax Reasoning and Validation

Use tax-specific knowledge and reasoning to validate information before filing.

### Real-Time Monitoring

Allow users to observe the agent's progress rather than waiting blindly for a final result.

These capabilities are designed around one outcome:

**Make tax compliance faster, easier, and less repetitive.**

---

# Value Proposition

SAJAK provides value through:

### Convenience

Users do not have to manually operate Coretax for every filing.

### Time Savings

The automation is designed to reduce repetitive administrative work and can save approximately 2–4 hours per SPT according to the product's business case assumptions.

### Lower Cost

SAJAK is designed to make tax compliance assistance more accessible than relying entirely on traditional tax consultants for routine filing.

### Scalability

Automation allows the same infrastructure to process significantly more filings without requiring a proportional increase in manual labor.

### Transparency

Users can review the work performed by the agent through the audit trail.

---

# Business Model

SAJAK is designed around multiple customer segments and revenue streams.

## B2C

### Pay-per-filing

* Rp49,000 per annual SPT
* Rp19,000 per periodic SPT

### Unlimited Subscription

* Rp199,000/month

### Additional Analysis

* Rp29,000 per detection / analysis

These models target individuals and UMKM.

## B2B

Potential products include:

### Tax Consultant SaaS

Multi-client dashboard and batch filing for KAP and tax consultants.

### Enterprise PPh 21

Mass filing automation for companies and HR teams.

### White-label KAP

A customized version of the platform operated under a tax firm's own brand.

### Agent & Regulation API

Infrastructure that allows other financial, HR, accounting, and fintech products to access SAJAK's automation and tax knowledge capabilities.

These represent the longer-term platform opportunity.

---

# Product Architecture

At a high level, SAJAK combines:

**Frontend**

React + TailwindCSS + WebSocket

**Backend**

FastAPI + Redis Queue + Temporal + PostgreSQL

**Document Intelligence**

PaddleOCR

**Browser Automation**

Playwright + Chromium

**Agent Layer**

Browser Automation Agent

**Tax Knowledge**

Tax RAG + reasoning layer + pgvector

**AI**

LLM-based reasoning and document understanding

**Infrastructure**

AWS / Kubernetes

This architecture supports the central product loop:

**Documents → Intelligence → Validation → Agent → Coretax → Audit Trail**

---

# Brand Meaning

SAJAK stands for:

**Sahabat Pajak**

The brand should communicate the idea of a capable assistant that takes responsibility for the tedious part of tax compliance.

It should feel approachable without becoming childish.

It should feel technologically advanced without becoming a generic AI product.

It should feel trustworthy without looking like a government portal.

---

# Brand Personality

SAJAK is:

* Capable
* Intelligent
* Reliable
* Practical
* Approachable
* Transparent
* Modern
* Confident

SAJAK is not:

* Bureaucratic
* Corporate
* Overly formal
* Generic
* Robotic
* Fear-driven
* A conventional accounting dashboard

---

# Messaging Principle

The strongest message is not:

> "AI that understands your taxes."

The stronger message is:

> **"AI that actually does the filing."**

SAJAK should communicate the transition from **tax compliance as manual administrative work** to **tax compliance as an automated workflow**.

---

# Recommended Core Messaging

## Primary

**Automated Tax Compliance for Indonesia**

## Product Explanation

**SAJAK is an agentic AI platform that reads your tax documents, prepares your filing, and autonomously works through Coretax so you do not have to handle the repetitive process yourself.**

## Simple Explanation

**Upload your documents, review what SAJAK prepared, and submit when you're ready.**

## Brand Statement

**SAJAK — Sahabat Pajak**

## Supporting Idea

**Stop spending your time figuring out Coretax. Let SAJAK handle the repetitive work.**

---

# Website Communication

The website should demonstrate the product rather than simply describe it.

The most compelling visual story is:

**A document enters SAJAK → AI reads it → information is extracted → the agent starts working → Coretax is completed → the user reviews the activity → filing is ready.**

This sequence should be more prominent than generic feature descriptions.

The website should make users think:

> **"Oh, the AI actually does it."**

rather than:

> **"Oh, this is another chatbot that answers tax questions."**

---

# Important Product Distinction

Do not describe SAJAK primarily as:

* AI tax chatbot
* Tax Q&A assistant
* Tax education platform
* Tax calculator
* Generic AI assistant

These descriptions significantly undersell the product.

The correct conceptual category is:

**Agentic Tax Compliance Automation**

or:

**Autonomous Tax Compliance Platform**

---

# Trust & Compliance

SAJAK operates in a high-trust domain.

The product should emphasize transparency and validation rather than claiming perfect accuracy.

Never claim:

* 100% accurate
* Guaranteed compliance
* Always correct
* Replaces tax professionals
* Eliminates all tax risk

The product should communicate that automation is supported by validation, tax knowledge, monitoring, and human expertise where necessary.

The business case specifically identifies tax experts as validators and emphasizes monitoring Coretax changes because changes to the government platform represent an important operational risk.

---

# The Core Product Philosophy

SAJAK exists because taxpayers should not have to become experts in a complicated administrative system just to fulfill their tax obligations.

The product abstracts away repetitive operational complexity while keeping the user informed and in control.

The ideal experience is:

**The user provides the information.**

**SAJAK understands it.**

**SAJAK performs the repetitive work.**

**The user reviews it.**

**The user remains in control of submission.**

---

# One-Sentence Definition

> **SAJAK is an agentic AI platform that automates Indonesian tax filing by understanding uploaded documents, validating the information, and autonomously completing repetitive Coretax workflows.**

---

# The Product in One Flow

```text
USER
  ↓
UPLOAD TAX DOCUMENTS
  ↓
DOCUMENT INTELLIGENCE
  ↓
AI EXTRACTION & VALIDATION
  ↓
TAX REASONING
  ↓
AUTONOMOUS FILING AGENT
  ↓
CORETAX
  ↓
AUDIT TRAIL
  ↓
USER REVIEW
  ↓
SUBMIT
```

This workflow is the foundation of SAJAK's product experience and should influence the product UI, website storytelling, animations, demonstrations, and copywriting.
