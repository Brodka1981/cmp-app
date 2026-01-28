export interface ObservabilityCard {
  description: string;
  icon: string;
  id: string;
  name: string;
  title: string;
  buttons: {
    id: string;
    kind: string;
    size: string;
    text: string;
  }[];
}
