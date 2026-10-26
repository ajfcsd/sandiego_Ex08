// import { useState } from 'react'
import './App.css'
import DisplayItemList from './lib/components/DisplayItemList';

const menus = [
  { name: "item1", url: "#", id: 1 },
  { name: "item2", url: "#", id: 2 },
  { name: "item3", url: "#", id: 3 },
  { name: "item4", url: "#", id: 4 },
];

function App() {


  return (
    <>
      <div id="header">
      <div>lazado</div>
      </div>

      <div id="body">
      <div class="flex-item"><DisplayItemList data={menus} /></div>
      </div>

    </>
  )
}

export default App
