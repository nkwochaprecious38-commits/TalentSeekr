import { generateCandidates } from "./seed-gen.js";
import type { Candidate } from "./types";
let cache: Candidate[] | null = null;
export const seedCandidates = (): Candidate[] => (cache ??= generateCandidates(96) as Candidate[]);
