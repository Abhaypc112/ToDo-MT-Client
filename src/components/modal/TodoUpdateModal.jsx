import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { MenuItem, TextField } from '@mui/material';
import { updateTodo } from '../../apis/todoApi';

const currencies = [
  {
    value: 'pending',
    label: 'Pending',
  },
  {
    value: 'progress',
    label: 'Progress',
  },
  {
    value: 'completed',
    label: 'Completed',
  },
];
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

export default function TodoUpdateModal({data}) {
  const {title, description, status, todoId, handleOnupdate} = data;
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
    const [updatedData, setUpdatedData] = React.useState({
      title : title,
      description : description,
      status :status
    })
  
    const handleOnchange = (event) => {
          const {name, value} = event.target;
          setUpdatedData({...updatedData,[name]:value})
        }
      

  return (
    <div>
      <Button onClick={handleOpen} variant="contained" sx={{backgroundColor:'blue'}}>Edit</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
            <Typography variant="h5" gutterBottom>
                Edit todo
            </Typography>
          <TextField onChange={(e) => handleOnchange(e)} id="outlined-basic" name='title' label="Enter title" variant="outlined" defaultValue={title} sx={{
                width:'100%',
                height:'100px',
                borderRadius:2
            }}>
            </TextField>
            <TextField
                id="outlined-multiline-static"
                label="Description"
                name='description'
                multiline
                rows={2}
                onChange={(e) => handleOnchange(e)}
                defaultValue={description}
                sx={{
                    width:'100%',
                    height:'100px',
                    borderRadius:2,
                    marginBottom:3
                }}
            />
             <TextField
                id="outlined-select-currency"
                select
                label="Select"
                name='status'
                onChange={(e) => handleOnchange(e)}
                defaultValue={status}
                sx={{
                    width : "100%", height:"55px",marginBottom:5
                }}
                >
                {currencies.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                    {option.label}
                    </MenuItem>
                ))}
            </TextField>
            <Button onClick={()=>{handleOnupdate(updatedData, todoId), handleClose()}} variant="contained" sx={{width : "100%", height:"55px"}} >Update</Button>
        </Box>
      </Modal>
    </div>
  );
}
