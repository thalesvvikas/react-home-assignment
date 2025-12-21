import MuiDrawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import type { ReactNode } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  width?: number | string;
  title?: string;
  children: ReactNode;
}

export function Drawer({ open, onClose, width = 480, title, children }: Props) {
  return (
    <MuiDrawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width, p: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          {title && <h2>{title}</h2>}
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        {children}
      </Box>
    </MuiDrawer>
  );
}
