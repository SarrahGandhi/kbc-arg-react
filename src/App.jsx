import './App.css';

function App() {
  return (
    <div className="coming-soon-container">
      <div className="overlay"></div>
      
      <div className="content">
        <header className="header">
          <div className="logo-container">
            <span className="logo-text">KBC ARG</span>
            <span className="logo-dot"></span>
          </div>
        </header>
        
        <main className="main-content">
          <div className="badge">
            <span className="pulse-dot"></span>
            <span>Advanced Linear Automation</span>
          </div>
          
          <h1 className="title">
            Coming <span className="highlight">Soon</span>
          </h1>
          
          <p className="description">
            We are building the next generation of advanced linear automation machinery. 
            <br />
            Our new digital experience will be available shortly.
          </p>
        </main>
        
        <footer className="footer">
          <p>&copy; {new Date().getFullYear()} KBC ARG. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
