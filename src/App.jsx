import Header from "./componets/Header.jsx";
import Food from "./componets/Food.jsx";
import Footer from "./componets/Footer.jsx";
import Cards from "./componets/Cards.jsx";
// import Dreamjob from "./componets/Dreamjob.jsx";
// import Interest from "./componets/Interest.jsx";
import './App.css';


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
        
        <Cards />
        </main>
      </div>
  );
}

export default App;