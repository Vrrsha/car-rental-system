import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Container, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate(); // Initialize useNavigate for redirection
   

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        try {
            const response = await axios.post('http://localhost:8085/api/auth/login', {
                email,
                password,
            });
            console.log(response.data);
            console.log(response);
            // Store the token in localStorage
            localStorage.setItem('token', response.data);
            window.dispatchEvent(new Event('storage'));
           
                const token = localStorage.getItem('token');
                console.log(token);
                const res = await axios.get('http://localhost:8085/user/profile', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
    
                console.log(res);
    
                // Store userId in localStorage
                localStorage.setItem('userId', res.data.id);
                

            
            // Trigger a custom storage event to notify other components of the change
            window.dispatchEvent(new Event('storage'));
    
            // Show success alert
            Swal.fire({
                icon: 'success',
                title: 'Login successful!',
                showConfirmButton: false,
                timer: 1500
            });
    
            // Redirect to the home page
            navigate('/dashboard');
    
            // Clear input fields
            setEmail('');
            setPassword('');
        } catch (error) {
            // Handle error
            Swal.fire({
                icon: 'error',
                title: 'Error logging in',
                text: 'Invalid email or password. Please try again.',
            });
        }
    };
    
    return (
        <Container className="mt-10">
            <Box 
                component="form" 
                onSubmit={handleSubmit} 
                className="flex flex-col space-y-4 max-w-md mx-auto bg-white p-6 shadow-lg rounded-md"
            >
                <h1 className="text-center font-semibold text-xl">LOGIN</h1>
                <TextField
                    label="Email"
                    type="email"
                    variant="outlined"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    fullWidth
                    required
                />
                <TextField
                    label="Password"
                    type="password"
                    variant="outlined"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    fullWidth
                    required
                />

                <Button 
                    type="submit" 
                    variant="contained" 
                    color="primary"
                    className="mt-4"
                >
                    Login
                </Button>

                <Link to="/reset-link" className="text-blue-500 text-sm text-center mt-4">
                    Forgot Password?
                </Link>
            </Box>
        </Container>
    );
};

export default Login;
