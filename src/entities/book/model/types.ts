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
  bookId: string;
  userEmail: string;
  bookDetails: Book;
  status: "reading" | "completed" | "none";
  userRating: number;
  createdAt?: Date;
  updatedAt?: Date;
};
