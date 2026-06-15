import { Button, Descriptions, Popconfirm, Space, Spin } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import type { Task } from '../types';

const STATUS_LABELS: Record<number, string> = {
  0: 'К выполнению',
  1: 'В работе',
  2: 'Выполнено',
};

export default function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  function getAllTasks(): Task[] {
    const base: Task[] = queryClient.getQueryData(['tasks']) ?? [];
    const extra: Task[] = queryClient.getQueryData(['tasks-extra']) ?? [];
    return [...base, ...extra];
  }

  const task = getAllTasks().find((t) => t.id === Number(id));

  if (!task) return <Spin size="large" style={{ margin: 32 }} />;

  function updateStatus(status: 0 | 1 | 2) {
    const base: Task[] = queryClient.getQueryData(['tasks']) ?? [];
    const extra: Task[] = queryClient.getQueryData(['tasks-extra']) ?? [];

    queryClient.setQueryData(['tasks'], base.map((t) => t.id === Number(id) ? { ...t, status } : t));
    queryClient.setQueryData(['tasks-extra'], extra.map((t) => t.id === Number(id) ? { ...t, status } : t));
    navigate('/board');
  }

  function deleteTask() {
    const base: Task[] = queryClient.getQueryData(['tasks']) ?? [];
    const extra: Task[] = queryClient.getQueryData(['tasks-extra']) ?? [];

    queryClient.setQueryData(['tasks'], base.filter((t) => t.id !== Number(id)));
    queryClient.setQueryData(['tasks-extra'], extra.filter((t) => t.id !== Number(id)));
    navigate('/board');
  }

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Descriptions title={`Задача #${task.id}`} bordered>
        <Descriptions.Item label="Название" span={3}>{task.title}</Descriptions.Item>
        <Descriptions.Item label="Описание" span={3}>{task.description || '—'}</Descriptions.Item>
        <Descriptions.Item label="Дата создания" span={3}>{task.createdAt.toLocaleString()}</Descriptions.Item>
        <Descriptions.Item label="Статус" span={3}>{STATUS_LABELS[task.status]}</Descriptions.Item>
      </Descriptions>
      <Space>
        {([0, 1, 2] as const).filter((s) => s !== task.status).map((s) => (
          <Button key={s} onClick={() => updateStatus(s)}>
            Перевести в "{STATUS_LABELS[s]}"
          </Button>
        ))}
        <Popconfirm title="Удалить задачу?" onConfirm={deleteTask} okText="Да" cancelText="Нет">
          <Button danger>Удалить</Button>
        </Popconfirm>
      </Space>
    </Space>
  );
}
