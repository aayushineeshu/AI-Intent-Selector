export interface Expression {
  id: string;
  text: string;
}

export interface Reply {
  id: string;
  text: string;
}

export interface Intent {
  id: string;
  name: string;
  description: string;
  trainingData: {
    expressions: { id: string; text: string }[];
  };
  reply: Reply;
}
