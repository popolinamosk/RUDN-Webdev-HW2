import { Flex, Spin } from 'antd';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import type { Task } from '../types';
import StatusColumn from '../components/StatusColumn/StatusColumn';

const STATUS_LABELS: Record<number, string> = {
  0: 'К выполнению',
  1: 'В работе',
  2: 'Выполнено',
};

async function fetchTasks(): Promise<Task[]> {
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=15');
  return data.map((item: { id: number; title: string; completed: boolean }) => ({
    id: item.id,
    title: item.title,
    description: '',
    createdAt: new Date(),
    status: item.completed ? 2 : 0,
  }));
}

export default function BoardPage() {
  const queryClient = useQueryClient();
  const existing: Task[] = queryClient.getQueryData(['tasks-extra']) ?? [];

  const { data, isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    staleTime: Infinity,
  });

  if (isLoading) return <Spin size="large" style={{ margin: 32 }} />;

  const allTasks = [...(data ?? []), ...existing];

  return (
    <Flex gap={16} wrap="wrap">
      {[0, 1, 2].map((status) => (
        <StatusColumn
          key={status}
          title={STATUS_LABELS[status]}
          tasks={allTasks.filter((t) => t.status === status)}
        />
      ))}
    </Flex>
  );
}
