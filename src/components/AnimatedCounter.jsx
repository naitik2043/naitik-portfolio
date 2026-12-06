import { counterItems } from "../constants";

const AnimatedCounter = () => {
  return (
    <section
      id="metrics"
      aria-label="Profile metrics"
      className="metrics-section"
    >
      <dl className="metrics-grid">
        {counterItems.map((item, index) => (
          <div className="metric-card" key={item.label}>
            <dt className="metric-label">
              <span className="metric-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </dt>
            <dd className="metric-value">
              {item.value}<span>{item.suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default AnimatedCounter;
