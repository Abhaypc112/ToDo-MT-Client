import { Box, Button, MenuItem, Pagination, Stack, TextField, Typography } from '@mui/material';
import TodoCreateModal from '../modal/TodoCreateModal';
import { useEffect, useState } from 'react';
import TodoUpdateModal from '../modal/TodoUpdateModal';
import { createTodo, deleteTodo, getAllTodos, updateTodo } from '../../apis/todoApi';
import DeleteModal from '../modal/DeleteModal';
import { toast } from "react-toastify";

const currencies = [
  {
    value: 'all',
    label: 'All',
  },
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

const boxStyle = {
    width:'100%',
    minHeight:'70px',
    boxShadow:3,
    boxShadow: '0px 4px 10px rgba(178, 174, 174, 0.25)',
    borderRadius:2,
    border: 1,
    borderColor: 'rgba(178, 174, 174, 0.25)',
    p:2,
    display : "flex",
    justifyContent : "space-between",
    alignItems : "center",
}

const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [page, setPage] = useState(1);  
    const [totalPages, setTotalPages] = useState(1);
    useEffect(()=>{
        getAllTodos(page)
        .then((res) => {
            setTodos(res.todos)
            setTotalPages(res.pagination.totalPages)
        })
    },[page]);

    const fetchData = () => {
        getAllTodos(page)
        .then((res) => setTodos(res.todos))
    }

    const handleOnCreate = async(todoData) => {
        await createTodo(todoData)
        fetchData()
        toast.success("Todo Created");
    }

    const handleOnupdate = async(updatedData, todoId) => {
          await updateTodo(updatedData, todoId)
          fetchData()
          toast.success("Todo Updated");
    }

    async function handleDelete (todoId)  {
        await deleteTodo(todoId)
        fetchData()
        toast.success("Todo Deleted");
    }

   const handlePageChange = (_, value) => {
    setPage(value);
  };

  return (
    <div>
      <Box sx={{
        paddingTop : 5,
        width:'100%',
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        position:'relative',
        gap:3,
      }}>
        <Box sx={{
            width:'80%',
            display: 'flex',
            justifyContent:'space-between'
        }}>
            <TextField
                id="outlined-select-currency"
                select
                label="Select"
                defaultValue="all"
                sx={{
                    width : "200px", height:"55px"
                }}
                >
                {currencies.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                    {option.label}
                    </MenuItem>
                ))}
            </TextField>
            <TodoCreateModal data={{handleOnCreate}}/>
        </Box>
       {
           todos && todos.map((todo, index) => {
               return(
                <Box sx={{
                    width:'80%',
                    display :'flex',
                    justifyContent:'space-between',
                    gap:1,
                }}>
                 <Box key={index} sx={boxStyle}>
                    <Box sx={{
                        width:'50%'
                    }}>
                        <Typography variant="h5" gutterBottom>
                            {todo.title}
                        </Typography>
                        <Typography variant="p" gutterBottom>
                            {todo.description}
                        </Typography>
                    </Box>
                    <Typography variant="outlined"  sx={{
                        color : 'green',
                        marginRight:1
                    }}>{todo.status}</Typography>
                    <Box sx={{
                        display : 'flex',
                        gap:1,
                        alignItems:'center'
                    }}>
                        <TodoUpdateModal data={{title : todo.title, description:todo.description, status:todo.status, todoId: todo.id, handleOnupdate}}/>
                        <DeleteModal data={{handleDelete, todoId:todo.id}}/>
                    </Box>
                </Box>
        </Box>
            )
        })
       }
        <Stack spacing={2} sx={{ mt: 2 }}>
            <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            variant="outlined"
            shape="rounded"
            />
      </Stack>
      </Box>
    </div>
  )
}

export default Todo
