import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'

import logo from './logo.svg';
import './App.css';
import Test from './Test';
import Test2 from './Test2';

function App() {
  return (
    <Router>
      <header>
        <nav>
          <NavLink to='/'>프로젝트 생성</NavLink>
          <NavLink to='/router'>라우팅</NavLink>
          <a href='#'>프롭스(Props)</a>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Test />} />
          <Route path="/router" element={<Test2 />} />
        </Routes>
      </main>
      <footer>카피라이트</footer>

    </Router>
  );
}

export default App;
