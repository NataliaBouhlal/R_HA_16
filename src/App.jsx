import { useState } from 'react'
import {AppBar, Toolbar, Typography, Button, Container, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material"
import './App.css'

function App() {
   const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
const handleAgree = () => {
    setOpen(false);
  };
  return (
    <div>
     
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
           My Material UI App
          </Typography>
        </Toolbar>
      </AppBar>

    
      <Container sx={{ marginTop: 4 }}>
        <Typography variant="h4" gutterBottom>
          Добро пожаловать в наше приложение!
        </Typography>

        <Button variant="contained" color="primary" onClick={handleClickOpen}>
          Открыть диалоговое меню
        </Button>

 
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Использовать Material UI?</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Это пример диалогового окна с Material UI. Вы можите настроить его по своему усмотрению
            </DialogContentText>
          </DialogContent>
            <DialogActions>
            <Button onClick={handleClose} color="secondary">
              Отмена
            </Button>
            <Button onClick={handleAgree} color="primary">
              Согласен
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </div>
  );
}

export default App;
