import { createTheme } from '@mui/material/styles'

export const muiTheme = createTheme({
  palette: {
    primary: { main: '#6433b7' },
    background: { default: '#fffaef', paper: '#fff' },
    text: { primary: '#30251f', secondary: '#62574f' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'ui-rounded, "Avenir Next", system-ui, sans-serif',
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 44,
          '&.Mui-focusVisible': { outline: '3px solid #6433b7', outlineOffset: 3 },
        },
      },
    },
  },
})
