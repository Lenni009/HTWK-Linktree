export interface Card {
  header: string;
  body: string;
}

interface Link {
  link: string;
  text: string;
}

export interface Website extends Card {
  links: Link[];
}
