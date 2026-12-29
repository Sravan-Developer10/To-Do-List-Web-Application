/** @format */

import type { JSX } from "react/jsx-runtime";
import Input from "./Input";

import "./App.css";

/** @format */
function App(): JSX.Element {
  return (
    <>
      <center className='title-name'>To-Do List Application</center>
      <Input />
    </>
  );
}
export default App;
