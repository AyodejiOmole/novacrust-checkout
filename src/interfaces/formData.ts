import { z } from 'zod';


export const multiStepFormSchema = z.object({
    // Step 1: Recipient Details
    recipientEmail: z
      .string()
      .min(1, 'Email is required')
      .email('Please enter a valid email address'),
    recipientPhoneNumber: z
      .string()
      .min(1, 'Phone number is required')
      .regex(/^\d{3}\s*-?\s*\d{3}\s*-?\s*\d{5}$/, 'Please enter a valid phone number (e.g., 000-000-00000)'),
    recipientCountryCode: z.string(),
    
    // Step 2: Transaction Details (filled automatically)
    walletAddress: z.string(),
    transactionAmount: z.string(),
    transactionId: z.string().optional(),
    
    // Step 3: Bank Details
    bank: z.string().min(1, 'Please select a bank'),
    accountNumber: z
      .string()
      .min(1, 'Account number is required')
      .min(10, 'Account number must be at least 10 digits')
      .regex(/^\d+$/, 'Account number must contain only digits'),
    accountName: z.string(),
    
    // Conversion details
    payAmount: z.string(),
    receiveAmount: z.string(),
    payCurrency: z.string(),
    receiveCurrency: z.string(),
    payFrom: z.string(),
    payTo: z.string(),
  });
  
export type MultiStepFormData = z.infer<typeof multiStepFormSchema>;
  
// specific schemas for each step in the validation flow
export const step1Schema = multiStepFormSchema.pick({
    bank: true,
    accountNumber: true,
    accountName: true,
});

export const step2Schema = multiStepFormSchema.pick({
    recipientEmail: true,
    recipientPhoneNumber: true,
    recipientCountryCode: true,
});
  
export const step3Schema = multiStepFormSchema.pick({
    bank: true,
    accountNumber: true,
    accountName: true,
});