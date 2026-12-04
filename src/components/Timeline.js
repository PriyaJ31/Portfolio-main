import '../styles/Timeline.css';

// Cards on a vertical line, used by the Experience and Education sections
export const Timeline = ({ items }) => (
  <ol className="timeline">
    {items.map((item) => (
      <li key={item.title} className="timeline-item">
        <div className="timeline-card">
          <div className="timeline-logo" style={{ background: item.logoBackground }}>
            {item.logo
              ? <img src={item.logo} alt={`${item.subtitle} logo`} />
              : <span aria-hidden="true">{item.subtitle}</span>}
          </div>
          <div className="timeline-info">
            <h5>{item.title}</h5>
            <p className="timeline-subtitle">{item.subtitle}</p>
            {item.note && <p className="timeline-note">{item.note}</p>}
          </div>
          <span className="timeline-date">{item.date}</span>
        </div>
      </li>
    ))}
  </ol>
);
