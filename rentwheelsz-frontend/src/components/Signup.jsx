import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2'; // Import SweetAlert2
import { TextField, Button, Container, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
    const [firstName, setFirstName] = useState(''); 
    const [lastName, setLastName] = useState('');  
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [address, setAddress] = useState('');
    const [role] = useState('CUSTOMER'); 
    const [error, setError] = useState('');

    const navigate = useNavigate(); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Check if passwords match
        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        try {
            await axios.post('http://localhost:8085/api/auth/register', { 
                firstName, 
                lastName,  
                email,
                password,
                phoneNumber,
                address,
                role,
            });

            // Use SweetAlert2 for successful signup
            Swal.fire({
                icon: 'success',
                title: 'Signed up successfully!',
                showConfirmButton: false,
                timer: 500,
            });


            setTimeout(() => navigate('/login'), 100); 

            
            setFirstName('');
            setLastName('');
            setEmail('');
            setPassword('');
            setConfirmPassword('');
            setPhoneNumber('');
            setAddress('');
            setError('');
        } catch (error) {
            console.error(error);

            // Use SweetAlert2 for error handling
            Swal.fire({
                icon: 'error',
                title: 'Error signing up!',
                text: error.response?.data || 'Unknown error',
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
                <h1 className="text-center font-semibold text-xl">SIGN UP</h1>
                <TextField
                    label="First Name"
                    variant="outlined"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    fullWidth
                    required
                />
                <TextField
                    label="Last Name"
                    variant="outlined"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    fullWidth
                    required
                />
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
                <TextField
                    label="Confirm Password"
                    type="password"
                    variant="outlined"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    fullWidth
                    required
                />
                <TextField
                    label="Phone Number"
                    variant="outlined"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    fullWidth
                    required
                />
                <TextField
                    label="Address"
                    variant="outlined"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    fullWidth
                    required
                />
                {error && <p className="text-red-500">{error}</p>} 

                <Button 
                    type="submit" 
                    variant="contained" 
                    color="primary"
                    className="mt-4"
                >
                    Sign Up
                </Button>
            </Box>
            <div className="text-center mt-4">
                <p>Already a user? <Link to="/login" className="text-blue-500 hover:underline">Login here</Link>.</p>
            </div>
        </Container>
    );
};

export default Signup;
