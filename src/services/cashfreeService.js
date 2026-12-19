import { load } from "@cashfreepayments/cashfree-js";

let cashfreeInstance = null;
let cashfreeMode = null;

/**
 * Initialize Cashfree SDK
 * This loads the Cashfree JS SDK and returns the instance
 */
export const initializeCashfree = async (modeOverride) => {
  const mode =
    modeOverride || process.env.REACT_APP_CASHFREE_ENV || "sandbox";

  if (cashfreeInstance && cashfreeMode === mode) {
    return cashfreeInstance;
  }

  try {
    cashfreeInstance = await load({ mode });
    cashfreeMode = mode;
    return cashfreeInstance;
  } catch (error) {
    console.error("Failed to initialize Cashfree:", error);
    throw error;
  }
};

/**
 * Open Cashfree checkout
 * @param {string} paymentSessionId - Payment session ID from backend
 * @param {string} redirectTarget - "_self" or "_blank"
 * @param {string} [mode] - Optional Cashfree mode ("sandbox" or "production")
 */
export const openCashfreeCheckout = async (
  paymentSessionId,
  redirectTarget = "_self",
  mode,
) => {
  const cashfree = await initializeCashfree(mode);

  const checkoutOptions = {
    paymentSessionId,
    redirectTarget,
  };

  return cashfree.checkout(checkoutOptions);
};