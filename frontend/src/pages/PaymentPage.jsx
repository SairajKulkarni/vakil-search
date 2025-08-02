import { useLocation, useNavigate } from "react-router-dom";
import lawyers from "../data/lawyers";

function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const lawyerId = params.get("lawyerId");

  const lawyer = lawyers.find((l) => l.id === lawyerId);

  const handlePay = () => {
    // Simulate payment, then navigate
    setTimeout(() => {
      navigate(`/lawyer/${lawyer.id}?unlocked=true`);
    }, 1000);
  };

  if (!lawyer) return <div className="p-4">Invalid request</div>;

  return (
    <div className="min-h-screen p-6 font-sans bg-white text-neutral-800">
      <h1 className="text-xl font-semibold mb-4">Pay to Unlock</h1>
      <p>You're about to unlock contact details for:</p>
      <p className="font-medium">{lawyer.name}</p>
      <p>Fees: ₹{lawyer.fees}</p>

      <button
        onClick={handlePay}
        className="mt-4 bg-black text-white px-6 py-2 rounded hover:bg-neutral-800"
      >
        Pay Now
      </button>
    </div>
  );
}

export default PaymentPage;
