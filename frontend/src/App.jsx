import Chatbot from "./components/Chatbot";

import "./App.css";

function App() {
  return (
    <div className="website">
      <nav className="navbar">
        <h2>Nexora<span>.</span></h2>

        <a href="#services">Services</a>
      </nav>

      <main className="hero">
        <div className="hero-badge">
          NEXT GENERATION AI
        </div>

        <h1>
          Build smarter.
          <br />
          <span>Grow faster.</span>
        </h1>

        <p>
          We build modern websites and intelligent
          AI-powered experiences for the future.
        </p>

        <button
          onClick={() => {
            document
              .getElementById("services")
              ?.scrollIntoView({
                behavior: "smooth",
              });
          }}
        >
          Explore services
        </button>
      </main>

      <section
        id="services"
        className="services"
      >
        <h2>Our services</h2>

        <div className="service-grid">
          <article>
            <h3>Website Development</h3>
            <p>
              Modern, responsive and professional
              websites.
            </p>
          </article>

          <article>
            <h3>AI Chatbots</h3>
            <p>
              Intelligent assistants for customer
              support and engagement.
            </p>
          </article>

          <article>
            <h3>AI Applications</h3>
            <p>
              Custom intelligent applications
              designed around your needs.
            </p>
          </article>
        </div>
      </section>

      {/* Chatbot integrated into the website */}
      <Chatbot />
    </div>
  );
}

export default App;
