import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 10,
  p: 4,
  borderRadius:2
};

export default function TodoCreateModal({data}) {
    const {handleOnCreate} = data;
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [todoData, setTodoData] = React.useState({
    title : "",
    description : "",
  })

  const handleOnchange = (event) => {
        const {name, value} = event.target;
        setTodoData({...todoData,[name]:value})
      }
    

  return (
    <div>
      <Button onClick={handleOpen} variant="contained" sx={{width : "200px", height:"55px"}} >Create todo</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
            <Typography variant="h5" gutterBottom>
                Create todo
            </Typography>
          <TextField onChange={(e)=>handleOnchange(e)} name='title' id="outlined-basic" label="Enter title" variant="outlined" sx={{
                width:'100%',
                height:'100px',
                borderRadius:2
            }}>
            </TextField>
            <TextField
                id="outlined-multiline-static"
                name='description'
                label="Description"
                onChange={(e)=>handleOnchange(e)}
                multiline
                rows={2}
                sx={{
                    width:'100%',
                    height:'100px',
                    borderRadius:2
                }}
            />
            <Button onClick={() => {handleOnCreate(todoData),  handleClose()}} variant="contained" sx={{width : "100%", height:"55px"}} >Add</Button>
        </Box>
      </Modal>
    </div>
  );
}
