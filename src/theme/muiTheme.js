import { createTheme } from '@mui/material/styles'

export function createShopTheme(mode) {
  const dark = mode === 'dark'
  return createTheme({
    cssVariables: true,
    palette: {
      mode,
      primary: { main: dark ? '#cdb1ff' : '#6433b7' },
      background: { default: dark ? '#191524' : '#fffaef', paper: dark ? '#242031' : '#fff' },
      text: { primary: dark ? '#fbf2ff' : '#30251f', secondary: dark ? '#d5cadb' : '#62574f' },
    },
    shape: { borderRadius: 12 },
    storefront: {
      header: dark ? '#242031' : '#fff0c8',
      hero: dark ? '#352747' : '#ffe59f',
    },
    typography: {
      fontFamily: '"Avenir Next", system-ui, sans-serif',
      button: { textTransform: 'none', fontWeight: 700 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            minHeight: 44,
          boxShadow: 'none',
            '&.Mui-focusVisible': { outline: '3px solid var(--mui-palette-primary-main)', outlineOffset: 3 },
          },
        },
      },
    },
  })
}
