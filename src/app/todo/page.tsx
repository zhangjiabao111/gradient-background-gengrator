'use client';

import { TodoList } from '@/components/todo/TodoList';

export default function TodoPage() {
  return (
    <div className="min-h-screen bg-background py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <TodoList />
    </div>
  );
}
