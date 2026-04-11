import flowers from "../data/flowers.json";
import FlowerCard from "../components/FlowerCard";
import roseImage from "../assets/rose.jpg";
import tulipImage from "../assets/tulip.jpg";
import sunflowerImage from "../assets/Sunflower.jpg";
import lavenderImage from "../assets/Lavender.jpg";

const imageMap = {
  "rose.jpg": roseImage,
  "tulip.jpg": tulipImage,
  "Sunflower.jpg": sunflowerImage,
  "Lavender.jpg": lavenderImage,
};

function Home() {
  return (
    <div className="container">
      <h1>Welcome to Our Flower Shop 🌼</h1>

      <div className="card-container">
        {flowers.map((flower) => (
          <FlowerCard
            key={flower.id}
            name={flower.name}
            price={flower.price}
            color={flower.color}
            image={imageMap[flower.image]}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;