import React from 'react';

import { Routes as RouterRoutes, Route } from 'react-router';

import Dashboard from '../pages/Dashboard';

const Routes: React.FC = () => (
  <RouterRoutes>
    <Route path="/" element={<Dashboard />} />
  </RouterRoutes>
);

export default Routes;
