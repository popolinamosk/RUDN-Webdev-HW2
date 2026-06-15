import { Button, Form, Input } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import type { Task } from '../types';

export default function CreateTaskPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  function handleCreate(values: { title: string; description: string }) {
    const existing: Task[] = queryClient.getQueryData(['tasks-extra']) ?? [];
    const allTasks: Task[] = queryClient.getQueryData(['tasks']) ?? [];

    const maxId = Math.max(...allTasks.map((t) => t.id), ...existing.map((t) => t.id), 0);

    const newTask: Task = {
      id: maxId + 1,
      title: values.title,
      description: values.description ?? '',
      createdAt: new Date(),
      status: 0,
    };

    queryClient.setQueryData(['tasks-extra'], [...existing, newTask]);
    navigate('/board');
  }

  return (
    <Form layout="vertical" onFinish={handleCreate} style={{ maxWidth: 500 }}>
      <Form.Item label="Название" name="title" rules={[{ required: true, message: 'Введите название' }]}>
        <Input />
      </Form.Item>
      <Form.Item label="Описание" name="description">
        <Input.TextArea rows={4} />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Создать
        </Button>
      </Form.Item>
    </Form>
  );
}
