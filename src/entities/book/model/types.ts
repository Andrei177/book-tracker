export type Book = {
  bookId: string;
  title: string;
  description: string;
  imgUrl: string;
  authorName: string;
  avgRating: number | null;
  totalRatings: number;
};

export type UserBook = {
  id?: string;
  userEmail: string;
  bookId: string;
  bookDetails: Book;
  status: "reading" | "completed";
  userRating: number;
};
