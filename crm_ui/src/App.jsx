import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import TicketList from "./components/dashboard/Tickets/TicketList";
import TicketView from "./components/dashboard/Tickets/TicketView";
import CreateTicket from "./components/dashboard/Tickets/CreateTicket";
import MyProfile from "./components/dashboard/Profile/MyProfile";
import Notification from "./components/dashboard/Notification/Notification";
import Chat from "./components/dashboard/Chat/Chat";
import Inbox from "./components/dashboard/Inbox/Inbox";
import NotFound from "./pages/NotFound";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import ForgotPassword from "./components/auth/ForgotPassword";
import ResetPassword from "./components/auth/ResetPassword";

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/dashboard/*" element={<DashboardLayout />}>
        <Route index element={<TicketList />} />
        <Route path="tickets/:id" element={<TicketView />} />
        <Route path="tickets/create" element={<CreateTicket />} />
        <Route path="profile" element={<MyProfile />} />
        <Route path="notification" element={<Notification />} />
        <Route path="chat" element={<Chat />} />
        <Route path="inbox" element={<Inbox />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
);

export default App;