export type Candidate = {
  id: string; full_name: string; title: string; headline: string; company: string; city: string; country: string; location: string;
  seniority: string; years_experience: number; skills: string[]; industries: string[]; education: string; summary: string;
  linkedin_url: string; email: string; phone: string; signals: { github?: boolean; publications?: boolean; speaker?: boolean; open_to_work?: boolean }; source: string;
};
export type Filters = { titles: string[]; locations: string[]; skills: string[]; industries: string[]; seniority: string | null; minYears: number | null; keywords: string[] };
export type Scored = Omit<Candidate, "email" | "phone"> & { score: number; fit: "Potential Fit" | "Good Match" | "Not a Match"; reasons: string[] };
export type SearchResponse = { filters: Filters; parsedBy: "gemini" | "rules"; total: number; results: Scored[]; insights: Insights; dataSource: "database" | "sample" };
export type Insights = { locations: [string, number][]; skills: [string, number][]; avgTenure: number; seniority: [string, number][] };
