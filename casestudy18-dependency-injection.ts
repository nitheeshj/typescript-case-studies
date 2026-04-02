// Interface (Contract)
interface PaymentGateway {
  processPayment(amount: number): Promise<boolean>;
}

// Gateways

class StripeGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`Stripe: Processing $${amount}`);
    return true;
  }
}

class PaypalGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`PayPal: Processing $${amount}`);
    return true;
  }
}

// Implementation (Challenge)

class BankTransferGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`Bank Transfer: Processing $${amount}`);
    return true;
  }
}

// Mock Failure Gateway (Challenge)

class FailingMockGateway implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`Mock: Simulating failure for $${amount}`);
    return false;
  }
}

// Payment Processor (DI happens here)

class PaymentProcessor {
  constructor(private gateway: PaymentGateway) {}

  async pay(amount: number): Promise<void> {
    const success = await this.gateway.processPayment(amount);

    if (success) {
      console.log("Payment successful!");
    } else {
      console.log("Payment failed.");
    }
  }
}

// Inject dependencies

const bankProcessor = new PaymentProcessor(new BankTransferGateway());
const testProcessor = new PaymentProcessor(new FailingMockGateway());

async function run() {
  await bankProcessor.pay(500);   // runs first
  await testProcessor.pay(100);   // runs after first completes
}

run();