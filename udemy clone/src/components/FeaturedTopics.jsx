import { categories } from "../data/categories";
import "./FeaturedTopics.css";

function FeaturedTopics() {
  return (
    <section className="featured-topics">
      <div className="featured-topics-container">
        <h2 className="featured-topics-title">
          Learn essential career and life skills
        </h2>
        <p className="featured-topics-subtitle">
          Udemy helps you build in-demand skills fast and advance your career in
          a changing job market.
        </p>

        <div className="topics-grid">
          {categories.map((category) => (
            <div key={category.id} className="topic-category">
              <h3 className="topic-category-title">{category.name}</h3>
              <ul className="topic-list">
                {category.topics.slice(0, 6).map((topic, index) => (
                  <li key={index} className="topic-item">
                    <a href="#" className="topic-link">
                      {topic}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedTopics;
