/**
 * Application routes.
 * - Public pages: Home, 404
 * - Guest-only pages: Login, Register (signed-in users are redirected)
 * - Protected pages: everything else (unauthenticated users go to /login)
 */
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import GuestRoute from './components/routing/GuestRoute';
import ProtectedRoute from './components/routing/ProtectedRoute';
import CreateGroupPage from './pages/CreateGroupPage';
import ExplorePage from './pages/ExplorePage';
import GroupDetailsPage from './pages/GroupDetailsPage';
import GroupsPage from './pages/GroupsPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';
import RegisterPage from './pages/RegisterPage';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route element={<GuestRoute />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="explore" element={<ExplorePage />} />
          <Route path="groups" element={<GroupsPage />} />
          <Route path="groups/new" element={<CreateGroupPage />} />
          <Route path="groups/:groupId" element={<GroupDetailsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
