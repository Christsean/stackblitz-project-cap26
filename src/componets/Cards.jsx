function Card() {
  const title = "My Awesome Project";
  const description = "Im the funniest guy to ever exist";
  const emoji = " 😂 ";

  return (
    <div className="ng-white border bg-blue-400 border-gray-200 rounded-2x1 shadow-md 
    p-6 w-72 text-center hover:shadow-x1 hover:-translate-y-1 transition-all 
    duration-200">
      <span className="text-5x1">{emoji}</span>
      <h3 className="text-x1 font-bold mt-4 text-gray-800">{title}</h3>
      <p className="text-gray-500 mt-2">{description}</p>
      </div>
  );
}
export default Card;