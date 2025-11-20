import { categoryNames } from "../data/categories";
import "./Categories.css";

function Categories() {
  return (
    <section className="categories">
      <div className="categories-container">
        {categoryNames.map((category, index) => (
          <a href="#" key={index} className="category-link">
            {category}
          </a>
        ))}
      </div>
    </section>
  );
}

export default Categories;
