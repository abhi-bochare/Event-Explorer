import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EventsPage from './pages/EventsPage';
import EventDetails from './pages/EventDetails';


function App() {
  return (
    <Router>
      <nav className="bg-green-300 text-black p-4 flex justify-between">
        <Link to="/" className='font-bold'>Event Explorer</Link>
        <div className='flex gap-4'>
          <Link to="/">Events</Link>
          <Link to="/bookmarks">Bookmarks</Link>
        </div>
      </nav>
      <Routes>
        <Route path='/' element={<EventsPage />} />
        <Route path='/events/:id' element={<EventDetails />} />
      </Routes>
    </Router>
  );
}

export default App
