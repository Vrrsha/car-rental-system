import React, { useState, useEffect } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TextField, Button, Typography, Box, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const DateSearch = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const navigate = useNavigate();

  // Fetch stored dates from localStorage when the component mounts
  useEffect(() => {
    const storedStartDate = localStorage.getItem("startDate");
    const storedEndDate = localStorage.getItem("endDate");

    if (storedStartDate) {
      setStartDate(dayjs(storedStartDate)); // Convert string to Dayjs object
    }
    if (storedEndDate) {
      setEndDate(dayjs(storedEndDate)); // Convert string to Dayjs object
    }
  }, []);

  const handleSearch = () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end dates.");
      return;
    }

    // Save dates to localStorage as strings in YYYY-MM-DD format
    localStorage.setItem("startDate", startDate.format("YYYY-MM-DD"));
    localStorage.setItem("endDate", endDate.format("YYYY-MM-DD"));

    // Navigate to the cars page
    navigate("/cars");
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "90vh",
          backgroundColor: "#f0f4f8",
          padding: 2,
        }}
      >
        <Paper
          elevation={4}
          sx={{
            width: "100%",
            maxWidth: 500,
            padding: 4,
            borderRadius: 3,
            backgroundColor: "white",
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
          }}
        >
          {/* Heading */}
          <Typography
            variant="h5"
            sx={{ textAlign: "center", fontWeight: "bold", mb: 2, color: "#333" }}
          >
            Search for Available Vehicles
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="body1"
            sx={{ textAlign: "center", color: "#666", mb: 4 }}
          >
            Select the start and end dates to find vehicles available during
            your specified time.
          </Typography>

          {/* Form Section */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Start Date */}
            <DatePicker
  label="Start Date"
  value={startDate}
  onChange={(date) => setStartDate(date)}
  minDate={dayjs()} // Restrict to today onwards
  renderInput={(params) => <TextField {...params} />}
/>
<DatePicker
  label="End Date"
  value={endDate}
  onChange={(date) => setEndDate(date)}
  minDate={startDate || dayjs()} // Restrict to today or the selected start date
  renderInput={(params) => <TextField {...params} />}
/>


            {/* Search Button */}
            <Button
              variant="contained"
              color="primary"
              onClick={handleSearch}
              size="large"
              sx={{
                textTransform: "none",
                fontWeight: "bold",
                py: 1.5,
                backgroundColor: "#007bff",
                "&:hover": { backgroundColor: "#0056b3" },
              }}
            >
              Search Available Vehicles
            </Button>
          </Box>
        </Paper>
      </Box>
    </LocalizationProvider>
  );
};

export default DateSearch;
