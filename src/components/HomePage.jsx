import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
} from "@mui/material";

const App = () => {
  const products = [
    {
      title: "Football",
      icon: "⚽",
      desc: "Premium football kits and accessories",
    },
    {
      title: "Basketball",
      icon: "🏀",
      desc: "Professional basketball collections",
    },
    {
      title: "Fitness",
      icon: "🏋️",
      desc: "Gym and fitness essentials",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden">

      {/* HERO SECTION */}
      <div className="hero-section relative">

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        {/* NAVBAR */}
        <AppBar
          position="static"
          sx={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(12px)",
            boxShadow: "none",
            zIndex: 20,
          }}
        >
          <Toolbar className="flex justify-between">

            <Typography
              variant="h4"
              className="font-extrabold tracking-[6px]"
            >
              SPORTIFY
            </Typography>

            <div className="hidden md:flex gap-4">

              <Button color="inherit">Home</Button>
              <Button color="inherit">Products</Button>
              <Button color="inherit">Shop</Button>
              <Button color="inherit">Contact</Button>

              <Button
                variant="contained"
                sx={{
                  background: "#ff5722",
                  borderRadius: "30px",
                  px: 3,
                  "&:hover": {
                    background: "#ff784e",
                    transform: "scale(1.05)",
                  },
                }}
              >
                Buy Now
              </Button>

            </div>

          </Toolbar>
        </AppBar>

        {/* HERO CONTENT */}
        <Container
          maxWidth="lg"
          className="relative z-20 flex flex-col justify-center items-center text-center min-h-screen text-white px-5"
        >

          <h1 className="hero-title text-5xl md:text-7xl font-extrabold uppercase">
            Sports Shop
          </h1>

          <p className="mt-6 text-lg md:text-2xl max-w-3xl fade-up">
            Upgrade your performance with premium sports products,
            stylish accessories, and professional fitness gear.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Button
              variant="contained"
              size="large"
              sx={{
                background: "#ff5722",
                borderRadius: "40px",
                px: 5,
                py: 1.5,
                fontWeight: "bold",
                "&:hover": {
                  background: "#ff784e",
                  transform: "translateY(-5px)",
                },
              }}
            >
              Explore More
            </Button>

            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: "white",
                color: "white",
                borderRadius: "40px",
                px: 5,
                py: 1.5,
                "&:hover": {
                  borderColor: "#ff5722",
                  color: "#ff5722",
                  transform: "scale(1.05)",
                },
              }}
            >
              View Collection
            </Button>

          </div>

        </Container>

      </div>

      {/* PRODUCT CARDS */}
      <div className="bg-gray-100 py-20 px-5">

        <Container maxWidth="lg">

          <Typography
            variant="h3"
            className="text-center font-bold mb-14"
          >
            Featured Categories
          </Typography>

          <Grid container spacing={4}>

            {products.map((item, index) => (
              <Grid item xs={12} md={4} key={index}>

                <Card
                  className="card-animation rounded-[25px]"
                  sx={{
                    background:
                      "linear-gradient(135deg, #ffffff, #f3f4f6)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  }}
                >

                  <CardContent className="text-center py-12 px-8">

                    <div className="text-7xl bounce">
                      {item.icon}
                    </div>

                    <Typography
                      variant="h5"
                      className="font-bold mt-5"
                    >
                      {item.title}
                    </Typography>

                    <Typography className="mt-4 text-gray-600">
                      {item.desc}
                    </Typography>

                    <Button
                      variant="contained"
                      sx={{
                        mt: 4,
                        background: "#ff5722",
                        borderRadius: "30px",
                        px: 4,
                        "&:hover": {
                          background: "#ff784e",
                        },
                      }}
                    >
                      Shop Now
                    </Button>

                  </CardContent>

                </Card>

              </Grid>
            ))}

          </Grid>

        </Container>

      </div>

      {/* CUSTOM CSS */}
      <style>{`

        .hero-section{
          background-image:
          url("https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1400");
          background-size: cover;
          background-position: center;
          animation: bgChange 15s infinite;
        }

        @keyframes bgChange{

          0%{
            background-image:
            url("https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1400");
          }

          33%{
            background-image:
            url("https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1400");
          }

          66%{
            background-image:
            url("https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1400");
          }

          100%{
            background-image:
            url("https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1400");
          }
        }

        .hero-title{
          animation: glow 2s infinite alternate;
        }

        @keyframes glow{

          from{
            letter-spacing: 5px;
            text-shadow: 0 0 10px #fff;
          }

          to{
            letter-spacing: 12px;
            text-shadow: 0 0 25px #ff5722;
          }
        }

        .fade-up{
          animation: fadeUp 2s ease;
        }

        @keyframes fadeUp{

          from{
            opacity:0;
            transform:translateY(40px);
          }

          to{
            opacity:1;
            transform:translateY(0);
          }
        }

        .card-animation{
          transition:0.5s;
        }

        .card-animation:hover{
          transform:translateY(-12px) scale(1.03);
        }

        .bounce{
          animation:bounce 2s infinite;
        }

        @keyframes bounce{

          0%,100%{
            transform:translateY(0);
          }

          50%{
            transform:translateY(-10px);
          }
        }

      `}</style>

    </div>
  );
};

export default App;