export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="section-title">
        <h2>About Me</h2>
        <div className="section-line" />
      </div>

      <div className="about-content">
        <div className="about-text">
          <p>
            I am a 3rd-year Computer Science student at Rangsit University, Faculty of Digital Innovation Technology. 
            I have a strong interest in developing Full Stack Web Applications and applying AI technology 
            to build user-friendly and efficient solutions.
          </p>
          <p>
            I have a solid foundation in programming with Java, C, and Python. 
            I focus on writing clean, readable code and creating clear logic to ensure my systems 
            are flexible and easy to maintain. My technical skills include working with modern 
            frameworks like Next.js and React, along with using Python for Machine Learning and Computer Vision.
          </p>
          <p>
            My practical experience includes building a Full-stack Dormitory Management System 
            and a responsive Restaurant web application. I have also developed AI-powered systems 
            such as License Plate Detection and Fruit Freshness Classification. 
            I am passionate about applying my skills to solve real-world problems and am eager 
            to grow as a technology professional.
          </p>
        </div>
        <div className="about-visual">
          <div className="about-image-container">
            {/* Image for Light Mode */}
            <img 
              src="/images/View4.jpg" 
              alt="Natnaree Light" 
              className="about-img img-light"
            />
            {/* Image for Dark Mode */}
            <img 
              src="/images/View5.jpg" 
              alt="Natnaree Dark" 
              className="about-img img-dark"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
