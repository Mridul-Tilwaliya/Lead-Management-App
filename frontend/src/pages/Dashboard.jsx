import { Container, Typography, Box } from '@mui/material';
import Analytics from '../components/Analytics';
import LeadTable from '../components/LeadTable';

export default function Dashboard() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Overview of your lead pipeline
        </Typography>
      </Box>
      
      <Analytics />
      
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Leads Directory
        </Typography>
        <LeadTable />
      </Box>
    </Container>
  );
}
