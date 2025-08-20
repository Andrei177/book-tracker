import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  limit,
  startAfter,
  updateDoc,
  runTransaction,
  addDoc,
  Query,
  QueryDocumentSnapshot,
} from "firebase/firestore";
import { FirebaseError } from "firebase/app";
import { db } from "@/shared";
import type { Book, UserBook } from "../model/types";

type BookDocData = Omit<Book, "bookId">;

interface UserBookDocData extends Omit<UserBook, "id" | "bookDetails"> {
  createdAt: Date;
  updatedAt: Date;
}

export const fetchBooks = async (
  itemsPerPage: number,
  lastVisibleDoc?: QueryDocumentSnapshot<BookDocData> | null
) => {
  try {
    const booksRef = collection(db, "books");
    let q: Query<BookDocData>;

    if (lastVisibleDoc) {
      q = query(
        booksRef,
        startAfter(lastVisibleDoc),
        limit(itemsPerPage)
      ) as Query<BookDocData>;
    } else {
      q = query(booksRef, limit(itemsPerPage)) as Query<BookDocData>;
    }

    const querySnapshot = await getDocs(q);
    const books: Book[] = [];

    querySnapshot.forEach((doc) => {
      books.push({
        bookId: doc.id,
        ...doc.data(),
      });
    });

    return {
      books,
      lastVisible: querySnapshot.docs[querySnapshot.docs.length - 1] || null,
    };
  } catch (err) {
    if (err instanceof FirebaseError) {
      throw new Error(`❌Ошибка загрузки книг: ${err.message}`);
    } else {
      throw new Error("❌Непредвиденная ошибка при загрузке книг");
    }
  }
};

export const fetchBookById = async (bookId: string) => {
  try {
    const bookRef = doc(db, "books", bookId);
    const bookSnap = await getDoc(bookRef);

    if (!bookSnap.exists()) {
      throw new Error("❌Книга не найдена");
    }

    const data = bookSnap.data() as BookDocData;
    return {
      bookId: bookSnap.id,
      ...data,
    };
  } catch (err) {
    if (err instanceof FirebaseError) {
      throw new Error(`❌Ошибка загрузки книги: ${err.message}`);
    } else if (err instanceof Error) {
      throw err;
    } else {
      throw new Error("❌Непредвиденная ошибка при загрузке книги");
    }
  }
};

export const rateBook = async (
  bookId: string,
  userEmail: string,
  rating: number
) => {
  try {
    const userBooksRef = collection(db, "userBooks");
    const q = query(
      userBooksRef,
      where("bookId", "==", bookId),
      where("userEmail", "==", userEmail)
    );

    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
      throw new Error("❌Книга не найдена в вашей коллекции");
    }

    const userBookDoc = querySnapshot.docs[0];
    await updateDoc(userBookDoc.ref, {
      userRating: rating,
      updatedAt: new Date(),
    });

    let newAvg = 0;
    let totalRates = 0;

    await runTransaction(db, async (transaction) => {
      const bookRef = doc(db, "books", bookId);
      const bookSnap = await transaction.get(bookRef);

      if (!bookSnap.exists()) {
        throw new Error("❌Книга не найдена");
      }

      const bookData = bookSnap.data() as BookDocData;
      const currentAvg = bookData.avgRating || 0;
      totalRates = bookData.totalRatings || 0;

      newAvg = (currentAvg * totalRates + rating) / (totalRates + 1);

      // if (isUpdate) {
      //   newTotal = totalRates;
      //   newAvg = (currentAvg * totalRates - oldRating + rating) / totalRates;
      // } else {
      //   newTotal = totalRates + 1;
      //   newAvg = (currentAvg * totalRates + rating) / newTotal;
      // }

      transaction.update(bookRef, {
        avgRating: Number(newAvg.toFixed(1)),
        totalRatings: totalRates + 1,
      });
    });
    return {
      avgRating: Number(newAvg.toFixed(1)),
      totalRatings: totalRates + 1,
    };
  } catch (err) {
    if (err instanceof FirebaseError) {
      throw new Error(`❌Ошибка оценки книги: ${err.message}`);
    } else if (err instanceof Error) {
      throw err;
    } else {
      throw new Error("❌Непредвиденная ошибка при оценке книги");
    }
  }
};

export const removeRate = async (bookId: string, ratingForRemove: number) => {
  const bookRef = doc(db, "books", bookId);
  const bookSnap = await getDoc(bookRef);
  const bookData = bookSnap.data() as BookDocData;

  const newAvg =
    (Math.floor(bookData.avgRating * bookData.totalRatings) - ratingForRemove) /
      (bookData.totalRatings - 1) || 0;

  updateDoc(bookRef, {
    avgRating: Number(newAvg.toFixed(1)),
    totalRatings: bookData.totalRatings - 1,
  });

  return {
    avgRating: Number(newAvg.toFixed(1)),
    totalRatings: bookData.totalRatings - 1,
  };
};

export const fetchUserBooks = async (userEmail: string) => {
  try {
    const userBooksRef = collection(db, "userBooks");
    const q = query(userBooksRef, where("userEmail", "==", userEmail));
    const querySnapshot = await getDocs(q);

    const userBooks: UserBook[] = [];
    const bookPromises: Promise<void>[] = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();

      const userBook: UserBook = {
        id: doc.id,
        bookId: data.bookId,
        status: data.status,
        userRating: data.userRating,
        bookDetails: {
          authorName: "",
          avgRating: 0,
          bookId: "",
          description: "",
          title: "",
          imgUrl: "",
          totalRatings: 0,
        },
        userEmail,
      };
      userBooks.push(userBook);

      const promise = (async () => {
        const book = await fetchBookById(userBook.bookId);
        userBook.bookDetails = book;
      })();
      bookPromises.push(promise);
    });

    await Promise.all(bookPromises);

    return userBooks;
  } catch (err) {
    if (err instanceof FirebaseError) {
      throw new Error(`❌Ошибка загрузки ваших книг: ${err.message}`);
    } else if (err instanceof Error) {
      throw err;
    } else {
      throw new Error("❌Непредвиденная ошибка при загрузке ваших книг");
    }
  }
};

export const addBookToUser = async (userEmail: string, bookId: string) => {
  try {
    const userBooksRef = collection(db, "userBooks");

    const q = query(
      userBooksRef,
      where("userEmail", "==", userEmail),
      where("bookId", "==", bookId)
    );

    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      throw new Error("❌Эта книга уже в вашей коллекции");
    }

    const newUserBook: Omit<UserBookDocData, "createdAt" | "updatedAt"> = {
      bookId,
      status: "reading",
      userRating: 0,
      userEmail,
    };

    const responseAddToUser = await addDoc(userBooksRef, {
      ...newUserBook,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return {
      userBookId: responseAddToUser.id,
    };
  } catch (err) {
    if (err instanceof FirebaseError) {
      throw new Error(`❌Ошибка добавления книги: ${err.message}`);
    } else if (err instanceof Error) {
      throw err;
    } else {
      throw new Error("❌Непредвиденная ошибка при добавлении книги");
    }
  }
};

export const updateBookStatus = async (
  userBookId: string,
  status: "reading" | "completed",
  userEmail: string,
  rating: number
) => {
  try {
    const userBookRef = doc(db, "userBooks", userBookId);

    const updateData: Partial<UserBookDocData> = {
      status,
      updatedAt: new Date(),
    };

    if (status === "completed" && rating !== undefined) {
      updateData.userRating = rating;
    }

    await updateDoc(userBookRef, updateData);

    const userBookSnap = await getDoc(userBookRef);
    const userBookData = userBookSnap.data() as UserBookDocData;
    const bookId = userBookData.bookId;

    let newAvgRating = 0;
    let newTotal = 0;

    if (bookId) {
      if (status === "reading") {
        const { avgRating, totalRatings } = await removeRate(bookId, rating);
        newAvgRating = avgRating;
        newTotal = totalRatings;
      } else if (status === "completed" && rating !== undefined) {
        const { avgRating, totalRatings } = await rateBook(
          bookId,
          userEmail,
          rating
        );
        newAvgRating = avgRating;
        newTotal = totalRatings;
      }
    }

    return {
      success: true,
      newAvgRating,
      newTotal,
    };
  } catch (err) {
    if (err instanceof FirebaseError) {
      throw new Error(`❌Ошибка обновления статуса: ${err.message}`);
    } else if (err instanceof Error) {
      throw err;
    } else {
      throw new Error("❌Непредвиденная ошибка при обновлении статуса");
    }
  }
};
