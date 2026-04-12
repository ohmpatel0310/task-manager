'use client';

import { useState, useEffect } from 'react';
import TaskList from './TaskList';
import AddTaskForm from './AddTaskForm';
import TaskStats from './TaskStats';

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      setTasks([
        { id: 't1', title: 'Buy milk', done: false },
        { id: 't2', title: 'Write tests', done: true },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const active = tasks.filter((t) => !t.done).length;
    document.title = `${active} tasks remaining`;
    return () => { document.title = 'Task Manager'; };
  }, [tasks]);

  function handleAdd(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      done: false,
    };
    setTasks([...tasks, newTask]);
  }

  function handleToggle(id) {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function handleClearDone() {
    setTasks(tasks.filter((task) => !task.done));
  }

  const completed = tasks.filter((task) => task.done).length;
  const active = tasks.length - completed;
  const visibleTasks =
    filter === 'all'
      ? tasks
      : filter === 'active'
      ? tasks.filter((task) => !task.done)
      : tasks.filter((task) => task.done);

  return (
    <div className="max-w-lg mx-auto p-6">
      <TaskStats
        total={tasks.length}
        completed={completed}
        active={active}
        onClearCompleted={handleClearDone}
      />
      <AddTaskForm onAdd={handleAdd} />

      <div className="flex gap-2 mb-4">
        {['all', 'active', 'done'].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setFilter(mode)}
            className={`rounded px-3 py-2 text-sm ${
              filter === mode
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {mode === 'all' ? 'All' : mode === 'active' ? 'Active' : 'Done'}
          </button>
        ))}
      </div>

      <TaskList tasks={visibleTasks} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}