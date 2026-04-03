export type LocData = Record<
  string,
  {
    favouritesHeader: string;
    customHeader: string;
    otherHeader: string;
    noResults: string;
    noFavourites: string;
    noCustoms: string;
    addFav: string;
    removeFav: string;
    addLinkTitle: string;
    addLinkHeader: string;
    addLinkButton: string;
    confirmLinkButton: string;
    cancelButton: string;
    closeModal: string;
    linkAddDisclaimer: {
      main: string;
      form: string;
    };
    linkHeaderPlaceholder: string;
    linkBodyPlaceholder: string;
    linkTextPlaceholder: string;
    linkUrlPlaceholder: string;
    deleteLinkTitle: string;
    deleteLinkHeader: string;
    deleteLinkConfirm: string;
    responsible: string;
    dragHandleAlt: string;
  }
>;
