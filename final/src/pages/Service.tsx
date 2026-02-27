
import "./Service.css"; 



function Service() {
  return (
    <div className="service-container">
   <h1 className="title-center">Our Services</h1>

      <p>At Webcraft Studio, we offer a range of creative digital solutions:</p>

      <div className="service-list">
        <div className="service-card">
          <h2>Web Design</h2>
          <p>Beautiful, responsive websites tailored to your brand.</p>
        </div>

        <div className="service-card">
          <h2>Web Development</h2>
          <p>Custom web applications and robust backend solutions.</p>
        </div>

        <div className="service-card">
          <h2>SEO & Marketing</h2>
          <p>Boost your online presence with SEO and digital marketing strategies.</p>
        </div>

        <div className="service-card">
          <h2>Brand Identity</h2>
          <p>Logo design, branding, and creative assets for your business.</p>
        </div>
      </div>
    </div>
  );
}

export default Service;
