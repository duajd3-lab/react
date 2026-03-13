//ReactRouter.js
import React from 'react'

function ReactRouter() {
    return (
        <div className='app'>
            a태그를 이용해 페이지 이동하는 것처럼 리액트 안에서 처리하기 <br/>
            1) 라우터 설치 (npm i react-router-dom) <br/>
            2) 설치한 모듈을 사용하여 App.js에 코드 작성
            <textarea cols="100" rows="30">
                {`
                import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'

                import Test from "./Test";
                import Header from "./Header";
                import Footer from "./Footer";

                function App() {
                return (
                    <Router>
                    <header>
                        <nav>
                        <NavLink to='/'>프로젝트 생성</NavLink>
                        <NavLink to='/router'>라우팅</NavLink>
                        <a href='#'>nav 03</a>
                        </nav>
                    </header>
                    <main>
                        <Routes>
                        <Route path="/" element={<Test/>} />
                        <Route path="/router" element="서브페이지" />
                        </Routes>
                    </main>
                    <footer>카피라이트</footer>

                    </Router>
                );
                }

                export default App;
                `}
            </textarea>

        </div>
    )
}

export default ReactRouter