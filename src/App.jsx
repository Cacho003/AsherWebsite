
import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('home')

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />
      case 'contact':
        return <Contact />
      case 'jobs':
        return <MyJobs />
      default:
        return <Home />
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Asher Hart</h1>
        <nav className="nav">
          <button
            className={`nav-button ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            Home
          </button>
          <button
            className={`nav-button ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            Contact
          </button>
          <button
            className={`nav-button ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            My Jobs
          </button>
        </nav>
      </header>
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  )
}

function Home() {
  return (
    <div className="home">
      <h2>Welcome to my Portfolio</h2>
      <p>
        This is an example paragraph for the home page. Here you can introduce yourself,
        share your professional background, and highlight your key skills and achievements.
        This section serves as a brief overview of who you are and what you do professionally.
      </p>
    </div>
  )
}

function Contact() {
  return (
    <div className="contact">
      <h2>Contact Information</h2>
      <div className="contact-info">
        <div className="contact-item">
          <strong>Email:</strong> asher.hart@example.com
        </div>
        <div className="contact-item">
          <strong>Phone:</strong> (555) 123-4567
        </div>
        <div className="contact-item">
          <strong>LinkedIn:</strong> linkedin.com/in/asherhart
        </div>
        <div className="contact-item">
          <strong>Location:</strong> Clearfield, UT
        </div>
      </div>
    </div>
  )
}

function MyJobs() {
  return (
    <div className="jobs">
      <h2>My Professional Experience</h2>
      <div className="job-boxes">
        <div className="job-box">
          <h3>Tattoo Artist</h3>
          <p>
            I'm a passionate tattoo artist dedicated to creating meaningful, one-of-a-kind designs that tell each client’s unique story. My work blends creativity, precision, and emotion — whether it’s fine-line realism, bold traditional art, or intricate geometric patterns. I value the trust that comes with every tattoo, and I strive to make each session a comfortable and collaborative experience. Beyond the art itself, I’m constantly inspired by people’s stories and the energy they bring, pushing me to grow and refine my craft with every piece I create.
          </p>
        </div>
        <div className="job-box">
          <h3>Car Washing & Detailing</h3>
          <p>
            I provide thorough and careful car washing services focused on restoring every vehicle’s shine and freshness. From hand washing and drying to interior cleaning and detailing, I make sure each car looks its best inside and out. I pay attention to the small details — spotless windows, clean rims, and streak-free finishes — to give every customer a result they can be proud of. Whether it’s routine maintenance or a deep clean, I treat every car with the same level of care and precision.
          </p>
        </div>
        <div className="job-box">
          <h3>Lawn Mowing and Yard Care</h3>
          <p>
            I take pride in keeping lawns clean, even, and healthy through reliable mowing and yard maintenance. Whether it’s a small yard or a large property, I focus on precision, consistency, and care in every job. My goal is to make each lawn look its best — neatly trimmed edges, even grass height, and a polished, professional finish every time. I believe a well-kept lawn doesn’t just improve curb appeal — it creates a more relaxing and enjoyable outdoor space for everyone.
          </p>
        </div>

      </div>
    </div>
  )
}

export default App
