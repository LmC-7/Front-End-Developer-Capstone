import Header from './components/Header';
import Footer from './components/Footer';
import ReservationForm from './components/ReservationForm';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <section className="hero" id="home">
          <div className="hero-content">
            <p>Mediterranean Cuisine at Its Finest</p>
            <p className="tagline">Experience authentic flavors in an elegant setting</p>
          </div>
        </section>

        <section className="reservations" id="reservations">
          <div className="container">
            <h2>Reserve Your Table</h2>
            <ReservationForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
