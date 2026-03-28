import { useState } from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';

export default function HardwareSet(props) {
  const [name] = useState(props.name || 'Hardware');
  const [checked, setChecked] = useState(Number(props.checkedCapacity) || 0);
  const [available, setAvailable] = useState(Number(props.availableCapacity) || 0);
  const [qty, setQty] = useState('');
  const editable = Boolean(props.joined);

  const parsedQty = (value) => {
    const n = parseInt(value, 10);
    return Number.isNaN(n) ? 0 : Math.max(0, n);
  };

  const handleCheckOut = () => {
    const q = parsedQty(qty);
    if (q <= 0) return;
    const take = Math.min(q, available);
    setAvailable((a) => a - take);
    setChecked((c) => c + take);
    setQty('');
  };

  const handleCheckIn = () => {
    const q = parsedQty(qty);
    if (q <= 0) return;
    const returned = Math.min(q, checked);
    setChecked((c) => c - returned);
    setAvailable((a) => a + returned);
    setQty('');
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardHeader title={name} />
      <CardContent>
        <Box sx={{ mb: 1 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box>
              <Typography variant="body2" color="text.secondary">Checked Out</Typography>
              <Typography variant="h6">{checked}</Typography>
            </Box>
            <Divider orientation="vertical" flexItem />
            <Box>
              <Typography variant="body2" color="text.secondary">Available</Typography>
              <Typography variant="h6">{available}</Typography>
            </Box>
          </Stack>
        </Box>

        {editable ? (
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 2 }}>
            <TextField
              label="Enter Qty"
              placeholder="Enter Qty"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              size="small"
              type="number"
              inputProps={{ min: 0 }}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleCheckOut}
              disabled={available === 0}
            >
                Check Out
              </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleCheckIn}
              disabled={checked === 0}
            >
              Check In
            </Button>
          </Box>
        ) : (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" color="text.secondary">Join the project to manage hardware.</Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
