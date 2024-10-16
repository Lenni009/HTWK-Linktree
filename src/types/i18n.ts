export interface LocData {
  [lang: string]: {
    favouritesHeader: string;
    customHeader: string;
    otherHeader: string;
    noResults: string;
    noFavourites: string;
    noCustoms: string;
    addFav: string;
    removeFav: string;
    addLinkHeader: string;
    addLinkButton: string;
    confirmLinkButton: string;
    cancelLinkButton: string;
    linkAddDisclaimer: {
      main: string;
      form: string;
    };
    linkHeaderPlaceholder: string;
    linkBodyPlaceholder: string;
    linkTextPlaceholder: string;
    linkUrlPlaceholder: string;
  };
}
