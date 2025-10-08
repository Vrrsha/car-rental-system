import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { Button, TextField, Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const UserProfile = () => {
    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); 

    // Function to fetch user profile
    const fetchUserProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:8085/user/profile', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setUser(response.data);
        } catch (err) {
            setError('Failed to fetch user profile');
        } finally {
            setLoading(false);
        }
    };

    // Function to update user profile
    const updateUserProfile = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await axios.put('http://localhost:8085/user/profile', user, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            Swal.fire({
                icon: 'success',
                title: 'Profile Updated!',
                text: 'Your profile has been updated successfully.'
            });
        } catch (err) {
            setError('Failed to update user profile');
        }
    };

    // Function to delete user profile
    const deleteUserProfile = async () => {
        const confirmDelete = await Swal.fire({
            title: 'Are you sure?',
            text: 'This action cannot be undone!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'No, cancel!'
        });

        if (confirmDelete.isConfirmed) {
            try {
                const token = localStorage.getItem('token');
                await axios.delete('http://localhost:8085/user/profile', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                Swal.fire({
                    icon: 'success',
                    title: 'Profile Deleted!',
                    text: 'Your profile has been deleted successfully.'
                });
                localStorage.removeItem('token');
                window.dispatchEvent(new Event('storage'));
                navigate("/");
                // Optionally redirect or log out the user here
            } catch (err) {
                setError('Failed to delete user profile');
            }
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <Paper elevation={3} className="p-5 max-w-md mx-auto mt-10">
            <Typography variant="h5" className="mb-4">User Profile</Typography>
            <form onSubmit={updateUserProfile} className="mb-4">
                <TextField
                    label="First Name"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={user.firstName}
                    onChange={(e) => setUser({ ...user, firstName: e.target.value })}
                />
                <TextField
                    label="Last Name"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={user.lastName}
                    onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                />
                <TextField
                    label="Email"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={user.email}
                    disabled
                />
                <TextField
                    label="Address"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={user.address}
                    onChange={(e) => setUser({ ...user, address: e.target.value })}
                />
                <TextField
                    label="Phone Number"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={user.phoneNumber}
                    onChange={(e) => setUser({ ...user, phoneNumber: e.target.value })}
                />
                
                <Button type="submit" variant="contained" color="primary" className="mt-3">
                    Update Profile
                </Button>
            </form>
            <Button onClick={deleteUserProfile} variant="contained" color="secondary" className="mt-4 ml-2">
                Delete Profile
            </Button>
        </Paper>
    );
};

export default UserProfile;
