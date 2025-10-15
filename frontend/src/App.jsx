import { Routes, Route } from 'react-router-dom';
import MainLayout from './Layout/MainLayout';
import Homepage from './Pages/Homepage';
import Login from './Pages/LoginPage';
import SignupPage from './Pages/SignupPage';
import Contact from './Pages/Contact';
import Events from './Pages/Events';
import AboutUs from './Pages/AboutUs';
import Profile from './Pages/Profile';
import CampingForm from './Pages/Forms/CampingForm';
import WelfareForm from './Pages/Forms/WelfareForm';
import EventsForm from './Pages/Forms/EventsForm';
import ScriptPrintingForm from './Pages/Forms/ScriptPrintingForm';
import MoviePremiereForm from './Pages/Forms/MvPrForm';
import NotFound from './Components/NotFound';
import ArtistMembershipFormFlow from './Pages/Forms/ArtistMembershipFormFlow';
import FeesFlow from './Pages/FeesFlow';
import ProtectedRoute from './Components/ProtectedRoutes';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<MainLayout />}>
        <Route index element={<Homepage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignupPage />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/event' element={<ProtectedRoute><Events /></ProtectedRoute>} />
        <Route path='/aboutus' element={<AboutUs />} />

        {/* Protected routes */}
        <Route 
          path='/profile' 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />

        <Route 
          path='/fees' 
          element={
            <ProtectedRoute>
              <FeesFlow />
            </ProtectedRoute>
          } 
        />

        {/* Form routes with active redirect if status is false */}
        <Route 
          path='/camping-form' 
          element={
            <ProtectedRoute activateRedirectTo="/fees">
              <CampingForm />
            </ProtectedRoute>
          } 
        />

        <Route 
          path='/welfare-form' 
          element={
            <ProtectedRoute activateRedirectTo="/fees">
              <WelfareForm />
            </ProtectedRoute>
          } 
        />

        <Route 
          path='/events-form' 
          element={
            <ProtectedRoute activateRedirectTo="/fees">
              <EventsForm />
            </ProtectedRoute>
          } 
        />

        <Route 
          path='/script-form' 
          element={
            <ProtectedRoute activateRedirectTo="/fees">
              <ScriptPrintingForm />
            </ProtectedRoute>
          } 
        />

        <Route 
          path='/moviepr-form' 
          element={
            <ProtectedRoute activateRedirectTo="/fees">
              <MoviePremiereForm />
            </ProtectedRoute>
          } 
        />

        <Route 
          path='/artistmembship-form' 
          element={
            <ProtectedRoute activateRedirectTo="/fees">
              <ArtistMembershipFormFlow />
            </ProtectedRoute>
          } 
        />

        {/* Catch-all */}
        <Route path='*' element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
