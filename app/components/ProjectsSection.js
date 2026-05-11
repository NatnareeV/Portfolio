'use client';

const projects = [
  {
    image: '/images/SmartDorm.png',
    title: 'Smart Dormitory Management System',
    description: 'ระบบ Full-stack สำหรับบริหารจัดการหอพักแบบครบวงจร ครอบคลุมทั้งการจัดการห้องพัก ผู้เช่า ระบบแจ้งซ่อม และการออกบิลออนไลน์',
    tags: ['React, TypeScript'],
  },
  {
    image: '/images/DineSphere2.png',
    title: 'DineSphere Restaurant',
    description: 'เว็บไซต์แอปพลิเคชันร้านอาหารสไตล์โมเดิร์น เน้นการออกแบบ UI/UX ที่สวยงามและรองรับการแสดงผลทุกขนาดหน้าจอ',
    tags: ['Next.js,React, CSS'],
  },
  {
    image: '/images/Email3.png',
    title: 'Email Based PayStream',
    description: 'ระบบ RPA อัตโนมัติสำหรับดึงข้อมูลพนักงาน สร้างสลิปเงินเดือน PDF แบบเข้ารหัส และจัดส่งตรงผ่านอีเมล',
    tags: ['Python'],
  },
  {
    image: '/images/Ebook2.png',
    title: 'StoryNest E-Book Store',
    description: 'แอปพลิเคชันร้านขายหนังสือดิจิทัลแบบ Cross-platform ออกแบบ UI ให้อ่านสบายตา พร้อมระบบจัดการตะกร้าสินค้าแบบเรียลไทม์ และเชื่อมต่อฐานข้อมูลสำหรับยืนยันตัวตนผู้ใช้งาน',
    tags: ['Flutter, Dart, Firebase, Provider'],
  },
  {
    image: '/images/Catrun.png',
    title: 'Cat Run Game',
    description: 'เกม 2D แนว Endless Runner ที่พัฒนาระบบฟิสิกส์ แรงโน้มถ่วง และการควบคุมการชนด้วยตนเองทั้งหมด',
    tags: ['Processing (Java)'],
  },
  {
    image: '/images/DetectFruit.jpg',
    title: 'Detect Fruit',
    description: 'ระบบ Computer Vision วิเคราะห์ระดับความสดของผลไม้ผ่านกล้องแบบเรียลไทม์ พร้อมแดชบอร์ดสรุปผลและ Auto-save ข้อมูล',
    tags: ['JPython, YOLOv8, OpenCV'],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-title">
        <h2>Projects</h2>
        <div className="section-line" />
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            {/* ── Image / Thumbnail Area ── */}
            <div className="project-thumbnail">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-thumb-img"
                />
              ) : (
                <div className="project-thumb-placeholder">
                  <div className="thumb-placeholder-inner">
                    <span className="thumb-placeholder-icon">🖼️</span>
                    <span className="thumb-placeholder-text">
                      {project.title}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* ── Card Body ── */}
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
