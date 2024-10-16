export interface Card {
  header: string;
  body: string;
  id: string;
}

export interface Link {
  link: string;
  text: string;
}

export interface Website extends Card {
  links: Link[];
}
