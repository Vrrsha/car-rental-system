import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import VehicleCard from './VehicleCard';
import { CircularProgress, TextField, Select, MenuItem, Button } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

const VehicleList = () => {
  const [vehicles, setVehicles] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [sortByPrice, setSortByPrice] = useState('');
  const [capacity, setCapacity] = useState('');
  const [rating, setRating] = useState('');

  // Initialize startDate and endDate from localStorage or use default values
  const [startDate, setStartDate] = useState(
    dayjs(localStorage.getItem('startDate')) || dayjs()
  );
  const [endDate, setEndDate] = useState(
    dayjs(localStorage.getItem('endDate')) || dayjs()
  );

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    try {
      console.log('Fetching vehicles with startDate:', startDate.format('YYYY-MM-DD'), 'endDate:', endDate.format('YYYY-MM-DD'));
      const response = await axios.get('http://localhost:8085/api/vehicles/available', {
        params: {
          companyName: companyName || undefined,
          sortBy: sortByPrice || undefined,
          capacity: capacity || undefined,
          rating: rating || undefined,
          startDate: startDate.format('YYYY-MM-DD'),
          endDate: endDate.format('YYYY-MM-DD'),
        }
      });
      setVehicles(response.data);
      setError(null);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
      setError("Failed to fetch vehicles. Please try again later.");
    }
    setLoading(false);
  }, [companyName, sortByPrice, capacity, rating, startDate, endDate]);

  useEffect(() => {
    if (startDate && endDate) {
      fetchVehicles();
    }
  }, [startDate, endDate, fetchVehicles]);

  // Save startDate and endDate to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('startDate', startDate.format('YYYY-MM-DD'));
  }, [startDate]);

  useEffect(() => {
    localStorage.setItem('endDate', endDate.format('YYYY-MM-DD'));
  }, [endDate]);

  const handleClearFilters = () => {
    setCompanyName('');
    setSortByPrice('');
    setCapacity('');
    setRating('');
    setStartDate(dayjs()); // Reset startDate to current date
    setEndDate(dayjs()); // Reset endDate to current date
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700 ">Explore Our Vehicles</h1>
        <div className="flex gap-4 justify-end">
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

        </div>
        <div className="flex gap-12">
          <div className="w-full sm:w-1/3 md:w-1/4 bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Filters</h2>
            <div className="flex flex-col gap-4">
              <TextField
                label="Company Name"
                variant="outlined"
                fullWidth
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
              <Select
                label="Sort by Price"
                value={sortByPrice}
                onChange={(e) => setSortByPrice(e.target.value)}
                displayEmpty
                variant="outlined"
                fullWidth
              >
                <MenuItem value="">
                  <em>Sort by Price</em>
                </MenuItem>
                <MenuItem value="asc">Price: Low to High</MenuItem>
                <MenuItem value="desc">Price: High to Low</MenuItem>
              </Select>
              <Select
                label="Capacity"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                displayEmpty
                variant="outlined"
                fullWidth
              >
                <MenuItem value="">
                  <em>Select Capacity</em>
                </MenuItem>
                <MenuItem value="4">4</MenuItem>
                <MenuItem value="5">5</MenuItem>
                <MenuItem value="7">7</MenuItem>
              </Select>
              <Select
                label="Max Rating"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                displayEmpty
                variant="outlined"
                fullWidth
              >
                <MenuItem value="">
                  <em>Select Rating</em>
                </MenuItem>
                <MenuItem value="5">5 Stars</MenuItem>
                <MenuItem value="4">4 Stars & above</MenuItem>
                <MenuItem value="3">3 Stars & above</MenuItem>
              </Select>
            </div>
            <div className="flex justify-end mt-4">
              <Button
                onClick={handleClearFilters}
                variant="contained"
                color="secondary"
                className="bg-red-500 text-white hover:bg-red-700"
              >
                Clear Filters
              </Button>
            </div>
          </div>
          <div className="w-full">
            {loading ? (
              <div className="flex justify-center items-center h-40">
                <CircularProgress />
              </div>
            ) : error ? (
              <p className="text-red-500 text-center mb-4">{error}</p>
            ) : (
              <div className="grid gap-2 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {vehicles.length > 0 ? (
                  vehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                  ))
                ) : (
                  <p className="text-gray-500 text-center w-full">
                    No vehicles found with the selected filters.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </LocalizationProvider>
  );
};

export default VehicleList;
