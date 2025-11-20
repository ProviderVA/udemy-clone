import { companies } from "../data/companies";
import "./TrustedCompanies.css";

function TrustedCompanies() {
  return (
    <section className="trusted-companies">
      <div className="trusted-companies-container">
        <h2 className="trusted-companies-title">
          Trusted by over 17,000 companies and millions of learners around the
          world
        </h2>
        <div className="companies-grid">
          {companies.map((company) => (
            <div key={company.id} className="company-logo">
              <img src={company.logo} alt={company.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustedCompanies;
