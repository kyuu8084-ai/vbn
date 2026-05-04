export interface MultipleChoiceQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  level?: string;
}

export interface TrueFalseQuestion {
  question: string;
  correctAnswer: boolean;
}

export interface ShortAnswerQuestion {
  question: string;
  correctAnswer: string;
}

export interface EssayQuestion {
  question: string;
  suggestedAnswer: string;
}

export interface MindMapNode {
  id: string;
  label: string;
  children?: MindMapNode[];
  icon?: string;
  color?: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  content: string;
  keyPoints: string[];
  mindMap: MindMapNode;
  quizzes: {
    multipleChoice: MultipleChoiceQuestion[];
    trueFalse: TrueFalseQuestion[];
    shortAnswer: ShortAnswerQuestion[];
    essay: EssayQuestion[];
  };
  icon?: string;
}

export interface GradeContent {
  grade: number;
  title: string;
  topics: Topic[];
}

export type GradeLevel = 10 | 11 | 12 | 'HSG' | 'THPT';
