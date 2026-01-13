import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Calculator(){
  const [input,setInput]=useState('0');

  function handleClick(item){
    if(item==='C'){
      setInput('0');
      return
    }else if(item==='=') {
      try {
        const result = eval(input);
        if (!isFinite(result)) {
          setInput('Забіяка.');
        } else {
          setInput(result.toString());
        }
      } catch {
        setInput('Error')
      }
      return;
    }
      setInput(prev=>prev ==='0'? item : prev+item);
  }
  function increment(item){
    const result = eval(input);
    if(item==='+1'){
      setInput(result+1).toString();
    }else if(item==='-1'){
      setInput(result-1).toString();
    }else{
      setInput(result.toString());
    }
  }

  return(
    <>
      <div className={`wrapper`}>
        <h1 className={`calculator__title`}>Calculator</h1>
        <div className={`calculator__container`}>
          <div className={`calculator__input`}>{input}</div>
          <div className={`increment__btns`}>
            <button onClick={()=>increment('+1')} className={`calculator__btn tool_nums`}>+1</button>
            <button onClick={()=>increment('-1')} className={`calculator__btn tool_nums`}>-1</button>
          </div>
          <div className={`calculator__btns`}>
            <button onClick={()=>handleClick('1')} className={`num`}>1</button>
            <button onClick={()=>handleClick('2')} className={`num`}>2</button>
            <button onClick={()=>handleClick('3')} className={`num`}>3</button>
            <button onClick={()=>handleClick('C')} className={`calculator-btn tool_nums`}>C</button>
            <button onClick={()=>handleClick('4')} className={`num`}>4</button>
            <button onClick={()=>handleClick('5')} className={`num`}>5</button>
            <button onClick={()=>handleClick('6')} className={`num`}>6</button>
            <button onClick={()=>handleClick('+')} className={`calculator-btn tool_nums`}>+</button>
            <button onClick={()=>handleClick('7')} className={`num`}>7</button>
            <button onClick={()=>handleClick('8')} className={`num`}>8</button>
            <button onClick={()=>handleClick('9')} className={`num`}>9</button>
            <button onClick={()=>handleClick('-')} className={`calculator-btn tool_nums`}>-</button>
            <button onClick={()=>handleClick('0')} className={`num`}>0</button>
            <button onClick={()=>handleClick('.')} className={`calculator-btn tool_nums`}>,</button>
            <button onClick={()=>handleClick('=')} className={`equal calculator-btn tool_nums`}>=</button>
            <button onClick={()=>handleClick('*')} className={`calculator-btn tool_nums`}>x</button>
            <button onClick={()=>handleClick('/')}  style={{alignSelf:'end'}} className={`calculator-btn tool_nums`}>/</button>



          </div>
        </div>
      </div>

    </>
  )
}

export default Calculator;
