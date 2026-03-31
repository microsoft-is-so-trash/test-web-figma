import { createBrowserRouter, Navigate } from 'react-router';
import { AppShell } from './views/AppShell';
import { Login } from './views/Login';
import { BuyerMap } from './views/BuyerMap';
import { FarmerCommunity } from './views/FarmerCommunity';
import { Orders } from './views/Orders';
import { OrderDetails } from './views/OrderDetails';
import { Messages, Profile } from './views/MockViews';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppShell,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: 'login', Component: Login },
      { path: 'explore', Component: BuyerMap },
      { path: 'community', Component: FarmerCommunity },
      { path: 'orders', Component: Orders },
      { path: 'order-details/:id', Component: OrderDetails },
      { path: 'messages', Component: Messages },
      { path: 'profile', Component: Profile },
    ]
  }
]);