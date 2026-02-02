'use client'

import { useState, useEffect } from 'react'
import tasksData from '../data/tasks.json'

const COLUMNS = ['todo', 'in-progress', 'done']
const PRIORITIES = { high: '#ff4444', medium: '#ffaa00', low: '#44aa44' }

export default function Dashboard() {
  const [tasks, setTasks] = useState(tasksData.tasks)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    status: 'todo',
    priority: 'medium',
    dueDate: '',
    tags: '',
    assignee: ''
  })

  const handleAdd = () => {
    setEditingTask(null)
    setFormData({ title: '', status: 'todo', priority: 'medium', dueDate: '', tags: '', assignee: '' })
    setShowForm(true)
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setFormData({
      title: task.title,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate || '',
      tags: task.tags?.join(', ') || '',
      assignee: task.assignee || ''
    })
    setShowForm(true)
  }

  const handleSave = () => {
    const newTask = {
      id: editingTask?.id || Date.now().toString(),
      title: formData.title,
      status: formData.status,
      priority: formData.priority,
      dueDate: formData.dueDate || null,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      assignee: formData.assignee || null,
      createdAt: editingTask?.createdAt || new Date().toISOString().split('T')[0]
    }

    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? newTask : t))
    } else {
      setTasks([...tasks, newTask])
    }
    setShowForm(false)
  }

  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const moveTask = (taskId, newStatus) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t))
  }

  const getTasksByStatus = (status) => tasks.filter(t => t.status === status)

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ margin: 0 }}>⚡ Vera Dashboard</h1>
        <button 
          onClick={handleAdd}
          style={{
            padding: '10px 20px',
            background: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          + New Task
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {COLUMNS.map(status => (
          <div key={status} style={{ background: '#f5f5f5', borderRadius: '8px', padding: '15px' }}>
            <h3 style={{ margin: '0 0 15px', textTransform: 'capitalize', fontSize: '14px', color: '#666' }}>
              {status.replace('-', ' ')}
              <span style={{ marginLeft: '8px', color: '#999', fontWeight: 'normal' }}>
                ({getTasksByStatus(status).length})
              </span>
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {getTasksByStatus(status).map(task => (
                <div 
                  key={task.id}
                  style={{
                    background: 'white',
                    borderRadius: '6px',
                    padding: '12px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    cursor: 'pointer'
                  }}
                  onClick={() => handleEdit(task)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <span style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: PRIORITIES[task.priority] || '#999'
                    }} />
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDelete(task.id); }}
                      style={{ border: 'none', background: 'none', color: '#999', cursor: 'pointer', fontSize: '12px' }}
                    >
                      ×
                    </button>
                  </div>
                  
                  <p style={{ margin: '0 0 8px', fontSize: '14px', lineHeight: '1.4' }}>{task.title}</p>
                  
                  {task.dueDate && (
                    <p style={{ margin: '0 0 8px', fontSize: '12px', color: '#666' }}>
                      📅 {task.dueDate}
                    </p>
                  )}
                  
                  {task.tags?.length > 0 && (
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {task.tags.map(tag => (
                        <span key={tag} style={{ fontSize: '11px', padding: '2px 6px', background: '#e0e0e0', borderRadius: '4px', color: '#555' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
                    {status !== 'todo' && (
                      <button onClick={(e) => { e.stopPropagation(); moveTask(task.id, 'todo'); }} style={{ fontSize: '11px', padding: '2px 6px' }}>← Todo</button>
                    )}
                    {status !== 'in-progress' && (
                      <button onClick={(e) => { e.stopPropagation(); moveTask(task.id, 'in-progress'); }} style={{ fontSize: '11px', padding: '2px 6px' }}>▶ In Progress</button>
                    )}
                    {status !== 'done' && (
                      <button onClick={(e) => { e.stopPropagation(); moveTask(task.id, 'done'); }} style={{ fontSize: '11px', padding: '2px 6px' }}>✓ Done</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '8px', width: '400px' }}>
            <h2 style={{ marginTop: 0 }}>{editingTask ? 'Edit Task' : 'New Task'}</h2>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Title</label>
              <input 
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
              >
                {COLUMNS.map(c => <option key={c} value={c}>{c.replace('-', ' ')}</option>)}
              </select>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Priority</label>
              <select 
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Due Date</label>
              <input 
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Tags (comma separated)</label>
              <input 
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({...formData, tags: e.target.value})}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Assignee</label>
              <input 
                type="text"
                value={formData.assignee}
                onChange={(e) => setFormData({...formData, assignee: e.target.value})}
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowForm(false)}
                style={{ padding: '10px 20px', border: '1px solid #ddd', background: 'white', borderRadius: '4px', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                style={{ padding: '10px 20px', background: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
