/** @format */

import type { JSX } from "react/jsx-runtime";
import "./Input.css";
import { useEffect, useState } from "react";
import List from "./List.tsx";

function Input(): JSX.Element {
  const [tasks, setTasks] = useState([]);

  const [input, setInput] = useState("");

  // GET - Fetch existing tasks from MySQL
  async function getTasks() {
    try {
      const response = await fetch(
        "https://to-do-list-web-application-5ydz.onrender.com/to-do-list-data",
      );

      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const result = await response.json();

      setTasks(result);
    } catch (err) {
      console.log("Error fetching tasks:", err);
    }
  }

  // POST - Insert new task into MySQL
  async function inputTask() {
    if (input.trim() === "") return;

    try {
      const response = await fetch(
        "https://to-do-list-web-application-5ydz.onrender.com/to-do-list-data",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ task: input }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to insert task");
      }

      setInput("");

      // Fetch updated tasks
      getTasks();
    } catch (err) {
      console.log("Error inserting task:", err);
    }
  }

  // Fetch tasks when component initially loads
  useEffect(() => {
    getTasks();
  }, []);

  return (
    <>
      <div className='input-section'>
        <input
          type='text'
          value={input}
          id='input'
          onChange={(e) => {
            setInput(e.target.value);
          }}
          className='input-contain'
        />

        <button className='input-button' onClick={inputTask}>
          Submit
        </button>
      </div>

      <List tasks={tasks} input={input} />
    </>
  );
}

export default Input;
