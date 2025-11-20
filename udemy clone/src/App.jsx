import Banner from "./components/Banner";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import CourseList from "./components/CourseList";
import FeaturedTopics from "./components/FeaturedTopics";
import TrustedCompanies from "./components/TrustedCompanies";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Banner />
      <Navbar />
      <Hero />
      <Categories />
      <CourseList />
      <FeaturedTopics />
      <TrustedCompanies />
    </div>
  );
}

export default App;
