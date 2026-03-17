'use client';

import { motion } from 'framer-motion';
import { Check, Trash2, Calendar } from 'lucide-react';
import { Todo } from '@/types/todo';
import { cn } from '@/lib/utils';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  low: 'bg-blue-100 text-blue-700 border-blue-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  high: 'bg-red-100 text-red-700 border-red-200',
};

const priorityLabels = {
  low: '低',
  medium: '中',
  high: '高',
};

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -100, scale: 0.9 }}
      whileHover={{ scale: 1.02 }}
      transition={{
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={cn(
        'group relative flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300',
        'bg-card hover:shadow-lg hover:border-primary/30',
        todo.completed && 'opacity-60 bg-muted/50'
      )}
    >
      {/* 完成按钮 */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => onToggle(todo.id)}
        className={cn(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300',
          todo.completed
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-muted-foreground/30 hover:border-primary'
        )}
      >
        {todo.completed && <Check className="w-4 h-4" />}
      </motion.button>

      {/* 内容区域 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span
            className={cn(
              'px-2 py-0.5 text-xs font-medium rounded-full border',
              priorityColors[todo.priority]
            )}
          >
            {priorityLabels[todo.priority]}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(todo.createdAt)}
          </span>
        </div>
        <p
          className={cn(
            'text-sm sm:text-base transition-all duration-300 break-all',
            todo.completed && 'line-through text-muted-foreground'
          )}
        >
          {todo.text}
        </p>
      </div>

      {/* 删除按钮 */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onDelete(todo.id)}
        className="flex-shrink-0 p-2 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-50 transition-all duration-200 opacity-0 group-hover:opacity-100"
      >
        <Trash2 className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
}
