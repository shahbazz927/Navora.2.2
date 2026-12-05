export interface HumanMentor {
  name: string;
  role: string;
  credentials: string;
  focus: string;
  languages: string;
  format: string;
}

export const HUMAN_MENTORS: HumanMentor[] = [
  {
    name: "Shahbaz",
    role: "Career & Management Counsellor",
    credentials: "BBA, MBA (Osmania University)",
    focus: "Business, Finance, BBA/MBA & Stream Selection",
    languages: "English, Hindi",
    format: "1-on-1 Video Call · 15 min free",
  },
  {
    name: "Azhar",
    role: "Finance & Higher Education Advisor",
    credentials: "BBA (Osmania University), MS Business Finance (Riga Technical University, Latvia)",
    focus: "Finance Careers, European Study-Abroad Planning, College ROI & PG Pathways",
    languages: "English, Hindi",
    format: "1-on-1 Video Call · 15 min free",
  },
];
