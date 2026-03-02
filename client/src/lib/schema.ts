import { z } from "zod";

// Helper to check if string is empty
const empty = (val: string | undefined | null) => !val || val.trim() === "";

const baseSchema = z.object({
  // Honeypot field (should remain empty)
  _honey: z.string().max(0, "Bot detected").optional(),

  // Step 1: Personal Info
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  dob: z.string().min(1, "Date of birth is required"),
  
  // Co-applicant fields (initially optional)
  coApplicantFirstName: z.string().optional(),
  coApplicantLastName: z.string().optional(),
  coApplicantDob: z.string().optional(),
  coApplicantGender: z.enum(["Male", "Female", "Non-Conforming"]).optional(),
  
  // Step 2: Demographics
  gender: z.enum(["Male", "Female", "Non-Conforming"], {
    required_error: "Gender is required",
  }),
  maritalStatus: z.enum([
    "Married", "Single", "Separated", "Divorced", "Widowed", 
    "Domestic Partnership", "Rather Not Say"
  ], {
    required_error: "Marital status is required",
  }),
  annualIncome: z.string().min(1, "Annual income is required").regex(/^\d+$/, "Must be numbers only"),

  // Step 3: Address
  streetAddress: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zip: z.string().length(5, "ZIP code must be 5 digits").regex(/^\d+$/, "ZIP must be numbers only"),
  contactNumber: z.string().min(10, "Valid phone number is required"),

  // Step 4: Household & Education
  householdSize: z.string().min(1, "Household size is required").regex(/^\d+$/, "Must be a number").refine(val => parseInt(val) >= 1, "Must be at least 1"),
  education: z.enum([
    "None", "Primary", "Vocational", "High School/GED", 
    "College", "Bachelor's Degree", "Trade School", "Other"
  ], {
    required_error: "Education level is required",
  }),
  ruralStatus: z.enum([
    "I live in a rural area", 
    "I do not live in a rural area", 
    "I choose not to respond"
  ], {
    required_error: "Rural status is required",
  }),
  englishProficiency: z.enum([
    "Yes, I'm fluent in English", 
    "No, I'm not good with English"
  ], {
    required_error: "English proficiency is required",
  }),

  // Step 5: Military, Race, Workshop
  veteran: z.enum(["Yes", "No"], { required_error: "Veteran status is required" }),
  military: z.enum(["Yes", "No"], { required_error: "Military status is required" }),
  race: z.enum([
    "African American", "White Non-Hispanic", "Hispanic", 
    "American Indian/ Alaskan Native", "Hawaiian/Pacific Islander", 
    "Other Multiple Race/ Non-Hispanic", "Choose not to respond"
  ], {
    required_error: "Race is required",
  }),
  referralSource: z.array(z.string()).min(1, "Please select at least one option"),
  workshopDate: z.string().min(1, "Workshop date is required"),

  // Step 6: Consent
  consent: z.enum(["accept", "reject"], {
    required_error: "You must accept the terms",
  }).refine((val) => val === "accept", {
    message: "You must accept the terms to submit the form",
  }),
});

export const registrationSchema = baseSchema.superRefine((data, ctx) => {
  // Check if any co-applicant field has data
  const hasCoApp = !empty(data.coApplicantFirstName) || 
                   !empty(data.coApplicantLastName) || 
                   !empty(data.coApplicantDob) || 
                   data.coApplicantGender !== undefined;

  if (hasCoApp) {
    if (empty(data.coApplicantFirstName)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Co-applicant first name is required",
        path: ["coApplicantFirstName"],
      });
    }
    if (empty(data.coApplicantLastName)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Co-applicant last name is required",
        path: ["coApplicantLastName"],
      });
    }
    if (empty(data.coApplicantDob)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Co-applicant date of birth is required",
        path: ["coApplicantDob"],
      });
    }
    if (data.coApplicantGender === undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Co-applicant gender is required",
        path: ["coApplicantGender"],
      });
    }
  }
});

export type RegistrationFormData = z.infer<typeof baseSchema>;
