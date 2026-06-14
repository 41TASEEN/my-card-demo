import { useState } from "react";
import PropTypes from "prop-types";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const cards = [
  {
    id: 1,
    name: "David Dell",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    description:
      "The lorem text section contains header having open and close functionality.",
  },
  {
    id: 2,
    name: "Rose Bush",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
    description:
      "The lorem text section contains header having open and close functionality.",
  },
  {
    id: 3,
    name: "Wooden Door",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=500&q=80",
    description:
      "Premium handcrafted wooden entrance door design.",
  },
];

const styles = {
  appContainer: {
    minHeight: "100vh",
    background: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    padding: "40px",
  },
  carouselContainer: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  navButton: {
    fontSize: "32px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: "#3563ff",
  },
  indicatorsContainer: {
    display: "flex",
    gap: "10px",
    marginTop: "25px",
  },
  card: {
    width: "320px",
    background: "#fff",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  },
  imageHeader: {
    height: "180px",
    background: "#3563ff",
    position: "relative",
    display: "flex",
    justifyContent: "center",
  },
  imageWrapper: {
    position: "absolute",
    top: "20px",
    width: "130px",
    height: "130px",
    borderRadius: "50%",
    overflow: "hidden",
    border: "4px solid white",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  content: {
    padding: "60px 24px 30px",
    textAlign: "center",
  },
  description: {
    color: "#666",
    lineHeight: "1.7",
  },
  viewButton: {
    marginTop: "20px",
    background: "#3563ff",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "12px 24px",
    cursor: "pointer",
  },
};

function ProfileCard({ image, name, description }) {
  return (
    <div style={styles.card}>
      <div style={styles.imageHeader}>
        <div style={styles.imageWrapper}>
          <img
            src={image}
            alt={name}
            style={styles.image}
            loading="lazy"
          />
        </div>
      </div>

      <div style={styles.content}>
        <h2>{name}</h2>

        <p style={styles.description}>{description}</p>

        <button type="button" style={styles.viewButton}>
          View More
        </button>
      </div>
    </div>
  );
}

ProfileCard.propTypes = {
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

export default function App() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) =>
      prev === cards.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? cards.length - 1 : prev - 1
    );
  };

  if (!cards.length) {
    return null;
  }

  return (
    <div style={styles.appContainer}>
      <div style={styles.carouselContainer}>
        <button
          type="button"
          aria-label="Previous profile"
          onClick={prev}
          style={styles.navButton}
        >
          <FaChevronLeft />
        </button>

        <ProfileCard {...cards[current]} />

        <button
          type="button"
          aria-label="Next profile"
          onClick={next}
          style={styles.navButton}
        >
          <FaChevronRight />
        </button>
      </div>

      <div style={styles.indicatorsContainer}>
        {cards.map((card, index) => (
          <div
            key={card.id}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background:
                current === index ? "#3563ff" : "#b4c6ff",
            }}
          />
        ))}
      </div>
    </div>
  );
}