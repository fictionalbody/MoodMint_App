import { createUseStyles } from 'react-jss';

export const useStyles = createUseStyles((theme) => {
  return {
    root: {
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
  };
});
