'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ListTodo, CheckCircle2, Circle, Trash2, Sparkles } from 'lucide-react';
import { Todo, FilterType, TodoStats } from '@/types/todo';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { TodoItem } from './TodoItem';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export function TodoList() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [priority, setPriority] = useState<Todo['priority']>('medium');

  // 计算统计数据
  const stats: TodoStats = useMemo(() => {
    const completed = todos.filter((t) => t.completed).length;
    return {
      total: todos.length,
      completed,
      active: todos.length - completed,
    };
  }, [todos]);

  // 过滤后的待办事项
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed);
      case 'completed':
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // 添加待办事项
  const addTodo = useCallback(() => {
    if (!inputValue.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: inputValue.trim(),
      completed: false,
      createdAt: Date.now(),
      priority,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setInputValue('');
  }, [inputValue, priority, setTodos]);

  // 切换完成状态
  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },
    [setTodos]
  );

  // 删除待办事项
  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    },
    [setTodos]
  );

  // 清除已完成的待办事项
  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, [setTodos]);

  // 处理回车键
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const filterButtons: { type: FilterType; label: string; icon: React.ReactNode }[] = [
    { type: 'all', label: '全部', icon: <ListTodo className="w-4 h-4" /> },
    { type: 'active', label: '进行中', icon: <Circle className="w-4 h-4" /> },
    { type: 'completed', label: '已完成', icon: <CheckCircle2 className="w-4 h-4" /> },
  ];

  const priorityOptions: { value: Todo['priority']; label: string; color: string }[] = [
    { value: 'low', label: '低', color: 'bg-blue-500' },
    { value: 'medium', label: '中', color: 'bg-yellow-500' },
    { value: 'high', label: '高', color: 'bg-red-500' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* 标题区域 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-4">
          <ListTodo className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">待办事项</h1>
        <p className="text-muted-foreground">管理你的任务，提高效率</p>
      </motion.div>

      {/* 统计卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4 mb-6"
      >
        <div className="bg-card rounded-xl p-4 text-center border border-border">
          <div className="text-2xl font-bold text-foreground">{stats.total}</div>
          <div className="text-xs text-muted-foreground">总任务</div>
        </div>
        <div className="bg-card rounded-xl p-4 text-center border border-border">
          <div className="text-2xl font-bold text-yellow-600">{stats.active}</div>
          <div className="text-xs text-muted-foreground">进行中</div>
        </div>
        <div className="bg-card rounded-xl p-4 text-center border border-border">
          <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          <div className="text-xs text-muted-foreground">已完成</div>
        </div>
      </motion.div>

      {/* 输入区域 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-xl p-4 border border-border shadow-sm mb-6"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Input
              type="text"
              placeholder="添加新的待办事项..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className="pr-4"
            />
          </div>
          <div className="flex gap-2">
            {/* 优先级选择 */}
            <div className="flex gap-1 bg-muted rounded-lg p-1">
              {priorityOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setPriority(option.value)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200',
                    priority === option.value
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <span className={cn('inline-block w-2 h-2 rounded-full mr-1', option.color)} />
                  {option.label}
                </button>
              ))}
            </div>
            <Button onClick={addTodo} disabled={!inputValue.trim()} className="gap-2">
              <Plus className="w-4 h-4" />
              添加
            </Button>
          </div>
        </div>
      </motion.div>

      {/* 过滤器 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap items-center justify-between gap-4 mb-4"
      >
        <div className="flex gap-1 bg-muted rounded-lg p-1">
          {filterButtons.map(({ type, label, icon }) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200',
                filter === type
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>

        {stats.completed > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCompleted}
            className="text-muted-foreground hover:text-red-500 gap-2"
          >
            <Trash2 className="w-4 h-4" />
            清除已完成
          </Button>
        )}
      </motion.div>

      {/* 待办事项列表 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="space-y-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-12"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Sparkles className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                {filter === 'all'
                  ? '还没有待办事项，添加一个吧！'
                  : filter === 'active'
                  ? '没有进行中的任务'
                  : '没有已完成的任务'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 底部提示 */}
      {todos.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center text-xs text-muted-foreground"
        >
          提示：点击圆圈标记完成，悬停显示删除按钮
        </motion.div>
      )}
    </div>
  );
}
