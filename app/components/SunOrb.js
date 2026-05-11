export default function SunOrb() {
  return (
    <div className="sun-orb-wrapper">
      {/* Outer sunset glow */}
      <div className="sun-aura" />
      
      {/* Main sun sphere */}
      <div className="sun-sphere">
        {/* Bird silhouette - เงาเล็กๆ บินผ่าน */}
        <svg
          className="sun-bird"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Simple bird shape (V-shape) */}
          <path 
            d="M20,45 Q35,35 50,45 Q65,35 80,45 Q65,40 50,50 Q35,40 20,45" 
            fill="rgba(40, 20, 0, 0.6)"
          />
        </svg>

        {/* Super bright center */}
        <div className="sun-core" />
      </div>
    </div>
  );
}
