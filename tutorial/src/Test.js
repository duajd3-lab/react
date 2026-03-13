import logo from './logo.svg';
import './App.css';

let name = '홍길동';

function Test() {
  return (
    <div className="App">
      1. node.js 설치 <br/>
      2. 윈도우 실행정책 변경 powershell <br/>
      (set-executionpolicy remotesigned) <br/>
      3. npmjs.com 다운 <br/>
      4. react 폴더 생성 터미널창 입력 <br/>
      npm i -g create-react-app <br/>
      5. npx create-react-app tutorial (튜토리얼 프로젝트 생성) <br/>
      6. cd tutoroal (폴더 진입) <br/>
      7. npm start (실시간 미리보기) <br/>
    </div>
  );
}

export default Test;