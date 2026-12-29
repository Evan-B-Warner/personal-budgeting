import { Box, Typography, List, ListItemButton, ListItemText } from '@mui/material';
import { NavLink } from 'react-router';

const sections = [
  {
    label: 'Budgeting',
    items: [
      { label: 'Dashboard', to: '/budgeting/dashboard' },
      { label: 'Categories', to: '/budgeting/categories' },
      { label: 'Transactions', to: '/budgeting/transactions' },
    ],
  },
  {
    label: 'Investing',
    items: [{ label: 'Dashboard', to: '/investing/dashboard' }],
  },
  {
    label: 'Points & Rewards',
    items: [{ label: 'Dashboard', to: '/points/dashboard' }],
  },
];

const Sidebar = () => {
  return (
    <Box
      sx={{
        width: 240,
        minHeight: '100vh',
        borderRight: 1,
        borderColor: 'divider',
        p: 2,
        flexShrink: 0,
      }}
    >
      <Typography variant="h6" sx={{ mb: 3 }}>
        Sidebar
      </Typography>

      {sections.map((section) => (
        <Box key={section.label} sx={{ mb: 2 }}>
          <Typography variant="overline" color="text.secondary" sx={{ px: 2 }}>
            {section.label}
          </Typography>

          <List disablePadding sx={{ pl: 2 }}>
            {section.items.map((item) => (
              <ListItemButton
                key={item.to}
                component={NavLink}
                to={item.to}
                sx={{
                  borderRadius: 1,
                  '&.active': {
                    bgcolor: 'action.selected',
                    fontWeight: 'medium',
                  },
                }}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      ))}
    </Box>
  );
};

export default Sidebar;
