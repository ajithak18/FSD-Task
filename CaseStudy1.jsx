const CaseStudyCard = () => {
  return (
    <div className="container">
      
      {/* TITLE */}
      <h1 className="title">
        Success <span>Stories</span>
      </h1>

      <p className="subtitle">
        Real results from real businesses. Explore how we've helped companies
        across industries achieve remarkable growth through strategic digital marketing.
      </p>

      {/* CARD */}
      <div className="card">

        {/* LEFT CONTENT */}
        <div className="content">

          <div className="tags">
            <span className="tag green">SaaS Technology</span>
            <span className="tag">6 months</span>
          </div>

          <h2>TechStart Inc.</h2>

          <div className="section">
            <h4>CHALLENGE</h4>
            <p>
              A B2B SaaS startup struggling to generate qualified leads and
              facing high customer acquisition costs
            </p>
          </div>

          <div className="section">
            <h4>SOLUTION</h4>
            <p>
              We implemented a comprehensive inbound marketing strategy
              combining SEO, content marketing, and LinkedIn advertising.
              Created thought leadership content and optimized their funnel.
            </p>
          </div>

          {/* STATS */}
          <div className="stats">
            <div className="stat-box">
              <h3>+425%</h3>
              <p>Lead Generation</p>
            </div>
            <div className="stat-box">
              <h3>+380%</h3>
              <p>Organic Traffic</p>
            </div>
            <div className="stat-box">
              <h3>-62%</h3>
              <p>CAC Reduction</p>
            </div>
            <div className="stat-box">
              <h3>+190%</h3>
              <p>Conversion Rate</p>
            </div>
          </div>

          {/* QUOTE */}
          <div className="quote">
            <p>
              "Positivus transformed our lead generation completely. We went
              from struggling to find customers to having a robust pipeline of
              qualified leads."
            </p>
            <span>— Sarah Chen, CMO</span>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="image">
          <img
            src="https://images.unsplash.com/photo-1551281044-8d8a7c3f4c8f"
            alt="chart"
          />
        </div>

      </div>
    </div>
  );
};
export default CaseStudyCard;