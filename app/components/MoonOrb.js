export default function MoonOrb() {
  return (
    <div className="moon-orb-wrapper">
      {/* Outer glow ring */}
      <div className="moon-aura" />

      {/* Moon sphere */}
      <div className="moon-sphere">

        {/* Rabbit silhouette — filled dark patches like markings on the moon surface */}
        <svg
          className="moon-rabbit"
          viewBox="0 0 300 300"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* === SITTING RABBIT — filled silhouette === */}
          {/* Left ear (tall, slightly tilted left) */}
          <ellipse
            cx="122" cy="72"
            rx="14" ry="42"
            transform="rotate(-8 122 72)"
            fill="rgba(80,70,90,0.38)"
          />
          {/* Right ear (slightly tilted right) */}
          <ellipse
            cx="152" cy="68"
            rx="13" ry="40"
            transform="rotate(10 152 68)"
            fill="rgba(80,70,90,0.34)"
          />

          {/* Head */}
          <ellipse cx="140" cy="118" rx="30" ry="27"
            fill="rgba(80,70,90,0.40)" />

          {/* Eye — small dark dot */}
          <circle cx="152" cy="112" r="3.5"
            fill="rgba(50,40,60,0.55)" />

          {/* Nose */}
          <ellipse cx="162" cy="121" rx="4" ry="3"
            fill="rgba(80,70,90,0.42)" />

          {/* Neck / body connection */}
          <ellipse cx="128" cy="145" rx="22" ry="14"
            fill="rgba(80,70,90,0.38)" />

          {/* Main body */}
          <ellipse cx="118" cy="185" rx="46" ry="52"
            fill="rgba(80,70,90,0.42)" />

          {/* Front leg */}
          <ellipse cx="148" cy="220" rx="12" ry="22"
            transform="rotate(15 148 220)"
            fill="rgba(80,70,90,0.38)" />

          {/* Back leg (slightly behind) */}
          <ellipse cx="88" cy="225" rx="18" ry="18"
            fill="rgba(80,70,90,0.35)" />

          {/* Tail (fluffy puff on the left side) */}
          <circle cx="72" cy="195" r="16"
            fill="rgba(90,80,100,0.30)" />

          {/* Soft belly highlight — lighter patch to add depth */}
          <ellipse cx="130" cy="190" rx="22" ry="28"
            fill="rgba(200,190,210,0.10)" />
        </svg>

        {/* Moon surface texture — dark maria patches */}
        <div className="moon-maria" style={{ width: 55, height: 38, top: '12%', left: '14%', borderRadius: '60%', transform: 'rotate(-20deg)' }} />
        <div className="moon-maria" style={{ width: 38, height: 25, top: '20%', right: '12%', borderRadius: '50%', transform: 'rotate(15deg)' }} />
        <div className="moon-maria" style={{ width: 28, height: 18, bottom: '18%', right: '20%', borderRadius: '55%' }} />
        <div className="moon-maria" style={{ width: 20, height: 14, top: '60%', left: '15%', borderRadius: '50%', transform: 'rotate(-10deg)' }} />

        {/* Crater highlights */}
        <div className="moon-crater" style={{ width: 22, height: 22, top: '16%', left: '24%' }} />
        <div className="moon-crater" style={{ width: 14, height: 14, bottom: '24%', right: '22%' }} />
        <div className="moon-crater" style={{ width: 10, height: 10, top: '52%', left: '44%' }} />
        <div className="moon-crater" style={{ width: 7, height: 7, top: '30%', right: '32%' }} />
      </div>
    </div>
  );
}
