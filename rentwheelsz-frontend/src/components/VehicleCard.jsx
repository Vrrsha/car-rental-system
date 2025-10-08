import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  CardMedia,
  Button,
  Box,
  Rating,
} from '@mui/material';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import BookingConfirmation from './BookingConfirmation';

const VehicleCard = ({ vehicle }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const navigate = useNavigate();

  const handleBooking = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      Swal.fire({
        title: 'Not Authenticated',
        text: 'Please log in or sign up to book a vehicle.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Go to Login',
        cancelButtonText: 'Cancel',
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login');
        }
      });
    } else {
      const defaultStartDate = new Date().toISOString().split('T')[0];
      const defaultEndDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

      setStartDate(defaultStartDate);
      setEndDate(defaultEndDate);
      setIsConfirming(true);
    }
  };

  const handleCancelConfirmation = () => {
    setIsConfirming(false);
  };

  const handleProceedToPayment = (totalAmount) => {
    setIsConfirming(false);
    navigate('/payment', { state: { totalAmount, vehicleId: vehicle.id } });
  };

  return (
    <>
      <Card
        sx={{
          width: 300,
          margin: 2,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 4,
          borderRadius: 2,
        }}
      >
        <CardMedia
          component="img"
          height="180"
          image={vehicle.imageUrl}
          alt={`${vehicle.companyName} ${vehicle.model}`}
          sx={{ objectFit: 'cover', borderRadius: '8px 8px 0 0' }}
        />

        <CardContent sx={{ flexGrow: 1, paddingBottom: 1 }}>
          <Typography variant="h6" fontWeight="bold">
            {vehicle.companyName} {vehicle.model}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manufacturing Year: {vehicle.manufacturingYear}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Number Plate: {vehicle.numberPlate}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Capacity: {vehicle.capacity} people
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Price/Day: ${vehicle.pricePerDay}
          </Typography>

          <Box display="flex" alignItems="center" mt={1}>
            <Typography variant="body2" mr={1}>
              Rating:
            </Typography>
            <Rating
              name="vehicle-rating"
              value={vehicle.rating}
              readOnly
              precision={0.1}
              size="small"
            />
            <Typography variant="body2" ml={0.5}>
              ({vehicle.rating})
            </Typography>
          </Box>
        </CardContent>

        <Box textAlign="center" mb={2}>
          <Button
            variant="contained"
            color="success"
            onClick={handleBooking}
            sx={{ textTransform: 'none' }}
          >
            Book Now
          </Button>
        </Box>
      </Card>

      {/* Booking Confirmation Modal */}
      {isConfirming && (
        <BookingConfirmation
          vehicle={vehicle}
          startDate={startDate}
          endDate={endDate}
          onCancel={handleCancelConfirmation}
          onProceed={handleProceedToPayment}
        />
      )}
    </>
  );
};

export default VehicleCard;
