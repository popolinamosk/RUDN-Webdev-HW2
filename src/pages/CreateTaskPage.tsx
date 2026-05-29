import { Box, Button, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import type { Task } from '../types';

export default function CreateTaskPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  function handleCreate() {
    if (!title.trim()) return;

    const existing: Task[] = queryClient.getQueryData(['tasks-extra']) ?? [];
    const allTasks: Task[] = queryClient.getQueryData(['tasks']) ?? [];

    const maxId = Math.max(...allTasks.map((t) => t.id), ...existing.map((t) => t.id), 0);

    const newTask: Task = {
      id: maxId + 1,
      title,
      description,
      createdAt: new Date(),
      status: 0,
    };

    queryClient.setQueryData(['tasks-extra'], [...existing, newTask]);
    navigate('/board');
  }

  return (
    <Box sx={{ p: 4, maxWidth: 500 }}>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Новая задача
      </Typography>
      <TextField
        label="Название"
        fullWidth
        required
        sx={{ mb: 2 }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <TextField
        label="Описание"
        fullWidth
        multiline
        rows={4}
        sx={{ mb: 3 }}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <Button variant="contained" onClick={handleCreate}>
        Создать
      </Button>
    </Box>
  );
}
