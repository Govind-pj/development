function Carousel() {
  return (
    <div className="carsel">
      <img src="/images/caricature.png" alt="public" />

      {/* SVG Drop Shape */}
      <svg
        className="drop-shape"
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
      >
        <path
  d="M0,50 C150,150 350,0 500,80 C650,160 850,20 1000,80 C1150,140 1350,40 1440,80 L1440,150 L0,150 Z"
  fill="#ffffff"
/>
      </svg>
    </div>
  );
}

export default Carousel;