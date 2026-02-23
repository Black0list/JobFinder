export interface Favorite {
  id?: string;
  userId: number;
  offerId: number;
  title: string;
  company: string;
  location: string;
  url: string;
  dateAdded: Date;
}
