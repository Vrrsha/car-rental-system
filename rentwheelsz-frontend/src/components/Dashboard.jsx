import React from 'react';
import { Container, Typography } from '@mui/material';

const Dashboard = () => {
    return (
        <Container 
            maxWidth="md" 
            style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center', 
                height: '100vh' 
            }}
        >
            <Typography variant="h3" gutterBottom>
                Welcome to RentWheelz!
            </Typography>
            <Typography variant="h6" gutterBottom>
                Explore.
            </Typography>
        </Container>
    );
};

export default Dashboard;
