import { Box, Paper, Typography } from '@mui/material';
import type { Task } from '../../types';
import TaskCard from '../TaskCard/TaskCard';

type Props = {
  title: string;
  tasks: Task[];
};

export default function StatusColumn({ title, tasks }: Props) {
  return (
    <Paper sx={{ p: 2, minWidth: 280, flex: 1 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Box>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </Box>
    </Paper>
  );
}
