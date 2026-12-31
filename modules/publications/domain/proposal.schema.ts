import { z } from "zod";

const card = z.object({ icon: z.string(), title: z.string(), text: z.string() });

const resultSchema = z.object({ metric: z.string(), value: z.number(), baseline: z.number().optional() });

const paperSchema = z.object({
  authors: z.string(),
  year: z.number(),
  title: z.string(),
  venue: z.string(),
  doi: z.string(),
  gives: z.string(),
});

/** An idea at proposal stage: what it asks, how it would be studied and its picture. */
export const proposalSchema = z.object({
  id: z.string(),
  stage: z.number().int(),
  icon: z.string(),
  title: z.string(),
  summary: z.string(),
  tags: z.array(z.string()),
  study: z.object({
    question: z.string(),
    why: z.string(),
    objectives: z.array(z.string()),
    method: z.array(card),
    data: z.array(card),
    metrics: z.array(z.object({ name: z.string(), text: z.string() })),
    /** Real numbers only, in percent. */
    results: z.array(resultSchema),
    risks: z.array(z.string()),
  }),
  visual: z.object({
    image: z.string(),
    inputs: z.array(z.object({ icon: z.string(), title: z.string() })).min(1),
    engine: z.string(),
    signals: z.array(z.string()),
    reasoner: z.string(),
    output: z.string(),
    comparisons: z.array(z.string()),
    papers: z.array(paperSchema),
  }),
});

export type Proposal = z.infer<typeof proposalSchema>;
export type Result = z.infer<typeof resultSchema>;
