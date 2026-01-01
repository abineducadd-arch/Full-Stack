const Card = ({ item }) => {
  return (
    <div className="card">
      <img src={item.image} alt={item.title} />
      <h3>{item.brand}</h3>
      <p>{item.rating}</p>
      <span>₹ {item.price}</span>
    </div>
  );
};

export default Card;
