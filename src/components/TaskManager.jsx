import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckSquare, Square, ListTodo } from 'lucide-react';

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const initialized = React.useRef(false);

  // Load from localStorage FIRST
  useEffect(() => {
    const stored = localStorage.getItem('upsc_daily_tasks');
    if (stored) {
      try { setTasks(JSON.parse(stored)); } catch(e) {}
    }
    initialized.current = true;
  }, []);

  // Save to localStorage on every change — only AFTER initial load
  useEffect(() => {
    if (!initialized.current) return;
    localStorage.setItem('upsc_daily_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const text = newTask.trim();
    if (!text) return;
    setTasks(prev => [...prev, { id: Date.now(), text, done: false }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask();
  };

  const completedCount = tasks.filter(t => t.done).length;
  const totalCount = tasks.length;

  return (
    <div className="bg-[#fcfaf5] border border-[#d4c5a0] rounded-[2px] shadow-[0_2px_10px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col">
      
      {/* Header */}
      <div className="bg-[#1e2d6b] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListTodo size={14} className="text-[#f4ebd0]" />
          <span className="font-space font-bold text-[10px] text-[#fcfaf5] tracking-widest uppercase">Task Manager</span>
        </div>
        {totalCount > 0 && (
          <span className="font-space text-[9px] text-[#f4ebd0] tracking-widest uppercase">
            {completedCount}/{totalCount} Done
          </span>
        )}
      </div>

      {/* Progress mini-bar */}
      {totalCount > 0 && (
        <div className="w-full h-1 bg-[#e6dbb9]">
          <div 
            className="h-full bg-[#2b614e] transition-all duration-300" 
            style={{ width: `${(completedCount / totalCount) * 100}%` }}
          />
        </div>
      )}

      {/* Add Task Input */}
      <div className="p-3 border-b border-[#e2d6b3] flex gap-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add new task..."
          className="flex-1 bg-[#f8f1e5] border border-[#d4c5a0] rounded-[2px] px-3 py-2 font-space text-[11px] text-[#1e2d6b] uppercase tracking-wider outline-none focus:ring-1 focus:ring-[#1e2d6b]/30 placeholder:opacity-40"
        />
        <button
          onClick={addTask}
          title="Add Task"
          className="bg-[#1e2d6b] text-[#fcfaf5] px-3 py-2 rounded-[2px] hover:bg-[#8c2d33] transition-colors shadow-sm"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1 max-h-[300px]">
        {tasks.length === 0 && (
          <div className="flex items-center justify-center h-20">
            <p className="text-[10px] font-space text-[#8a8069] uppercase tracking-widest opacity-60">No tasks yet — add one above</p>
          </div>
        )}
        {tasks.map((task) => (
          <div 
            key={task.id}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-[2px] group transition-all cursor-pointer border border-transparent hover:border-[#d4c5a0] ${
              task.done ? 'bg-[#2b614e]/10' : 'bg-[#f8f1e5]/50 hover:bg-[#f8f1e5]'
            }`}
          >
            <button onClick={() => toggleTask(task.id)} className="flex-shrink-0">
              {task.done ? (
                <CheckSquare size={16} className="text-[#2b614e]" />
              ) : (
                <Square size={16} className="text-[#1e2d6b] opacity-40 group-hover:opacity-80" />
              )}
            </button>
            <span className={`flex-1 font-space text-[11px] uppercase tracking-wider transition-all ${
              task.done 
                ? 'line-through text-[#2b614e] opacity-60' 
                : 'text-[#1e2d6b]'
            }`}>
              {task.text}
            </span>
            <button 
              onClick={() => deleteTask(task.id)}
              className="opacity-0 group-hover:opacity-60 hover:opacity-100 transition-opacity text-[#8c2d33] flex-shrink-0"
              title="Delete Task"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
