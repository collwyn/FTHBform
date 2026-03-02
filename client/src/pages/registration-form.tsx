import React, { useState, useEffect } from "react";
import { useForm, Controller, FormProvider, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { registrationSchema, type RegistrationFormData } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, ChevronRight, Check, CheckCircle2, Home, ArrowRight, User, Users, MapPin, GraduationCap, Flag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const TOTAL_STEPS = 6;

// Modern Progress Indicator
const ProgressIndicator = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { label: "Personal", icon: User },
    { label: "Demographics", icon: Users },
    { label: "Location", icon: MapPin },
    { label: "Background", icon: GraduationCap },
    { label: "Details", icon: Flag },
    { label: "Finish", icon: CheckCircle2 },
  ];

  return (
    <div className="w-full mb-10 hidden md:block">
      <div className="flex justify-between items-center relative max-w-3xl mx-auto">
        {/* Background Line */}
        <div className="absolute top-5 left-0 w-full h-1 bg-gray-100 rounded-full -z-10" />
        
        {/* Active Line Progress */}
        <div 
          className="absolute top-5 left-0 h-1 bg-primary rounded-full -z-10 transition-all duration-500 ease-out"
          style={{ width: `${((currentStep - 1) / (TOTAL_STEPS - 1)) * 100}%` }}
        />
        
        {steps.map((s, idx) => {
          const stepNum = idx + 1;
          const isActive = stepNum === currentStep;
          const isCompleted = stepNum < currentStep;
          const Icon = s.icon;
          
          return (
            <div key={stepNum} className="flex flex-col items-center group">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-4 z-10",
                  isActive
                    ? "bg-primary border-primary-foreground text-white shadow-lg scale-110"
                    : isCompleted
                    ? "bg-primary border-white text-white"
                    : "bg-white border-gray-100 text-gray-300"
                )}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className={cn(
                "text-xs mt-3 font-semibold transition-colors duration-300 absolute -bottom-6 w-24 text-center",
                isActive ? "text-primary" : isCompleted ? "text-gray-500" : "text-gray-300"
              )}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Mobile Progress
const MobileProgress = ({ currentStep }: { currentStep: number }) => (
  <div className="md:hidden w-full mb-6">
    <div className="flex justify-between items-end mb-2">
      <span className="text-sm font-semibold text-primary">Step {currentStep}</span>
      <span className="text-xs text-muted-foreground">of {TOTAL_STEPS}</span>
    </div>
    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
      <div 
        className="h-full bg-primary transition-all duration-500 ease-out rounded-full"
        style={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }}
      />
    </div>
  </div>
);

// Modern Input Wrapper
const FormField = ({ label, error, required, children, className }: any) => (
  <div className={cn("space-y-1.5", className)}>
    <Label className="text-sm font-medium text-gray-700 flex items-center">
      {label}
      {required && <span className="text-red-500 ml-1 text-xs">*</span>}
    </Label>
    {children}
    {error && (
      <motion.p 
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs text-red-500 font-medium ml-1"
      >
        {error.message}
      </motion.p>
    )}
  </div>
);

const Step1 = () => {
  const { register, control, formState: { errors } } = useFormContext<RegistrationFormData>();
  return (
    <div className="space-y-8">
      {/* Honeypot field - visually hidden but accessible to bots */}
      <div style={{ position: "absolute", opacity: 0, top: -9999, left: -9999 }} aria-hidden="true">
        <label htmlFor="_honey">Please leave this field empty</label>
        <input type="text" id="_honey" tabIndex={-1} autoComplete="off" {...register("_honey")} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="First Name" required error={errors.firstName}>
          <Input {...register("firstName")} placeholder="Jane" className="bg-gray-50/50 border-gray-200 focus:bg-white transition-all h-11" />
        </FormField>
        <FormField label="Last Name" required error={errors.lastName}>
          <Input {...register("lastName")} placeholder="Doe" className="bg-gray-50/50 border-gray-200 focus:bg-white transition-all h-11" />
        </FormField>
        <FormField label="Email Address" required error={errors.email}>
          <Input type="email" {...register("email")} placeholder="jane@example.com" className="bg-gray-50/50 border-gray-200 focus:bg-white transition-all h-11" />
        </FormField>
        <FormField label="Date of Birth" required error={errors.dob}>
          <Input 
            type="date" 
            min="1900-01-01" 
            max="2100-01-01" 
            {...register("dob")} 
            className="bg-gray-50/50 border-gray-200 focus:bg-white transition-all h-11 w-full block" 
          />
        </FormField>
      </div>

      <div className="rounded-2xl bg-secondary/30 p-8 border border-secondary/50">
        <div className="flex items-start space-x-4 mb-6">
          <div className="p-2 bg-white rounded-lg shadow-sm">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg text-gray-900">Co-Applicant</h3>
            <p className="text-sm text-muted-foreground mt-1">Optional. Only fill this if you are purchasing with someone else.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField label="Co-Applicant First Name" error={errors.coApplicantFirstName}>
            <Input {...register("coApplicantFirstName")} className="bg-white border-transparent shadow-sm focus:border-primary/20 h-11" />
          </FormField>
          <FormField label="Co-Applicant Last Name" error={errors.coApplicantLastName}>
            <Input {...register("coApplicantLastName")} className="bg-white border-transparent shadow-sm focus:border-primary/20 h-11" />
          </FormField>
          <FormField label="Date of Birth" error={errors.coApplicantDob}>
            <Input 
              type="date" 
              min="1900-01-01" 
              max="2100-01-01"
              {...register("coApplicantDob")} 
              className="bg-white border-transparent shadow-sm focus:border-primary/20 h-11 w-full block" 
            />
          </FormField>
          <FormField label="Gender" error={errors.coApplicantGender}>
            <Controller
              control={control}
              name="coApplicantGender"
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="bg-white border-transparent shadow-sm h-11">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Non-Conforming">Non-Conforming</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </FormField>
        </div>
      </div>
    </div>
  );
};

const Step2 = () => {
  const { register, control, formState: { errors } } = useFormContext<RegistrationFormData>();
  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <FormField label="Gender" required error={errors.gender}>
        <Controller
          control={control}
          name="gender"
          render={({ field }) => (
            <RadioGroup 
              onValueChange={field.onChange} 
              value={field.value} 
              className="grid grid-cols-3 gap-3"
            >
              {["Male", "Female", "Non-Conforming"].map((opt) => (
                <label key={opt} className={cn(
                  "cursor-pointer flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200",
                  field.value === opt 
                    ? "bg-primary/5 border-primary text-primary font-medium ring-1 ring-primary" 
                    : "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600"
                )}>
                  <RadioGroupItem value={opt} id={`g-${opt}`} className="sr-only" />
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </RadioGroup>
          )}
        />
      </FormField>

      <FormField label="Marital Status" required error={errors.maritalStatus}>
        <Controller
          control={control}
          name="maritalStatus"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger className="h-12 bg-gray-50/50 border-gray-200">
                <SelectValue placeholder="Select marital status" />
              </SelectTrigger>
              <SelectContent>
                {["Married", "Single", "Separated", "Divorced", "Widowed", "Domestic Partnership", "Rather Not Say"].map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </FormField>

      <FormField label="Annual Household Income" required error={errors.annualIncome}>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <Input 
            {...register("annualIncome")} 
            className="pl-8 h-12 text-lg font-medium bg-gray-50/50 border-gray-200" 
            placeholder="0"
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1.5 ml-1">Enter numbers only, no commas.</p>
      </FormField>
    </div>
  );
};

const Step3 = () => {
  const { register, formState: { errors } } = useFormContext<RegistrationFormData>();
  return (
    <div className="space-y-6">
      <FormField label="Street Address" required error={errors.streetAddress}>
        <Input {...register("streetAddress")} className="h-11 bg-gray-50/50 border-gray-200" placeholder="123 Main St" />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="md:col-span-3">
          <FormField label="City" required error={errors.city}>
            <Input {...register("city")} className="h-11 bg-gray-50/50 border-gray-200" placeholder="New York" />
          </FormField>
        </div>
        <div className="md:col-span-1">
          <FormField label="State" required error={errors.state}>
             <Input {...register("state")} className="h-11 bg-gray-50/50 border-gray-200" placeholder="NY" />
          </FormField>
        </div>
        <div className="md:col-span-2">
          <FormField label="ZIP Code" required error={errors.zip}>
            <Input {...register("zip")} className="h-11 bg-gray-50/50 border-gray-200" placeholder="10001" maxLength={5} />
          </FormField>
        </div>
      </div>

      <FormField label="Contact Number" required error={errors.contactNumber}>
        <Input type="tel" {...register("contactNumber")} className="h-11 bg-gray-50/50 border-gray-200" placeholder="(555) 123-4567" />
      </FormField>
    </div>
  );
};

const Step4 = () => {
  const { register, control, formState: { errors } } = useFormContext<RegistrationFormData>();
  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <FormField label="Household Size" required error={errors.householdSize}>
        <Input 
          type="number" 
          min="1"
          {...register("householdSize")} 
          className="h-12 bg-gray-50/50 border-gray-200"
        />
      </FormField>

      <FormField label="Highest Level of Education" required error={errors.education}>
        <Controller
          control={control}
          name="education"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger className="h-12 bg-gray-50/50 border-gray-200">
                <SelectValue placeholder="Select education level" />
              </SelectTrigger>
              <SelectContent>
                {["None", "Primary", "Vocational", "High School/GED", "College", "Bachelor's Degree", "Trade School", "Other"].map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </FormField>

      <FormField label="Rural Area Status" required error={errors.ruralStatus}>
        <Controller
          control={control}
          name="ruralStatus"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} value={field.value} className="space-y-3">
              {["I live in a rural area", "I do not live in a rural area", "I choose not to respond"].map((opt) => (
                <label key={opt} className={cn(
                  "flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all",
                  field.value === opt ? "bg-primary/5 border-primary ring-1 ring-primary" : "bg-white border-gray-200 hover:border-primary/50"
                )}>
                  <RadioGroupItem value={opt} id={opt} />
                  <span className="text-sm font-medium text-gray-700">{opt}</span>
                </label>
              ))}
            </RadioGroup>
          )}
        />
      </FormField>

      <FormField label="English Proficiency" required error={errors.englishProficiency}>
        <Controller
          control={control}
          name="englishProficiency"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} value={field.value} className="grid grid-cols-2 gap-4">
              {["Yes, I'm fluent in English", "No, I'm not good with English"].map((opt) => (
                <label key={opt} className={cn(
                  "flex items-center justify-center p-4 rounded-xl border cursor-pointer text-center transition-all h-20",
                  field.value === opt ? "bg-primary/5 border-primary ring-1 ring-primary" : "bg-white border-gray-200 hover:border-primary/50"
                )}>
                  <RadioGroupItem value={opt} id={opt} className="sr-only" />
                  <span className="text-sm font-medium text-gray-700">{opt === "Yes, I'm fluent in English" ? "Fluent" : "Not Fluent"}</span>
                </label>
              ))}
            </RadioGroup>
          )}
        />
      </FormField>
    </div>
  );
};

const Step5 = () => {
  const { control, formState: { errors } } = useFormContext<RegistrationFormData>();
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FormField label="Are you a veteran?" required error={errors.veteran}>
          <Controller
            control={control}
            name="veteran"
            render={({ field }) => (
              <RadioGroup onValueChange={field.onChange} value={field.value} className="flex gap-4">
                {["Yes", "No"].map(opt => (
                  <label key={opt} className={cn(
                    "flex-1 flex items-center justify-center p-3 rounded-lg border cursor-pointer transition-all",
                    field.value === opt ? "bg-primary/5 border-primary text-primary font-medium" : "bg-white border-gray-200"
                  )}>
                    <RadioGroupItem value={opt} className="sr-only" />
                    <span>{opt}</span>
                  </label>
                ))}
              </RadioGroup>
            )}
          />
        </FormField>
        
        <FormField label="Active Military?" required error={errors.military}>
          <Controller
            control={control}
            name="military"
            render={({ field }) => (
              <RadioGroup onValueChange={field.onChange} value={field.value} className="flex gap-4">
                {["Yes", "No"].map(opt => (
                  <label key={opt} className={cn(
                    "flex-1 flex items-center justify-center p-3 rounded-lg border cursor-pointer transition-all",
                    field.value === opt ? "bg-primary/5 border-primary text-primary font-medium" : "bg-white border-gray-200"
                  )}>
                    <RadioGroupItem value={opt} className="sr-only" />
                    <span>{opt}</span>
                  </label>
                ))}
              </RadioGroup>
            )}
          />
        </FormField>
      </div>

      <FormField label="Race / Ethnicity" required error={errors.race}>
         <Controller
          control={control}
          name="race"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger className="h-12 bg-gray-50/50 border-gray-200">
                <SelectValue placeholder="Select your background" />
              </SelectTrigger>
              <SelectContent>
                {[
                  "African American", "White Non-Hispanic", "Hispanic", 
                  "American Indian/ Alaskan Native", "Hawaiian/Pacific Islander", 
                  "Other Multiple Race/ Non-Hispanic", "Choose not to respond"
                ].map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </FormField>

      <Separator className="my-6" />

      <FormField label="How did you hear about us?" className="space-y-3">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            "Agency", "Email", "Social Media", "Realtor", "Workshop", 
            "Friend/Relative", "Lender", "Mailer", "Seminar", "HUD", 
            "Walk-In", "Word of Mouth", "Other"
          ].map((source) => (
            <Controller
              key={source}
              control={control}
              name="referralSource"
              render={({ field }) => (
                <label className={cn(
                  "flex items-center space-x-2 p-3 rounded-lg border cursor-pointer transition-all text-sm",
                  field.value.includes(source) 
                    ? "bg-primary/5 border-primary text-primary" 
                    : "bg-white border-gray-200 hover:bg-gray-50"
                )}>
                  <Checkbox 
                    checked={field.value.includes(source)}
                    onCheckedChange={(checked) => {
                      if (checked) field.onChange([...field.value, source]);
                      else field.onChange(field.value.filter((v) => v !== source));
                    }}
                    className={cn(field.value.includes(source) ? "border-primary data-[state=checked]:bg-primary" : "")}
                  />
                  <span>{source}</span>
                </label>
              )}
            />
          ))}
        </div>
      </FormField>

      <FormField label="Select Workshop Date" required error={errors.workshopDate}>
        <Controller
          control={control}
          name="workshopDate"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} value={field.value} className="space-y-3">
              {["March 14 and 21, 2026", "April 11 and 18, 2026"].map((date) => (
                <label key={date} className={cn(
                  "flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all group",
                  field.value === date ? "bg-primary/5 border-primary shadow-sm" : "bg-white border-gray-200 hover:border-primary/50"
                )}>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value={date} id={date} className={cn(field.value === date ? "border-primary text-primary" : "")} />
                    <span className={cn("font-medium", field.value === date ? "text-primary" : "text-gray-700")}>{date}</span>
                  </div>
                  {field.value === date && <Check className="w-5 h-5 text-primary" />}
                </label>
              ))}
            </RadioGroup>
          )}
        />
      </FormField>
    </div>
  );
};

const Step6 = () => {
  const { control, formState: { errors } } = useFormContext<RegistrationFormData>();
  return (
    <div className="text-center py-4">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Home className="w-10 h-10 text-primary" />
      </div>
      
      <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Almost There!</h2>
      <p className="text-gray-600 max-w-lg mx-auto mb-8">
        Thank you for your interest in the IMPACCT Brooklyn First Time Home Buyer Program. Please review and accept the terms to complete your registration.
      </p>

      <Card className="text-left bg-gray-50/80 border-gray-200 shadow-none mb-8">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <div className="w-1 h-4 bg-primary rounded-full" />
            Privacy & Consent
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-sm text-gray-600 leading-relaxed">
            These programs are funded by Federal and State agencies, Private Funders and Individual Donors. We are required to collect demographic information in order to process your pre-registration. Information will be used solely to evaluate programs and the people to whom the program is serving. Personal information will never be shared and will be treated with strict confidentiality.
          </p>

          <div className="space-y-4 pt-2">
            <Controller
              control={control}
              name="consent"
              render={({ field }) => (
                <RadioGroup onValueChange={field.onChange} value={field.value} className="space-y-3">
                  <label className={cn(
                    "flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all",
                    field.value === "accept" ? "bg-white border-primary shadow-sm ring-1 ring-primary/20" : "bg-white border-gray-200 hover:bg-gray-50"
                  )}>
                    <RadioGroupItem value="accept" id="accept" />
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">I Accept the Terms</span>
                      <span className="text-xs text-gray-500">I agree to the privacy statement above</span>
                    </div>
                  </label>
                  
                  <label className={cn(
                    "flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all",
                    field.value === "reject" ? "bg-white border-destructive/50" : "bg-white border-gray-200 hover:bg-gray-50"
                  )}>
                    <RadioGroupItem value="reject" id="reject" />
                    <span className="font-medium text-gray-700">I Do Not Accept</span>
                  </label>
                </RadioGroup>
              )}
            />
            {errors.consent && <p className="text-sm text-red-500 font-medium text-center">{errors.consent.message}</p>}
          </div>
        </CardContent>
      </Card>
      
      <div className="bg-blue-50/80 p-4 rounded-xl text-sm text-blue-700 border border-blue-100">
        You will receive a workshop registration link 5-10 days before the session.
      </div>
    </div>
  );
};

export default function RegistrationForm() {
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  
  const form = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: {
      referralSource: [],
    }
  });

  const { handleSubmit, trigger, watch, formState: { isValid } } = form;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    switch (step) {
      case 1: fieldsToValidate = ["firstName", "lastName", "email", "dob", "coApplicantFirstName", "coApplicantLastName", "coApplicantDob", "coApplicantGender"]; break;
      case 2: fieldsToValidate = ["gender", "maritalStatus", "annualIncome"]; break;
      case 3: fieldsToValidate = ["streetAddress", "city", "state", "zip", "contactNumber"]; break;
      case 4: fieldsToValidate = ["householdSize", "education", "ruralStatus", "englishProficiency"]; break;
      case 5: fieldsToValidate = ["veteran", "military", "race", "referralSource", "workshopDate"]; break;
      case 6: fieldsToValidate = ["consent"]; break;
    }

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      if (step < TOTAL_STEPS) setStep(s => s + 1);
    } else {
      toast({
        title: "Check your information",
        description: "Please fill out all required fields to continue.",
        variant: "destructive",
      });
    }
  };

  const prevStep = () => { if (step > 1) setStep(s => s - 1); };

  const onSubmit = async (data: RegistrationFormData) => {
    // Check honeypot field
    if (data._honey) {
      console.warn("Spam submission prevented");
      toast({
        title: "Registration Complete",
        description: "We've received your information successfully.",
        className: "bg-primary text-primary-foreground border-none",
      });
      return;
    }

    // Prepare data payload for Make.com webhook
    const payload = {
      "ZIP": data.zip,
      "City": data.city,
      "Date": new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      "Email": data.email,
      "State": data.state,
      "Gender": data.gender,
      "Last Name": data.lastName,
      "First Name": data.firstName,
      "Your Race?": data.race,
      "Rural Status": data.ruralStatus,
      "Date of Birth": data.dob,
      "Contact Number": data.contactNumber,
      "Marital Status": data.maritalStatus,
      "Street Address": data.streetAddress,
      "Are you a veteran?": data.veteran,
      "Co-Applicant's DOB": data.coApplicantDob || "",
      "English Proficiency": data.englishProficiency,
      "Co-Applicant's Gender": data.coApplicantGender || "",
      "Co-Applicant Last Name": data.coApplicantLastName || "",
      "No Label field_cf17a04": (data.coApplicantFirstName || data.coApplicantLastName) ? "Yes" : "",
      "Annual Household Income": data.annualIncome,
      "Co-Applicant First Name": data.coApplicantFirstName || "",
      "Your Highest Level of Education": data.education,
      "Are you currently in the military?": data.military,
      "How Many People live in your household?": data.householdSize,
      "How did you hear about us? (check all that apply)": data.referralSource.join(", "),
      "On what date would you like to attend the workshop?": data.workshopDate
    };

    try {
      // Send data to webhook
      await fetch("https://hook.us2.make.com/oj3tblk9k0t7938wb65wf1a3viw2d58v", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      console.log("Form Data Submitted:", payload);
      
      toast({
        title: "Registration Complete",
        description: "We've received your information successfully.",
        className: "bg-primary text-primary-foreground border-none",
      });
    } catch (error) {
      console.error("Submission Error:", error);
      toast({
        title: "Submission Error",
        description: "There was a problem sending your registration. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-primary/20">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Modern Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 tracking-tight">
            Begin Your <span className="text-primary relative inline-block">
              Home Journey
              <svg className="absolute w-full h-2 bottom-1 left-0 text-primary/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Join our First Time Home Buyer Program. Complete the registration below to get started.
          </p>
        </div>

        <ProgressIndicator currentStep={step} />
        <MobileProgress currentStep={step} />

        {/* Main Card */}
        <Card className="border-0 shadow-2xl shadow-gray-200/50 bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden ring-1 ring-gray-100">
          <div className="h-2 bg-gradient-to-r from-primary/80 to-primary w-full" />
          <CardContent className="p-6 md:p-12">
            <FormProvider {...form}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="min-h-[400px]"
                  >
                    {step === 1 && <Step1 />}
                    {step === 2 && <Step2 />}
                    {step === 3 && <Step3 />}
                    {step === 4 && <Step4 />}
                    {step === 5 && <Step5 />}
                    {step === 6 && <Step6 />}
                  </motion.div>
                </AnimatePresence>

                <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-100">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={prevStep}
                    disabled={step === 1}
                    className={cn(
                      "text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full px-6",
                      step === 1 && "invisible"
                    )}
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                  </Button>

                  {step < 6 ? (
                    <Button 
                      type="button" 
                      onClick={nextStep}
                      className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95 text-base font-medium"
                    >
                      Next Step <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button 
                      type="submit" 
                      disabled={!isValid && watch("consent") !== "accept"}
                      className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 h-14 shadow-xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 text-lg font-bold"
                    >
                      Complete Registration
                    </Button>
                  )}
                </div>
              </form>
            </FormProvider>
          </CardContent>
        </Card>
        
        <p className="text-center text-xs text-gray-400 mt-8">
          © {new Date().getFullYear()} IMPACCT Brooklyn. All rights reserved.
        </p>
      </div>
    </div>
  );
}
