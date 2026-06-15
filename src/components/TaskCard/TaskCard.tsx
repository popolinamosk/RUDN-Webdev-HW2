import { Card, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import type { Task } from '../../types';

type Props = {
  task: Task;
};

export default function TaskCard({ task }: Props) {
  const navigate = useNavigate();

  return (
    <Card size="small" style={{ marginBottom: 8 }}>
      <Typography.Link onClick={() => navigate(`/task/${task.id}`)}>
        #{task.id}
      </Typography.Link>
      <Typography.Text> {task.title}</Typography.Text>
    </Card>
  );
}
