import { useState } from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import HardwareSet from './hardwareSet';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

export default function ProjectItem(props) {
  const [name] = useState(props.projectname);
  const [userList] = useState(props.users || []);
  const [hardware] = useState(props.hardwareSet || []);
  const [isJoined, setIsJoined] = useState(Boolean(props.joined));

  return (
    <Card sx={{ mb: 2 }}>
      <CardHeader title={name} />
      <CardContent>
        {/* Users list first */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle1" gutterBottom>
            Users
          </Typography>
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
            {userList && userList.length > 0 ? (
              userList.map((u, i) => <Chip key={i} label={u} />)
            ) : (
              <Typography variant="body2" color="text.secondary">No users</Typography>
            )}
          </Stack>
        </Box>

        {/* Hardware next (render HardwareSet components) */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle1" gutterBottom>
            Hardware
          </Typography>
          <Box>
            {hardware && hardware.length > 0 ? (
              hardware.map((hw, idx) => {
                const checked = hw.checkedCapacity ?? 0;
                const available = hw.availableCapacity ?? 0;
                return (
                  <HardwareSet
                    key={idx}
                    name={hw.name || `Hardware ${idx + 1}`}
                    checkedCapacity={checked}
                    availableCapacity={available}
                    joined={isJoined}
                  />
                );
              })
            ) : (
              <Typography variant="body2" color="text.secondary">No hardware</Typography>
            )}
          </Box>
        </Box>

        {/* Join/Leave button */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant={isJoined ? 'outlined' : 'contained'}
            color={isJoined ? 'error' : 'primary'}
            onClick={() => setIsJoined((v) => !v)}
          >
            {isJoined ? 'Leave' : 'Join'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
