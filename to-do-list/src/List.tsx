/** @format */

import type { JSX } from "react/jsx-runtime";

import "./List.css";

interface ListProps {
  input: string;
  tasks: {
    id: number;
    task: string;
    status: string;
    created_at: string;
  }[];
}

const List = (props: ListProps): JSX.Element => {
  const { tasks } = props;

  console.log(tasks);

  return (
    <>
      <div>
        <div className='task-head'>My Tasks</div>
      </div>

      <center>
        {tasks.map((value) => {
          return <div key={value.id}>{value.task}</div>;
        })}
      </center>
    </>
  );
};

export default List;
