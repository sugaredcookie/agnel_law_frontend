import { useEffect, useState } from "react";
import { openCashfreeCheckout } from "../services/cashfreeService";

const CashfreeCheckout = ({ paymentSessionId, environment, onError }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initCheckout = async () => {
      if (!paymentSessionId) {
        setLoading(false);
        return;
      }
      try {
        await openCashfreeCheckout(paymentSessionId, "_self", environment);
      } catch (error) {
        console.error("Cashfree checkout error:", error);
        setLoading(false);
        if (onError) onError(error);
      }
    };
    initCheckout();
  }, [paymentSessionId, environment, onError]);

  if (!paymentSessionId) return null;

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-90 flex flex-col items-center justify-center z-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <p className="text-gray-600">Redirecting to Cashfree...</p>
        <p className="text-sm text-gray-400 mt-2">Please do not close this window</p>
      </div>
    );
  }

  return null;
};

export default CashfreeCheckout;