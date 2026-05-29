import { Box, Button, ButtonGroup, Typography, Divider } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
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

  const fetched: Task[] = queryClient.getQueryData(['tasks']) ?? [];
  const extra: Task[] = queryClient.getQueryData(['tasks-extra']) ?? [];
  const allTasks = [...fetched, ...extra];

  const task = allTasks.find((t) => t.id === Number(id));

  if (!task) {
    return <Typography sx={{ p: 4 }}>Задача не найдена</Typography>;
  }

  function changeStatus(newStatus: 0 | 1 | 2) {
    const updateList = (list: Task[]) =>
      list.map((t) => (t.id === task!.id ? { ...t, status: newStatus } : t));

    queryClient.setQueryData(['tasks'], updateList(fetched));
    queryClient.setQueryData(['tasks-extra'], updateList(extra));
  }

  function deleteTask() {
    queryClient.setQueryData(['tasks'], fetched.filter((t) => t.id !== task!.id));
    queryClient.setQueryData(['tasks-extra'], extra.filter((t) => t.id !== task!.id));
    navigate('/board');
  }

  return (
    <Box sx={{ p: 4, maxWidth: 600 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Задача #{task.id}
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Typography><strong>Название:</strong> {task.title}</Typography>
      <Typography sx={{ mt: 1 }}><strong>Описание:</strong> {task.description || '—'}</Typography>
      <Typography sx={{ mt: 1 }}><strong>Дата создания:</strong> {task.createdAt.toLocaleString()}</Typography>
      <Typography sx={{ mt: 1 }}><strong>Статус:</strong> {STATUS_LABELS[task.status]}</Typography>

      <Box sx={{ mt: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 1 }}>Изменить статус:</Typography>
        <ButtonGroup variant="outlined">
          <Button onClick={() => changeStatus(0)} disabled={task.status === 0}>К выполнению</Button>
          <Button onClick={() => changeStatus(1)} disabled={task.status === 1}>В работе</Button>
          <Button onClick={() => changeStatus(2)} disabled={task.status === 2}>Выполнено</Button>
        </ButtonGroup>
      </Box>

      <Button variant="contained" color="error" sx={{ mt: 3 }} onClick={deleteTask}>
        Удалить задачу
      </Button>
    </Box>
  );
}
