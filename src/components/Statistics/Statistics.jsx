import PropTypes from "prop-types";
import "./Statistics.css";

const getRandomColour = () => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
};

export const Statistics = ({ title, stats }) => {
  return (
    <section className="statistics">
      {title && <h2 className="stat-title">{title}</h2>}

      <ul className="stat-list">
        {stats.map((stat) => (
          <li
            key={stat.id}
            className="stat-item"
            style={{ backgroundColor: getRandomColour() }}
          >
            <span className="stat-label">{stat.label}</span>
            <span className="stat-percentage">{stat.percentage}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

Statistics.propTypes = {
  title: PropTypes.string,
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      percentage: PropTypes.number.isRequired,
    }),
  ).isRequired,
};
