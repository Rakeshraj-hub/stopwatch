import logo from './logo.svg';
import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [start, setStart] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [second, setSecond] = useState(0);
  
  const handleStartClick = ()=>{
     setStart(false);
     setIsRunning(true);
  }

  const handleReset = ()=>{
    setStart(true);
    setSecond(0);
    setIsRunning(false);
  }

  useEffect(()=>{
    let timer;
    if(isRunning){
      timer = setInterval(()=>{
        setSecond(prev=> prev+1);
      },1000)
    }
    return ()=> clearInterval(timer);

  },[isRunning]);

  const formatTime = (second)=>{
   const minutes = Math.floor(second/60);
   const secs= second % 60;
   return `${minutes}:${secs.toString().padStart(2, "0")}`

  }

   const handleStopClick = ()=>{
    setStart(true);
    setIsRunning(false);
   }

  return (
    <div className="App">
    <h1>Stopwatch</h1>
    <p>Time: {formatTime(second)}</p>
    { start ? 
    (<button onClick={handleStartClick}>Start</button>):
    (<button onClick={handleStopClick}>Stop</button>)
    }
    <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default App;
