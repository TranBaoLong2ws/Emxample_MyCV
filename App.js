//import logo from './logo.svg';
import './App.css';

import "./style/cv.css";

import profile from "./data/profile";

import Information from "./Components/Information";
import Sidebar from "./Components/Sidebar";
import MainContent from "./Components/MainContent";

function App() {
  return (
    <div className="cv">
      <Information profile={profile} />
      <div className="content">
        <Sidebar profile={profile} />
        <MainContent profile={profile} />
      </div>
    </div>
  );
}

export default App;
