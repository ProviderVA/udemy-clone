import { courses } from "../data/courses";
import "./CourseList.css";

function CourseList() {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="star full">
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="star half">
          ★
        </span>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="star empty">
          ★
        </span>
      );
    }

    return stars;
  };

  return (
    <section className="course-list">
      <div className="course-list-container">
        <h2 className="course-list-title">A broad selection of courses</h2>
        <p className="course-list-subtitle">
          Choose from over 220,000 online video courses with new additions
          published every month
        </p>

        <div className="courses-grid">
          {courses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-image-wrapper">
                <img
                  src={course.image}
                  alt={course.title}
                  className="course-image"
                />
              </div>
              <div className="course-info">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-instructor">{course.instructor}</p>
                <div className="course-rating">
                  <span className="rating-number">{course.rating}</span>
                  <div className="rating-stars">
                    {renderStars(course.rating)}
                  </div>
                  <span className="rating-count">({course.students})</span>
                </div>
                <div className="course-footer">
                  <span className="course-price">{course.price}</span>
                  {course.badge && (
                    <span
                      className={`course-badge ${course.badge
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace("&", "")}`}
                    >
                      {course.badge}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CourseList;
