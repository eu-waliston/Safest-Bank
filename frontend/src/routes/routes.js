import { Navigate, Route, Routes } from "react-router-dom";

// Public pages
import Home from "../pages/home/Home";
import Register from "../pages/register/Register";
import Recover from "../pages/recover/Recover";

// Authenticated workspace
import Account from "../pages/account/Account";
import Privacy from "../components/bank-functions/privacy/Privacy";
import EditInfo from "../components/bank-functions/edit-info/EditInfo";
import MyCreditCard from "../components/bank-functions/credit-card/my-card/MyCreditCard";
import AddCard from "../components/bank-functions/credit-card/add-new/AddCard";
import TalkWithUs from "../components/bank-functions/talk-with-us/Talkwithus.Component";
import Savings from "../components/bank-functions/savings/Savings";
import Payment from "../components/bank-functions/payments/Payment";
import Transfer from "../components/bank-functions/transfer/Transfer";
import Loan from "../components/bank-functions/loan/Loan";
import Exchange from "../components/bank-functions/exchange/Exchange";
import Finance from "../components/bank-functions/finance/Finance";
import ProtectedRoute from "./ProtectedRoute";

const AllRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/register" element={<Register />} />
    <Route path="/recover" element={<Recover />} />

    <Route element={<ProtectedRoute />}>
      <Route path="/account" element={<Account />} />
      <Route path="/credit-card" element={<MyCreditCard />} />
      <Route path="/new-card" element={<AddCard />} />
      <Route path="/talk-with-us" element={<TalkWithUs />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/edit-privacy-info" element={<EditInfo />} />
      <Route path="/savings" element={<Savings />} />
      <Route path="/payments" element={<Payment />} />
      <Route path="/transfer" element={<Transfer />} />
      <Route path="/loan" element={<Loan />} />
      <Route path="/exchange" element={<Exchange />} />
      <Route path="/finance" element={<Finance />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AllRoutes;
