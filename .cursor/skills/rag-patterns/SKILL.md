---
name: rag-patterns
description: RAG systems—chunking, retrieval, citations, evaluation. Use when building retrieval-augmented generation features.
---

# RAG Patterns

## Rules
- Chunk by semantic units; store source IDs
- Cite passages in answers
- Evaluate retrieval + answer faithfulness
- Handle empty retrieval honestly
- Refresh indexes on content change
