import { GUEST_REVIEWS } from '../data/reviews';
import { StarIcon } from './Icons';

export function ReviewsSection() {
  return (
    <section className="reviews-section" id="reviews">
      <div className="wrap">
        <div className="reviews-header">
          <div>
            <div className="kicker">Traveller stories</div>
            <h2>Why guests travel with ASILI</h2>
          </div>

          <div className="reviews-summary-pill">
            <span className="reviews-stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </span>
            <span>Trusted by travellers from across the globe</span>
          </div>
        </div>

        <div className="reviews-grid">
          {GUEST_REVIEWS.map((rev) => (
            <article className="review-card" key={rev.id}>
              <div className="review-card-top">
                <span className="reviews-stars" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </span>
                <span className="review-trip">{rev.trip}</span>
              </div>
              <p className="review-quote">“{rev.quote}”</p>
              <div className="review-author">
                <strong>{rev.author}</strong>
                <span>{rev.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
