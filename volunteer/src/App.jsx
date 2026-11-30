import { Router, Redirect, matchPath, useRouter } from './router.jsx';
import { DataProvider } from './context/DataContext.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import PublicLayout from './layouts/PublicLayout.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import { homeFor } from './data/constants.js';

import Home from './pages/Home.jsx';
import Campaigns from './pages/Campaigns.jsx';
import CampaignDetails from './pages/CampaignDetails.jsx';
import About from './pages/About.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import Messages from './pages/Messages.jsx';
import NotFound from './pages/NotFound.jsx';
import VolunteerDashboard from './pages/volunteer/VolunteerDashboard.jsx';
import MyApplications from './pages/volunteer/MyApplications.jsx';
import OrgDashboard from './pages/organization/OrgDashboard.jsx';
import OrgCampaigns from './pages/organization/OrgCampaigns.jsx';
import CampaignForm from './pages/organization/CampaignForm.jsx';
import OrgApplications from './pages/organization/OrgApplications.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminUsers from './pages/admin/AdminUsers.jsx';
import AdminCampaigns from './pages/admin/AdminCampaigns.jsx';

const ALL = ['volunteer', 'organization', 'admin'];

/* Таблица с маршрутите: път, страница, layout и позволени роли. */
const routes = [
  { path: '/', page: Home },
  { path: '/campaigns', page: Campaigns },
  { path: '/campaigns/:id', page: CampaignDetails },
  { path: '/about', page: About },
  { path: '/login', page: Login, guestOnly: true },
  { path: '/register', page: Register, guestOnly: true },

  { path: '/profile', page: Profile, layout: 'dashboard', roles: ALL },
  { path: '/messages', page: Messages, layout: 'dashboard', roles: ['volunteer', 'organization'] },

  { path: '/volunteer', page: VolunteerDashboard, layout: 'dashboard', roles: ['volunteer'] },
  { path: '/volunteer/applications', page: MyApplications, layout: 'dashboard', roles: ['volunteer'] },

  { path: '/organization', page: OrgDashboard, layout: 'dashboard', roles: ['organization'] },
  { path: '/organization/campaigns', page: OrgCampaigns, layout: 'dashboard', roles: ['organization'] },
  { path: '/organization/campaigns/new', page: CampaignForm, layout: 'dashboard', roles: ['organization'] },
  { path: '/organization/applications', page: OrgApplications, layout: 'dashboard', roles: ['organization'] },

  { path: '/admin', page: AdminDashboard, layout: 'dashboard', roles: ['admin'] },
  { path: '/admin/users', page: AdminUsers, layout: 'dashboard', roles: ['admin'] },
  { path: '/admin/campaigns', page: AdminCampaigns, layout: 'dashboard', roles: ['admin'] },
];

function AppRoutes() {
  const { path } = useRouter();
  const { user } = useAuth();

  let found = null;
  for (const route of routes) {
    const params = matchPath(route.path, path);
    if (params) {
      found = { route, params };
      break;
    }
  }
  const { route, params } = found || { route: { page: NotFound }, params: {} };

  if (route.roles) {
    if (!user) return <Redirect to="/login" />;
    if (!route.roles.includes(user.role)) return <Redirect to={homeFor(user.role)} />;
  }
  if (route.guestOnly && user) return <Redirect to={homeFor(user.role)} />;

  const Page = route.page;
  const Layout = route.layout === 'dashboard' ? DashboardLayout : PublicLayout;
  return (
    <Layout>
      <Page params={params} />
    </Layout>
  );
}

export default function App() {
  return (
    <Router>
      <DataProvider>
        <AuthProvider>
          <ToastProvider>
            <AppRoutes />
          </ToastProvider>
        </AuthProvider>
      </DataProvider>
    </Router>
  );
}
