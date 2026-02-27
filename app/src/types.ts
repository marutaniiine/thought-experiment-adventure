export interface Choice {
  id: string;
  text: string;
  philosopherComment: string;
  philosopher: string;
  worldPercent: number;
  crueltyScore: number;
}

export interface Experiment {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  categoryEn: string;
  choices: Choice[];
}

export interface UserChoice {
  experimentId: number;
  choiceId: string;
  crueltyScore: number;
}
