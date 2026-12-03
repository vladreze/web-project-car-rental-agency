import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import useCar from "../hooks/useCar";
import Loader from "../components/UI/Loader";
import ErrorMessage from "../components/UI/ErrorMessage";
import styles from "../styles/CarDetailsPage.module.css";

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function today() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export default function CarDetailsPage() {
  const { carId } = useParams();
  const { data: car, loading, error, retry } = useCar(carId);
  const [pickupDate, setPickupDate] = useState("");
  const [bookingName, setBookingName] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("velore-profile") || "null")?.name || ""
      );
    } catch {
      return "";
    }
  });
  const [bookingMessage, setBookingMessage] = useState("");
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState("5");
  const [reviewMessage, setReviewMessage] = useState("");
  const [refresh, setRefresh] = useState(0);

  const bookingsKey = `velore-bookings-${carId}`;
  const reviewsKey = `velore-reviews-${carId}`;
  const bookings = useMemo(
    () => readStoredArray(bookingsKey),
    [bookingsKey, refresh],
  );
  const reviews = useMemo(
    () =>
      [...(car?.reviews || []), ...readStoredArray(reviewsKey)].sort((a, b) =>
        b.date.localeCompare(a.date),
      ),
    [car, reviewsKey, refresh],
  );
  const unavailableDates = useMemo(
    () => [
      ...new Set([
        ...(car?.bookedDates || []),
        ...bookings.map((booking) => booking.date),
      ]),
    ],
    [bookings, car],
  );
  const upcomingUnavailableDates = unavailableDates
    .filter((date) => date >= today())
    .sort();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error.message} onRetry={retry} />;

  const handleBooking = (event) => {
    event.preventDefault();
    if (unavailableDates.includes(pickupDate)) {
      setBookingMessage(
        "This date is already booked. Please choose another date.",
      );
      return;
    }

    const next = [
      ...bookings,
      {
        id: `${carId}-${Date.now()}`,
        date: pickupDate,
        customer: bookingName.trim(),
      },
    ];
    try {
      localStorage.setItem(bookingsKey, JSON.stringify(next));
      setRefresh((value) => value + 1);
      setBookingMessage(`Booking request saved for ${pickupDate}.`);
      setPickupDate("");
    } catch {
      setBookingMessage(
        "The booking could not be saved in this browser. Please check browser storage settings.",
      );
    }
  };

  const handleReview = (event) => {
    event.preventDefault();
    const nextReview = {
      id: `${carId}-review-${Date.now()}`,
      author: reviewName.trim(),
      date: today(),
      rating: Number(reviewRating),
      text: reviewText.trim(),
    };
    try {
      const savedReviews = readStoredArray(reviewsKey);
      localStorage.setItem(
        reviewsKey,
        JSON.stringify([...savedReviews, nextReview]),
      );
      setRefresh((value) => value + 1);
      setReviewName("");
      setReviewText("");
      setReviewRating("5");
      setReviewMessage("Your review has been saved.");
    } catch {
      setReviewMessage(
        "The review could not be saved in this browser. Please check browser storage settings.",
      );
    }
  };

  return (
    <section className={styles.page}>
      <Link className={styles.back} to="/">
        ← Back to cars
      </Link>
      <header className={styles.heading}>
        <div>
          <p className={styles.category}>{car.category}</p>
          <h1>{car.name}</h1>
        </div>
        <p className={styles.price}>
          From <strong>${car.pricePerDay}</strong> / day
        </p>
      </header>

      <div className={styles.details}>
        <img className={styles.image} src={car.image} alt={car.name} />
        <aside className={styles.info}>
          <h2>Vehicle details</h2>
          <p className={styles.description}>{car.description}</p>
          <dl className={styles.specs}>
            <dt>Transmission</dt>
            <dd>{car.transmission}</dd>
            <dt>Seats</dt>
            <dd>{car.seats} passengers</dd>
            <dt>Fuel type</dt>
            <dd>{car.fuelType}</dd>
            <dt>Mileage</dt>
            <dd>{car.mileage}</dd>
          </dl>

          <section
            className={styles.availability}
            aria-labelledby="availability-title"
          >
            <h3 id="availability-title">Availability</h3>
            {upcomingUnavailableDates.length ? (
              <>
                <p>Unavailable dates:</p>
                <ul>
                  {upcomingUnavailableDates.map((date) => (
                    <li key={date}>{date}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p>No upcoming bookings. Choose a date to reserve this car.</p>
            )}
          </section>

          <form className={styles.booking} onSubmit={handleBooking}>
            <label htmlFor="booking-name">Your name</label>
            <input
              id="booking-name"
              autoComplete="name"
              value={bookingName}
              onChange={(event) => setBookingName(event.target.value)}
              required
            />
            <label htmlFor="pickup-date">Choose your pickup date</label>
            <input
              id="pickup-date"
              type="date"
              min={today()}
              value={pickupDate}
              onChange={(event) => setPickupDate(event.target.value)}
              required
            />
            <button type="submit">Request booking</button>
            {bookingMessage && (
              <p className={styles.formMessage} role="status">
                {bookingMessage}
              </p>
            )}
          </form>
        </aside>
      </div>

      <section className={styles.reviewList}>
        <h2>Reviews</h2>
        {reviews.length ? (
          reviews.map((review) => (
            <article className={styles.reviewItem} key={review.id}>
              <header>
                <strong>{review.author}</strong>
                <time dateTime={review.date}>{review.date}</time>
              </header>
              <p
                className={styles.stars}
                aria-label={`${review.rating} out of 5 stars`}
              >
                {"★".repeat(review.rating || 5)}
                {"☆".repeat(5 - (review.rating || 5))}
              </p>
              <p>{review.text}</p>
            </article>
          ))
        ) : (
          <p>No reviews yet. Be the first to share your experience.</p>
        )}
      </section>

      <form className={styles.review} onSubmit={handleReview}>
        <h2>Leave a review</h2>
        <p>Tell us about your rental experience.</p>
        <label htmlFor="review-name">Your name</label>
        <input
          id="review-name"
          autoComplete="name"
          value={reviewName}
          onChange={(event) => setReviewName(event.target.value)}
          required
        />
        <label htmlFor="review-rating">Rating</label>
        <select
          id="review-rating"
          value={reviewRating}
          onChange={(event) => setReviewRating(event.target.value)}
        >
          {[5, 4, 3, 2, 1].map((rating) => (
            <option key={rating} value={rating}>
              {rating} stars
            </option>
          ))}
        </select>
        <label htmlFor="review-text">Your review</label>
        <textarea
          id="review-text"
          value={reviewText}
          onChange={(event) => setReviewText(event.target.value)}
          placeholder="Write your review here..."
          rows="5"
          required
          minLength="5"
        />
        <button type="submit">Submit review</button>
        {reviewMessage && (
          <p className={styles.formMessage} role="status">
            {reviewMessage}
          </p>
        )}
      </form>
    </section>
  );
}
