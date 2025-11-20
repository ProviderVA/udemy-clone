import "./Banner.css";

function Banner() {
  return (
    <div className="promo-banner">
      <div className="banner-content">
        <span className="banner-text">
          <strong>New-learner offer</strong> | Courses from £259.99. Click
          button to see savings.
        </span>
        <span className="banner-timer">Ends in 5h 56m 33s.</span>
      </div>
      <button className="banner-button">Click to redeem</button>
    </div>
  );
}

export default Banner;
