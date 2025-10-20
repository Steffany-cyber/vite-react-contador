import { useState } from 'react';
import './App.css';

function App() {
  const [mystate, setMystate] = useState(0);
  const [name, setName] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [newCounter, setNewCounter] = useState(0);

  const handleClickDecrease = () => {
    setMystate(prev => prev - 1);
  };

  const handleClickUpdateName = () => {
    setName(inputValue);
  };

  const handleClickIncreaseNewCounter = () => {
    setNewCounter(prev => (prev < 10 ? prev + 1 : prev));
  };

  return (
    <div className="app">
      <h1>Valor: {mystate}</h1>
      <button onClick={handleClickDecrease}>Diminuir -1</button>

      <div style={{ marginTop: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder="Digite seu nome"
        />
        <button onClick={handleClickUpdateName}>Atualizar nome</button>
        <p>Nome: {name}</p>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h2>New Counter: {newCounter}</h2>
        <button onClick={handleClickIncreaseNewCounter}>
          Incrementar newCounter (+1)
        </button>
      </div>
    </div>
  );
}

export default App;
