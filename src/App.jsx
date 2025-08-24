// App.jsx
import { ChakraProvider, Box, Flex, Grid, Button, extendTheme } from '@chakra-ui/react';
import { useContext } from 'react';
import { AuthContext } from './AuthContext';
import { ThemeContext } from './ThemeContext';

function App() {
  const { isLoggedIn, toggleAuth } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  // Create a Chakra theme based on our context theme
  const customTheme = extendTheme({
    styles: {
      global: {
        body: {
          bg: theme === 'light' ? 'gray.50' : 'gray.800',
          color: theme === 'light' ? 'black' : 'white',
        },
      },
    },
  });

  return (
    <ChakraProvider theme={customTheme}>
      {/* Navbar */}
      <Flex
        as="nav"
        p="4"
        bg={theme === 'light' ? 'gray.100' : 'gray.700'}
        justifyContent="space-between"
      >
        <Button onClick={toggleAuth}>
          {isLoggedIn ? 'Log Out' : 'Log In'}
        </Button>
        <Button onClick={toggleTheme}>
          Toggle to {theme === 'light' ? 'Dark' : 'Light'} Theme
        </Button>
      </Flex>

      {/* Main Content */}
      <Grid
        templateColumns={{
          base: '1fr', // mobile
          md: 'repeat(2, 1fr)', // tablet
          lg: 'repeat(3, 1fr)', // desktop
        }}
        gap="4"
        p="4"
      >
        {['Card 1', 'Card 2', 'Card 3'].map((card) => (
          <Box
            key={card}
            p="4"
            shadow="md"
            borderRadius="md"
            bg={theme === 'light' ? 'gray.200' : 'gray.600'}
          >
            {card}
          </Box>
        ))}
      </Grid>

      {/* Footer */}
      <Box
        as="footer"
        p="4"
        textAlign="center"
        bg={theme === 'light' ? 'gray.300' : 'gray.900'}
        color={theme === 'light' ? 'black' : 'white'}
      >
        Footer Content
      </Box>
    </ChakraProvider>
  );
}

export default App;
