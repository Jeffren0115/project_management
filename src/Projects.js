import './App.css';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
// Button removed: create action not needed
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import ProjectItem from './projectItem';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6c757d', // grey header
      contrastText: '#ffffff',
    },
  },
});

export default function Projects() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" color="primary" elevation={0}>
          <Toolbar>
            <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                Projects
              </Typography>
              
            </Container>
          </Toolbar>
        </AppBar>

        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Welcome
              </Typography>
              <Typography variant="body1" color="text.secondary">
                This is the Projects section to manage your projects and hardware.
              </Typography>
            </CardContent>
          </Card>
          {/* Hard-coded project items */}
          <Box sx={{ mt: 3 }}>
            <ProjectItem
              projectname="Project Name 1"
              users={["Jeff Ren"]}
              hardwareSet={[{ name: 'HWSet1', checkedCapacity: 50, availableCapacity: 100 }, { name: 'HWSet2', checkedCapacity: 0, availableCapacity: 100 }]}
              joined={false}
            />

            <ProjectItem
              projectname="Project Name 2"
              users={["Jeff Ren"]}
              hardwareSet={[{ name: 'HWSet1', checkedCapacity: 50, availableCapacity: 100 }, { name: 'HWSet2', checkedCapacity: 0, availableCapacity: 100 }]}
              joined={true}
            />

            <ProjectItem
              projectname="Project Name 3"
              users={["Jeff Ren"]}
              hardwareSet={[{ name: 'HWSet1', checkedCapacity: 0, availableCapacity: 100 }, { name: 'HWSet2', checkedCapacity: 0, availableCapacity: 100 }]}
              joined={false}
            />
          </Box>
        </Container>

        <Box component="footer" sx={{ py: 2, mt: 'auto', bgcolor: 'background.paper' }}>
          <Container maxWidth="lg">
            <Typography variant="body2" color="text.secondary" align="center">
              © {new Date().getFullYear()} Projects
            </Typography>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
