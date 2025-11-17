import { RouterProvider } from 'react-router-dom';
import { StoreProvider } from './providers/StoreProvider';
import { router } from '@/shared/config/router';

function App() {
  return (
    <StoreProvider>
      <RouterProvider router={router} />
    </StoreProvider>
  );
}

export default App;

