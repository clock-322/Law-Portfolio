/**
 * Payment Architecture Stub
 *
 * This module provides the architecture for future payment gateway integration.
 * No payment provider has been selected yet — this is a configurable placeholder.
 *
 * IMPORTANT:
 * - Do not activate live payment processing until the provider is approved.
 * - Do not store sensitive card information directly in the application database.
 * - Server-side payment verification must be implemented when the provider is chosen.
 */

export type PaymentProvider = "razorpay" | "stripe" | "payu" | "cashfree" | "none";

export interface PaymentConfig {
  provider: PaymentProvider;
  publicKey: string;
  environment: "sandbox" | "production";
  currency: string;
  merchantName: string;
}

export interface PaymentRequest {
  amount: number; // in smallest currency unit (paise for INR)
  currency: string;
  referenceId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  description: string;
}

export interface PaymentResult {
  status: "success" | "failed" | "pending";
  transactionId: string;
  amount: number;
  currency: string;
  timestamp: string;
  providerResponse?: Record<string, unknown>;
}

// Default configuration — update when provider is approved
export const paymentConfig: PaymentConfig = {
  provider: "none",
  publicKey: "",
  environment: "sandbox",
  currency: "INR",
  merchantName: "Samvidhi Legal Solutions LLP",
};

/**
 * Initialize payment gateway.
 * Implementation depends on the chosen provider.
 */
export async function initializePayment(_request: PaymentRequest): Promise<PaymentResult> {
  // TODO: Implement when payment provider is approved
  // 1. Create order on backend
  // 2. Initialize provider SDK
  // 3. Handle payment completion callback
  // 4. Verify payment on server side
  // 5. Store transaction record
  // 6. Return result

  throw new Error("Payment processing is not yet configured. Provider approval pending.");
}

/**
 * Verify payment on server side.
 * Must be implemented for security — never trust client-side verification alone.
 */
export async function verifyPayment(_transactionId: string): Promise<boolean> {
  // TODO: Implement server-side verification
  throw new Error("Payment verification is not yet configured.");
}
