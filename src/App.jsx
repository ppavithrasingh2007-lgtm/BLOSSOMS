import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import { CycoraProvider } from '@/lib/store';
import AppShell from '@/components/layout/AppShell';
// Add page imports here
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import Start from '@/pages/Start';
import Dashboard from '@/pages/Dashboard';
import Cycle from '@/pages/Cycle';
import Journal from '@/pages/Journal';
import Insights from '@/pages/Insights';
import Explore from '@/pages/Explore';
import Conditions from '@/pages/Conditions';
import ConditionDetail from '@/pages/ConditionDetail';
import Menopause from '@/pages/Menopause';
import ProductsPage from '@/pages/Products';
import Videos from '@/pages/Videos';
import Ask from '@/pages/Ask';
import Wellness from '@/pages/Wellness';
import Comfort from '@/pages/Comfort';
import Movement from '@/pages/Movement';
import Kit from '@/pages/Kit';
import Unexpected from '@/pages/Unexpected';
import Modes from '@/pages/Modes';
import Search from '@/pages/Search';
import Profile from '@/pages/Profile';
import InfoPage from '@/pages/InfoPage';
import Welcome from '@/pages/Welcome';
import Terms from '@/pages/Terms';
import HealthHub from '@/pages/HealthHub';
import HealthLibrary from '@/pages/HealthLibrary';
import HealthCondition from '@/pages/HealthCondition';
import HealthPrevention from '@/pages/HealthPrevention';
import HealthSymptoms from '@/pages/HealthSymptoms';
import HealthDoctors from '@/pages/HealthDoctors';
import HealthAppointment from '@/pages/HealthAppointment';
import HealthMyths from '@/pages/HealthMyths';
import Marketplace from '@/pages/Marketplace';
import ShareProduct from '@/pages/ShareProduct';
import MarketplaceAdmin from '@/pages/MarketplaceAdmin';
import WellnessCentre from '@/pages/WellnessCentre';
import PoseDetail from '@/pages/PoseDetail';
import RoutinePlayer from '@/pages/RoutinePlayer';
import PeriodYoga from '@/pages/PeriodYoga';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      {/* Add your page Route elements here */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route element={<AppShell />}>
        <Route path="/" element={<Home />} />
        <Route path="/start" element={<Start />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cycle" element={<Cycle />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/explore/conditions" element={<Conditions />} />
        <Route path="/explore/conditions/:slug" element={<ConditionDetail />} />
        <Route path="/explore/menopause" element={<Menopause />} />
        <Route path="/explore/products" element={<ProductsPage />} />
        <Route path="/explore/videos" element={<Videos />} />
        <Route path="/explore/ask" element={<Ask />} />
        <Route path="/wellness" element={<Wellness />} />
        <Route path="/wellness/comfort" element={<Comfort />} />
        <Route path="/wellness/movement" element={<Movement />} />
        <Route path="/wellness/kit" element={<Kit />} />
        <Route path="/wellness/unexpected" element={<Unexpected />} />
        <Route path="/wellness/modes" element={<Modes />} />
        <Route path="/search" element={<Search />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<InfoPage kind="about" />} />
        <Route path="/privacy" element={<InfoPage kind="privacy" />} />
        <Route path="/disclaimer" element={<InfoPage kind="disclaimer" />} />
        <Route path="/contact" element={<InfoPage kind="contact" />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/health" element={<HealthHub />} />
        <Route path="/health/conditions" element={<HealthLibrary />} />
        <Route path="/health/conditions/:slug" element={<HealthCondition />} />
        <Route path="/health/prevention" element={<HealthPrevention />} />
        <Route path="/health/symptoms" element={<HealthSymptoms />} />
        <Route path="/health/doctors" element={<HealthDoctors />} />
        <Route path="/health/appointment" element={<HealthAppointment />} />
        <Route path="/health/myths" element={<HealthMyths />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/marketplace/share" element={<ShareProduct />} />
        <Route path="/marketplace/admin" element={<MarketplaceAdmin />} />
        <Route path="/wellness/centre" element={<WellnessCentre />} />
        <Route path="/wellness/centre/pose/:slug" element={<PoseDetail />} />
        <Route path="/wellness/centre/routine/:slug" element={<RoutinePlayer />} />
        <Route path="/wellness/centre/period-yoga" element={<PeriodYoga />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <CycoraProvider>
          <Router>
            <ScrollToTop />
            <AuthenticatedApp />
          </Router>
        </CycoraProvider>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
