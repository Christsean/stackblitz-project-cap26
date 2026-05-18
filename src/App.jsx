import Header from "./componets/Header.jsx";
import Food from "./componets/Food.jsx";
import Footer from "./componets/Footer.jsx";
import Card from "./componets/Card.jsx";

function App () {
  return (
    <div>
       <main>
    <h1 className="text-4xl font-bold text-blue-600
    bg-yellow-100 p-8 rounded-xl">
    Tailwind is working!
  </h1>
     
        <Header/>
       
          <h2>Welcome to my website</h2>
        <Food />
        <Footer /> 
        <Card />
        </main>
      </div>
  );
}

export default App;