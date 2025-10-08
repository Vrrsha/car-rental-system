import React from "react";
import { Button, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import dayjs from "dayjs";

const BookingConfirmation = ({
  vehicle,
  startDate,
  endDate,
  onCancel,
  onProceed,
}) => {
  const calculateTotalAmount = () => {
    const start = dayjs(startDate);
    const end = dayjs(endDate);
    const numberOfDays = end.diff(start, "day") + 1; // Include end date
    return vehicle.pricePerDay * numberOfDays;
  };

  const totalAmount = calculateTotalAmount();

  return (
    <Dialog open={true} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>Booking Confirmation</DialogTitle>
      <DialogContent>
        {/* Vehicle Details */}
        <div className="mb-4">
          <h3 className="text-xl font-semibold">Vehicle Details</h3>
          <p><strong>Comapany Name:</strong> {vehicle.companyName}</p>
          <p><strong>Model:</strong> {vehicle.model}</p>
          <p><strong>Capacity:</strong> {vehicle.capacity} passengers</p>
          <p><strong>Per Day Price:</strong> ${vehicle.pricePerDay}</p>
        </div>

        {/* Booking Dates */}
        <div className="mb-4">
          <h3 className="text-xl font-semibold">Booking Dates</h3>
          <p><strong>Start Date:</strong> {dayjs(startDate).format("YYYY-MM-DD")}</p>
          <p><strong>End Date:</strong> {dayjs(endDate).format("YYYY-MM-DD")}</p>
        </div>

        {/* Total Amount */}
        <div className="mb-4">
          <h3 className="text-xl font-semibold">Total Amount</h3>
          <p><strong>${totalAmount}</strong></p>
        </div>

      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} color="secondary" variant="outlined">
          Cancel
        </Button>
        <Button onClick={() => onProceed(totalAmount)} color="primary" variant="contained">
          Proceed to Payment
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BookingConfirmation;
