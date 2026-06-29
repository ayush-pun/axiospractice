import React from 'react';
import DisplayCard from './component/DisplayCard';
import CreateTodo from './component/Form';

const App = () => {
  return (
    <div>
      <CreateTodo/>
      <DisplayCard/>
    </div>
  )
}

export default App
