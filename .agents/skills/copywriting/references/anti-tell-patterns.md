# Anti-AI-Tell Patterns — Quick Reference

Source: [blader/humanizer](https://github.com/blader/humanizer) — 25 patterns organized by category.

---

## Category A: "Not X but Y" Constructions

| # | Pattern | AI Example | Human Rewrite |
|---|---------|------------|---------------|
| 1 | Not-only-but-also | "Not only fast, but also reliable" | "Fast. Reliable under load." |
| 2 | Not-just-but | "Not just a tool — a platform" | "A platform. Built for teams shipping daily." |
| 3 | More-than-a | "More than a developer" | "I build production ML systems." |

**Rule:** Lead with the positive claim. Never frame by negation.

---

## Category B: One-Line Paragraph Closers

| # | Pattern | AI Example | Human Rewrite |
|---|---------|------------|---------------|
| 4 | Orphan closer | "The future starts now." | (Delete. Let previous sentence land.) |
| 5 | Inspirational closer | "Your journey begins here." | (Delete.) |

**Rule:** No single-sentence paragraph at section end unless it carries new information.

---

## Category C: Staged Run-Ups (Throat-Clearing)

| # | Pattern | AI Example | Human Rewrite |
|---|---------|------------|---------------|
| 6 | "In today's… world" | "In today's fast-paced digital world…" | "Last week our API hit 500ms P99." |
| 7 | "In the rapidly evolving…" | "In the rapidly evolving AI landscape…" | "GPT-4 dropped. Our evals broke." |
| 8 | "As technology advances…" | "As technology advances at breakneck speed…" | "We shipped v2 in 3 weeks." |
| 9 | "With the rise of…" | "With the rise of LLMs…" | "LLMs changed how we build search." |

**Rule:** Start *in media res* — with a specific event, metric, or problem.

---

## Category D: Forced Triads / Rule of Three

| # | Pattern | AI Example | Human Rewrite |
|---|---------|------------|---------------|
| 10 | Adjective triad | "Fast, secure, and scalable" | "Fast. Secure. Handles 10k RPS." |
| 11 | Verb triad | "Design, build, deploy" | "Design. Build. Ship. Monitor." |
| 12 | Noun triad | "Developers, engineers, and architects" | "Engineers. The ones writing code." |

**Rule:** Use 2, 4, or uneven counts. Asymmetry signals human judgment.

---

## Category E: Inflation Vocabulary (25 words)

| AI Word | Human Replacement | Note |
|---------|-------------------|------|
| leverage | use | Always |
| utilize | use | Always |
| facilitate | help / run | Context-dependent |
| orchestrate | run / coordinate | Unless actual orchestration (Airflow, etc.) |
| seamless | (cut) | Show the seams: "3 config flags" |
| holistic | (cut) | Be specific: "covers auth + billing + infra" |
| robust | (cut) | Say what it survives: "handles 10x traffic" |
| innovative | new / different | |
| transformative | changed X to Y | |
| paradigm shift | (cut) | |
| game-changer | (cut) | |
| unlock | enable / let | |
| empower | let | |
| drive | cause / create | |
| deliver | ship / give | |
| enable | let | |
| optimize | improve / speed up | |
| streamline | simplify | |
| revolutionize | change | |
| elevate | improve | |
| amplify | increase | |
| harness | use | |
| unlock | (cut) | Duplicate entry — emphasized |

**Rule:** Search/replace pass on every draft. Zero tolerance.

---

## Category F: Chatbot Residue (16 patterns)

| # | Pattern | AI Example | Human Rewrite |
|---|---------|------------|---------------|
| 13 | Hedging | "can help improve" | "improves" / "cuts 40%" |
| 14 | False consensus | "We all know debugging is hard" | "Most engineers I talk to hate debugging" |
| 15 | Corporate passive | "Solutions were delivered" | "We shipped the API" |
| 16 | Over-signposting | "First, we analyze. Then, we build. Finally, we deploy." | "We analyze. Build. Deploy." |
| 17 | Perfect parallelism | "Build fast. Ship often. Learn always." | "Build fast. Ship often. Break things. Learn." |
| 18 | Generic "you" | "You'll love how simple this is" | "Here's the config. 3 lines." |
| 19 | Empty intensifiers | "truly revolutionary" | "revolutionary" → (cut) |
| 20 | Meta-commentary | "This section covers pricing" | "Pricing: $X/mo. Includes Y." |
| 21 | Apologetic tone | "Sorry for the long read" | (Cut. Respect reader's time.) |
| 22 | Fake humility | "I'm no expert but…" | "Here's what worked for us:" |
| 23 | Listicle framing | "5 ways to optimize RAG" | "What cut our RAG latency 60%:" |
| 24 | CTA stacking | "Sign up! Try free! Book demo!" | One CTA: "Try the playground" |
| 25 | Testimonial speak | "\"Game changer!\" — John" | "\"Cut inference cost 40%.\" — John, Staff Eng" |
| 26 | Feature→benefit formula | "Auto-scaling so you save money" | "Auto-scaling → 60% lower cloud bill" |
| 27 | Buzzword bingo | "AI-powered, cloud-native, enterprise-grade" | "Runs on Modal. vLLM backend. SOC2." |
| 28 | Vague quantifiers | "significantly faster" | "2.3x faster (P99: 120ms → 52ms)" |
| 29 | Future tense fluff | "will enable teams to" | "enables teams to" / "lets teams" |

---

## Scan Checklist (Copy-Paste into PR Description)

```
## Anti-Tell Scan
- [ ] 1. Not-only-but-also
- [ ] 2. Not-just-but
- [ ] 3. More-than-a
- [ ] 4. Orphan closer
- [ ] 5. Inspirational closer
- [ ] 6. "In today's… world"
- [ ] 7. "In the rapidly evolving…"
- [ ] 8. "As technology advances…"
- [ ] 9. "With the rise of…"
- [ ] 10. Adjective triad
- [ ] 11. Verb triad
- [ ] 12. Noun triad
- [ ] 13. leverage → use
- [ ] 14. utilize → use
- [ ] 15. facilitate → help/run
- [ ] 16. orchestrate → run/coordinate
- [ ] 17. seamless → (cut)
- [ ] 18. holistic → (cut)
- [ ] 19. robust → (cut)
- [ ] 20. innovative → new/different
- [ ] 21. transformative → changed X to Y
- [ ] 22. paradigm shift → (cut)
- [ ] 23. game-changer → (cut)
- [ ] 24. unlock → enable/let
- [ ] 25. empower → let
- [ ] 26. drive → cause/create
- [ ] 27. deliver → ship/give
- [ ] 28. enable → let
- [ ] 29. optimize → improve/speed up
- [ ] 30. streamline → simplify
- [ ] 31. revolutionize → change
- [ ] 32. elevate → improve
- [ ] 33. amplify → increase
- [ ] 34. harness → use
- [ ] 35. Hedging (can help, may, tends to)
- [ ] 36. False consensus (we all know, as developers know)
- [ ] 37. Corporate passive (was decided, were delivered)
- [ ] 38. Over-signposting (First… Second… Finally…)
- [ ] 39. Perfect parallelism
- [ ] 40. Generic "you" (You'll love, You can expect)
- [ ] 41. Empty intensifiers (truly, really, actually)
- [ ] 42. Meta-commentary (This section covers, In this guide)
- [ ] 43. Apologetic tone (Sorry, Quick note)
- [ ] 44. Fake humility (I'm no expert, Just my two cents)
- [ ] 45. Listicle framing (5 ways, Top 3, 10 tips)
- [ ] 46. CTA stacking (multiple CTAs in one view)
- [ ] 47. Testimonial speak ("Game changer!" — Name)
- [ ] 48. Feature→benefit formula (X so you can Y)
- [ ] 49. Buzzword bingo (AI-powered, cloud-native, enterprise-grade)
- [ ] 50. Vague quantifiers (significantly, substantially, dramatically)
- [ ] 51. Future tense fluff (will enable, will transform)
```

---

## Automation Idea (Future)

```bash
# grep-based quick scan
rg -i "not only.*but also|not just.*but|in today's|rapidly evolving|leverage|utilize|seamless|holistic|robust|innovative|transformative|paradigm|game.changer|unlock|empower|drive|deliver|enable|optimize|streamline|revolutionize|elevate|amplify|harness|can help|may improve|we all know|as developers know|was decided|were delivered|first.*second.*finally|truly|really|actually|this section|this guide|sorry for|quick note|i'm no expert|just my two cents|5 ways|top 3|sign up.*try free|game changer|so you can|ai.powered|cloud.native|enterprise.grade|significantly|substantially|dramatically|will enable|will transform" --type md --type astro --type tsx
```

Run before merging any copy changes.