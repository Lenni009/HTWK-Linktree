interface Link {
  text: string;
  link: string;
}

export interface Card {
  header: string;
  body: string;
  links: Link[];
}
