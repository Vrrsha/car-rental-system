import React from 'react';
import { Container, Typography, Button, Box, Grid, Paper, Avatar } from '@mui/material';
import { Link } from 'react-router-dom';
import { CheckCircle, LocalOffer, Support, Star, DirectionsCar, CarRental } from '@mui/icons-material';

const Home = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        py: 8,
        px: 2,
      }}
    >
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box
          sx={{
            background: 'linear-gradient(to right, #3a7bd5, #00d2ff)',
            borderRadius: 4,
            p: { xs: 3, md: 6 },
            mb: 8,
            boxShadow: 3,
            color: 'white',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            '&:before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'url(https://cdn.pixabay.com/photo/2016/11/22/23/44/porsche-1851246_1280.jpg) center/cover',
              opacity: 0.15,
            }
          }}
        >
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 800,
              position: 'relative',
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              textShadow: '1px 1px 3px rgba(0,0,0,0.2)'
            }}
          >
            RentWheelz
          </Typography>
          
          <Typography 
            variant="h5" 
            component="p" 
            sx={{ 
              mb: 4, 
              position: 'relative',
              fontWeight: 300,
              fontSize: { xs: '1.2rem', md: '1.5rem' }
            }}
          >
            Premium car rental service at affordable prices
          </Typography>

          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', position: 'relative' }}>
            <Link to="/signup" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontWeight: 'bold',
                  borderRadius: '50px',
                  boxShadow: 3,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 6,
                  },
                  transition: 'all 0.3s ease'
                }}
                startIcon={<CarRental />}
              >
                Book Now
              </Button>
            </Link>
            
            <Link to="/explore" style={{ textDecoration: 'none' }}>
              <Button
                variant="outlined"
                color="inherit"
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontWeight: 'bold',
                  borderRadius: '50px',
                  borderWidth: '2px',
                  '&:hover': {
                    borderWidth: '2px',
                    backgroundColor: 'rgba(255,255,255,0.1)'
                  },
                  transition: 'all 0.3s ease'
                }}
                startIcon={<DirectionsCar />}
              >
                Browse Fleet
              </Button>
            </Link>
          </Box>
        </Box>

        {/* Features Section */}
        <Box mb={10}>
          <Typography 
            variant="h4" 
            component="h2" 
            fontWeight={700} 
            textAlign="center" 
            mb={2}
            sx={{
              position: 'relative',
              '&:after': {
                content: '""',
                display: 'block',
                width: '80px',
                height: '4px',
                background: 'linear-gradient(to right, #3a7bd5, #00d2ff)',
                margin: '16px auto 0',
                borderRadius: '2px'
              }
            }}
          >
            Why Choose RentWheelz?
          </Typography>
          
          <Typography variant="body1" color="text.secondary" textAlign="center" mb={6} maxWidth="md" mx="auto">
            We provide exceptional service with a fleet of well-maintained vehicles to make your journey comfortable and memorable.
          </Typography>
          
          <Grid container spacing={4}>
            {[
              {
                icon: <CheckCircle color="primary" sx={{ fontSize: 50 }} />,
                title: "Wide Selection",
                description: "From economy cars to luxury vehicles, we have options for every need and budget."
              },
              {
                icon: <LocalOffer color="primary" sx={{ fontSize: 50 }} />,
                title: "Best Prices",
                description: "Competitive rates with no hidden fees and exclusive member discounts."
              },
              {
                icon: <Support color="primary" sx={{ fontSize: 50 }} />,
                title: "24/7 Support",
                description: "Our customer service team is always available to assist you."
              },
              {
                icon: <Star color="primary" sx={{ fontSize: 50 }} />,
                title: "Premium Quality",
                description: "All vehicles undergo rigorous maintenance checks before each rental."
              }
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Paper 
                  elevation={0} 
                  sx={{ 
                    p: 4, 
                    textAlign: 'center', 
                    height: '100%',
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: 3,
                    }
                  }}
                >
                  <Box mb={2}>{feature.icon}</Box>
                  <Typography variant="h6" fontWeight={600} mb={2}>{feature.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{feature.description}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Testimonials Section */}
        <Box mb={10} textAlign="center">
          <Typography 
            variant="h4" 
            component="h2" 
            fontWeight={700} 
            mb={6}
            sx={{
              position: 'relative',
              '&:after': {
                content: '""',
                display: 'block',
                width: '80px',
                height: '4px',
                background: 'linear-gradient(to right, #3a7bd5, #00d2ff)',
                margin: '16px auto 0',
                borderRadius: '2px'
              }
            }}
          >
            What Our Customers Say
          </Typography>
          
          <Grid container spacing={4}>
            {[
              {
                name: "Sarah Johnson",
                role: "Business Traveler",
                avatar: "S",
                rating: 5,
                comment: "RentWheelz made my business trip so much easier. The car was clean and ready when I arrived."
              },
              {
                name: "Michael Chen",
                role: "Family Vacation",
                avatar: "M",
                rating: 5,
                comment: "Great service and reasonable prices. We rented a minivan for our family trip and it was perfect."
              },
              {
                name: "David Wilson",
                role: "Weekend Getaway",
                avatar: "D",
                rating: 4,
                comment: "Smooth rental process and friendly staff. Will definitely use RentWheelz again."
              }
            ].map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper sx={{ p: 4, height: '100%', borderRadius: 3 }}>
                  <Box display="flex" alignItems="center" mb={2}>
                    <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>{testimonial.avatar}</Avatar>
                    <Box>
                      <Typography fontWeight={600}>{testimonial.name}</Typography>
                      <Typography variant="body2" color="text.secondary">{testimonial.role}</Typography>
                    </Box>
                  </Box>
                  <Box mb={2}>
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        sx={{ 
                          color: i < testimonial.rating ? '#ffc107' : '#e0e0e0',
                          fontSize: '1.2rem'
                        }} 
                      />
                    ))}
                  </Box>
                  <Typography fontStyle="italic" color="text.secondary">
                    "{testimonial.comment}"
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Final CTA */}
        <Box 
          sx={{
            background: 'linear-gradient(to right, #3a7bd5, #00d2ff)',
            borderRadius: 3,
            p: 6,
            textAlign: 'center',
            color: 'white'
          }}
        >
          <Typography variant="h4" component="h2" fontWeight={700} mb={2}>
            Ready for Your Next Adventure?
          </Typography>
          <Typography variant="body1" mb={4} sx={{ opacity: 0.9 }}>
            Join thousands of satisfied customers and experience the RentWheelz difference today.
          </Typography>
          <Link to="/signup" style={{ textDecoration: 'none' }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              sx={{
                px: 6,
                py: 1.5,
                fontWeight: 'bold',
                borderRadius: '50px',
                boxShadow: 3,
                '&:hover': {
                  transform: 'scale(1.05)',
                  boxShadow: 6,
                },
                transition: 'all 0.3s ease'
              }}
            >
              Get Started Now
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;