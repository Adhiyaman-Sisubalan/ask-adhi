# ask-adhi — Project Guide for Claude Code

## What this project is
ask-adhi is a personal Q&A portfolio site (adhiyaman-sisubalan.com) that lets visitors
ask questions about Adhi and get answers grounded in his actual background — resume,
projects, experience — via a RAG pipeline over a knowledge base, answered by an LLM
in his voice.

## Stack
- **Framework:** Next.js 15 (App Router)
- **LLM:** Claude Haiku (via Anthropic API)
- **Embeddings:** Voyage AI
- **Vector store:** Supabase (pgvector)
- **Logging:** Supabase (Q&A interactions logged for review/analytics)
- **Hosting:** Vercel (adjust if different)
- **Styling/UI:** includes custom pixel-art character animations, mobile-responsive UX

## Architecture (typical request flow)
1. User submits a question via the chat UI
2. Question is embedded via Voyage AI
3. Embedding is used to query Supabase pgvector for relevant context chunks
4. Retrieved context + question is sent to Claude Haiku with a system prompt
   (persona, tone, off-topic handling, confidentiality rules)
5. Response streamed/returned to UI
6. Q&A pair logged to Supabase for later review

> Adjust this section if the actual flow differs — e.g. if there's a caching layer,
> reranking step, or different chunking strategy.

## Conventions
- **Indentation:** tabs, not spaces
- **Language:** TypeScript throughout (adjust if any JS remains)
- Prefer editing existing files/patterns over introducing new libraries or
  architectural patterns without discussion
- Keep commits/changes scoped — this is a personal project iterated on solo,
  favor small reviewable diffs over large rewrites

## SEO & discoverability
- Sitemap and JSON-LD structured data are already set up — don't regenerate
  from scratch, extend carefully
- Google Search Console is connected — changes to metadata/sitemap can affect
  indexing, flag before large changes
- `robots.txt` intentionally allows all crawlers including AI crawlers/answer
  engines (changed July 2026 for discoverability) — `public/llms.txt` exists
  for the same reason; preserve both unless explicitly told to change them

## Guardrails (things to be careful with)
- The system prompt governing the assistant's persona has been deliberately
  hardened (off-topic handling, confidentiality boundaries, dynamic date
  injection) — treat changes to it as high-impact, confirm intent before editing
- This is a portfolio project tied to Adhi's PR application narrative —
  correctness and professionalism of the content the assistant surfaces matters
  more than in a typical side project
- Be cautious with anything touching API keys/credentials (Anthropic, Voyage,
  Supabase) — never hardcode or log secrets

## Known gotchas / history
- Prompt caching has been attempted before — check existing implementation
  before adding a new caching approach
- Nutrition/dish-data-style fuzzy matching patterns exist in sibling projects
  (HawkerAI) if similar matching logic is ever needed here

## When making changes
- Ask before large refactors or dependency changes
- Prefer incremental, milestone-based changes over big-bang rewrites
- If unsure about a convention not covered here, ask rather than assume
