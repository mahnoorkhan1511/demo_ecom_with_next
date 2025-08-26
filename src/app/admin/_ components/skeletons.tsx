import * as React from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
// import { grey } from '@mui/material/colors';
import { Card, CardContent, CardHeader } from '@mui/material';

export function DashboardSkeleton() {
  return (
    <Box sx={{ width: 300 }}>
      <Skeleton variant="rounded" width={420} height={60} />
      <Skeleton variant="rounded" width={420} height={60} />
      <Skeleton variant="rounded" width={420} height={60} />
    </Box>
  );
}

export function CardSkeleton(){
  return(
    <Card sx={{ maxWidth: '100%', m: 2 }}>
      <CardHeader
        title={
          <Skeleton
            animation="wave"
            height={10}
            width="80%"
            style={{ marginBottom: 6 }}
          />
        }
        subheader={
          <Skeleton animation="wave" height={10} width="40%" />
        }
      />
      <CardContent>
        {
          <React.Fragment>
            <Skeleton animation="wave" height={10} width="60%" style={{ marginBottom: 6 }} />
          </React.Fragment>
        }
      </CardContent>
    </Card>
  );
}
