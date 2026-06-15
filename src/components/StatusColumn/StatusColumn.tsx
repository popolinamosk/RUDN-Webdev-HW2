import { Card } from 'antd';
import type { Task } from '../../types';
import TaskCard from '../TaskCard/TaskCard';

type Props = {
  title: string;
  tasks: Task[];
};

export default function StatusColumn({ title, tasks }: Props) {
  return (
    <Card title={title} style={{ minWidth: 280, flex: 1 }}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </Card>
  );
}
