import { useState } from "react";

interface StarRatingProps {
    rating: number;
    onRatingChange?: (rating: number) => void;
    size?: "small" | "medium" | "large";
}

export const StarRating = ({
    rating,
    onRatingChange,
    size = "medium"
}: StarRatingProps) => {
    const [hoverRating, setHoverRating] = useState(0);

    const sizeClasses = {
        small: "text-xl",
        medium: "text-2xl",
        large: "text-3xl"
    };

    const isInteractive = !!onRatingChange;

    const handleClick = (selectedRating: number) => {
        if (isInteractive && onRatingChange) {
            onRatingChange(selectedRating);
        }
    };

    return (
        <div className={`flex ${sizeClasses[size]}`}>
            {[1, 2, 3, 4, 5].map((star) => {
                const isFilled = star <= (hoverRating || rating);
                const isActive = isInteractive ? "cursor-pointer" : "pointer-events-none";

                return (
                    <span
                        key={star}
                        className={`transition-colors duration-200 ${isActive} ${isFilled ? "text-yellow-400" : "text-gray-300"
                            }`}
                        onMouseEnter={() => isInteractive && setHoverRating(star)}
                        onMouseLeave={() => isInteractive && setHoverRating(0)}
                        onClick={() => handleClick(star)}
                        aria-label={`Оценить на ${star} звезд${star > 1 ? "ы" : "а"}`}
                    >
                        ★
                    </span>
                );
            })}
        </div>
    );
};