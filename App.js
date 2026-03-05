import React from 'react';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import DashboardStats from './components/DashboardStats';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <h1>TaskFlow</h1>
          <p>Streamline your workflow with modern task management</p>
        </header>
        
        <DashboardStats />
        
        <div className="app-main">
          <aside className="app-sidebar">
            <TaskForm />
          </aside>
          
          <main className="app-content">
            <TaskFilters />
            <TaskList />
          </main>
        </div>
      </div>
    </Provider>
  );
}

export default App;