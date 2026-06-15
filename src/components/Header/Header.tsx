import { Button, Layout, Space, Typography } from 'antd';
import { AppstoreOutlined } from '@ant-design/icons';
import { useNavigate, Outlet } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();

  return (
    <Layout>
      <Layout.Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Space>
          <AppstoreOutlined style={{ fontSize: 20, color: 'white' }} />
          <Typography.Title level={4} style={{ color: 'white', margin: 0 }}>
            Доска задач
          </Typography.Title>
        </Space>
        <Space>
          <Button onClick={() => navigate('/board')}>Доска</Button>
          <Button onClick={() => navigate('/create')}>Создать задачу</Button>
        </Space>
      </Layout.Header>
      <Layout.Content style={{ padding: 24 }}>
        <Outlet />
      </Layout.Content>
    </Layout>
  );
}
