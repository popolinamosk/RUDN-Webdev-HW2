import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { useNavigate, Outlet } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <DashboardIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Доска задач
          </Typography>
          <Button color="inherit" onClick={() => navigate('/board')}>
            Доска
          </Button>
          <Button color="inherit" onClick={() => navigate('/create')}>
            Создать задачу
          </Button>
        </Toolbar>
      </AppBar>
      <Outlet />
    </>
  );
}
