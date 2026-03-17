import React, { useState, useEffect } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Check, Trash2, Plus, Edit, Save, X } from 'lucide-react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');

  // 从本地存储加载待办事项
  useEffect(() => {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  // 保存待办事项到本地存储
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // 添加待办事项
  const handleAddTodo = () => {
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: inputValue.trim(),
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  // 切换待办事项完成状态
  const handleToggleTodo = (id: string) => {
    setTodos(
      todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 删除待办事项
  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // 开始编辑待办事项
  const handleEditTodo = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingValue(todo.text);
  };

  // 保存编辑的待办事项
  const handleSaveEdit = () => {
    if (editingId && editingValue.trim()) {
      setTodos(
        todos.map(todo => 
          todo.id === editingId ? { ...todo, text: editingValue.trim() } : todo
        )
      );
      setEditingId(null);
      setEditingValue('');
    }
  };

  // 取消编辑
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingValue('');
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">待办事项</h1>
      
      {/* 添加待办事项 */}
      <div className="flex gap-2 mb-6">
        <Input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="添加新的待办事项..."
          className="flex-1"
          onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
        />
        <Button onClick={handleAddTodo}>
          <Plus className="w-4 h-4 mr-1" />
          添加
        </Button>
      </div>

      {/* 待办事项列表 */}
      <div className="space-y-3">
        {todos.map(todo => (
          <div
            key={todo.id}
            className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-sm border border-gray-200 transition-all duration-300 hover:shadow-md"
          >
            {/* 完成状态按钮 */}
            <button
              onClick={() => handleToggleTodo(todo.id)}
              className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Check
                className={`w-5 h-5 ${todo.completed ? 'text-green-500' : 'text-gray-300'}`}
              />
            </button>

            {/* 待办事项文本或编辑输入框 */}
            {editingId === todo.id ? (
              <div className="flex-1 flex gap-2">
                <Input
                  type="text"
                  value={editingValue}
                  onChange={(e) => setEditingValue(e.target.value)}
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit()}
                  autoFocus
                />
                <Button size="sm" onClick={handleSaveEdit}>
                  <Save className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <span
                className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}
              >
                {todo.text}
              </span>
            )}

            {/* 操作按钮 */}
            {editingId !== todo.id && (
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEditTodo(todo)}
                  className="text-blue-500 hover:text-blue-700"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        ))}

        {/* 空状态 */}
        {todos.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>还没有待办事项，添加一个吧！</p>
          </div>
        )}
      </div>

      {/* 统计信息 */}
      {todos.length > 0 && (
        <div className="mt-6 text-sm text-gray-500">
          已完成: {todos.filter(todo => todo.completed).length} / 总计: {todos.length}
        </div>
      )}
    </div>
  );
};

export default TodoApp;