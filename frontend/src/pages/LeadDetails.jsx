import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Container, 
  Paper, 
  Typography, 
  Grid, 
  Box, 
  Button, 
  Divider, 
  Chip,
  CircularProgress 
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import api from '../api/axios';

export default function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLead = async () => {
      try {
        const response = await api.get(`/leads/${id}`);
        setLead(response.data.data);
      } catch (error) {
        console.error('Error fetching lead details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLead();
  }, [id]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (!lead) return <Typography>Lead not found</Typography>;

  return (
    <Container maxWidth="md">
      <Button 
        startIcon={<ArrowBack />} 
        onClick={() => navigate('/')} 
        sx={{ mb: 2 }}
      >
        Back to Dashboard
      </Button>
      
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4">{lead.name}</Typography>
            <Typography variant="subtitle1" color="textSecondary">{lead.role} at {lead.company}</Typography>
          </Box>
          <Chip label={lead.status} color="primary" />
        </Box>
        
        <Divider sx={{ mb: 3 }} />
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="textSecondary">Contact Information</Typography>
            <Box sx={{ mt: 1 }}>
              <Typography><strong>Email:</strong> {lead.email}</Typography>
              <Typography><strong>Phone:</strong> {lead.phone || 'N/A'}</Typography>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="textSecondary">Lead Info</Typography>
            <Box sx={{ mt: 1 }}>
              <Typography><strong>Source:</strong> {lead.source}</Typography>
              <Typography><strong>Priority:</strong> {lead.priority}</Typography>
              <Typography><strong>Created:</strong> {new Date(lead.createdAt).toLocaleDateString()}</Typography>
            </Box>
          </Grid>
          
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="textSecondary">Notes</Typography>
            <Box sx={{ mt: 1, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
              <Typography>{lead.notes || 'No notes available.'}</Typography>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle2" color="textSecondary">Tags</Typography>
            <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
              {lead.tags && lead.tags.map((tag, index) => (
                <Chip key={index} label={tag} size="small" variant="outlined" />
              ))}
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
