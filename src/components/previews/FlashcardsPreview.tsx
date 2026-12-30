const ratings = ['Again', 'Hard', 'Good', 'Easy']

/** A study card in front of the notes it came from. It flips over, the ratings light up, and "Good" pulses. */
export default function FlashcardsPreview() {
  return (
    <div className="study">
      <div className="study-desk">
        <div className="study-source study-note" />
        <div className="study-source study-slide" />

        <div className="study-card">
          <div className="study-face">
            <span className="study-pill">1 / 12</span>
            <p className="study-question">What is a closure?</p>
            <p className="study-hint">Hover to flip</p>
          </div>

          <div className="study-face study-back">
            <p className="study-answer">A function that remembers the variables around it.</p>
            <div className="study-ratings">
              {ratings.map((rating) => (
                <span key={rating} data-label={rating} className={`study-pill study-rating study-${rating.toLowerCase()}`}>
                  {rating}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
