import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CourseList from './components/CourseList';
import NewsList from './components/NewsList';
import PaymentModal from './components/PaymentModal';
import StudentDashboard from './components/StudentDashboard';
import Footer from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'dashboard'
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      
      <div style={{ flex: 1 }}>
        {currentView === 'home' && (
          <main>
            <Hero setCurrentView={setCurrentView} />
            <CourseList onBuyClick={(course) => setSelectedCourse(course)} />
            <NewsList />
          </main>
        )}

        {currentView === 'dashboard' && (
          <main>
            <StudentDashboard setCurrentView={setCurrentView} />
          </main>
        )}
      </div>

      {selectedCourse && (
        <PaymentModal 
          course={selectedCourse} 
          onClose={() => setSelectedCourse(null)} 
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
