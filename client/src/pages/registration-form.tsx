import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { registrationSchema, type RegistrationFormData } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CalendarIcon, ChevronLeft, ChevronRight, Check, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const TOTAL_STEPS = 6;

// Progress Indicator Component
const ProgressIndicator = ({ currentStep }: { currentStep: number }) => {
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center relative">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10" />
        
        {Array.from({ length: TOTAL_STEPS }).map((_, idx) => {
          const stepNum = idx + 1;
          const isActive = stepNum === currentStep;
          const isCompleted = stepNum < currentStep;
          
          return (
            <div key={stepNum} className="flex flex-col items-center bg-white px-2">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2",
                  isActive
                    ? "bg-[#00844a] border-[#00844a] text-white scale-110 shadow-lg"
                    : isCompleted
                    ? "bg-[#00844a] border-[#00844a] text-white"
                    : "bg-white border-gray-300 text-gray-500"
                )}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : stepNum}
              </div>
              <span className={cn(
                "text-xs mt-2 font-medium absolute -bottom-6 w-20 text-center transition-colors",
                isActive ? "text-[#00844a]" : "text-gray-400"
              )}>
                Step {stepNum}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-6"></div> {/* Spacer for text */}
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

  const { control, handleSubmit, trigger, watch, formState: { errors, isValid } } = form;
  const formData = watch();

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    
    // Define fields to validate per step
    switch (step) {
      case 1:
        fieldsToValidate = ["firstName", "lastName", "email", "dob", "coApplicantFirstName", "coApplicantLastName", "coApplicantDob", "coApplicantGender"];
        break;
      case 2:
        fieldsToValidate = ["gender", "maritalStatus", "annualIncome"];
        break;
      case 3:
        fieldsToValidate = ["streetAddress", "city", "state", "zip", "contactNumber"];
        break;
      case 4:
        fieldsToValidate = ["householdSize", "education", "ruralStatus", "englishProficiency"];
        break;
      case 5:
        fieldsToValidate = ["veteran", "military", "race", "referralSource", "workshopDate"];
        break;
      case 6:
        fieldsToValidate = ["consent"];
        break;
    }

    const isStepValid = await trigger(fieldsToValidate);
    
    if (isStepValid) {
      if (step < TOTAL_STEPS) {
        setStep(s => s + 1);
      } else {
        // Final submit logic handled by handleSubmit
      }
    } else {
      toast({
        title: "Please fix the errors",
        description: "Some fields are missing or invalid.",
        variant: "destructive",
      });
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(s => s - 1);
  };

  const onSubmit = (data: RegistrationFormData) => {
    console.log("Form Data Submitted:", data);
    
    // Prepare data for "Make" format as requested
    const formattedData = {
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

    console.log("Formatted payload:", formattedData);

    toast({
      title: "Success!",
      description: "Your registration has been submitted successfully.",
      className: "bg-[#00844a] text-white border-none",
    });

    // In a real app, we would POST this to the webhook here
  };

  const Step1 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name <span className="text-red-500">*</span></Label>
          <Input id="firstName" {...form.register("firstName")} placeholder="First Name" data-testid="input-firstName" />
          {errors.firstName && <p className="text-sm text-red-500">{errors.firstName.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name <span className="text-red-500">*</span></Label>
          <Input id="lastName" {...form.register("lastName")} placeholder="Last Name" data-testid="input-lastName" />
          {errors.lastName && <p className="text-sm text-red-500">{errors.lastName.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
          <Input id="email" type="email" {...form.register("email")} placeholder="Email" data-testid="input-email" />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="dob">Date of Birth <span className="text-red-500">*</span></Label>
          <Input id="dob" type="date" {...form.register("dob")} data-testid="input-dob" />
          {errors.dob && <p className="text-sm text-red-500">{errors.dob.message}</p>}
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 mt-8">
        <h3 className="font-semibold text-lg text-gray-800 mb-2">Co-Applicant Information</h3>
        <p className="text-sm text-gray-500 mb-6">If you own or are looking to purchase a home with a co-applicant please fill out his/her information. If not leave it blank.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="coApplicantFirstName">Co-Applicant's First Name</Label>
            <Input id="coApplicantFirstName" {...form.register("coApplicantFirstName")} placeholder="Co-Applicant's First Name" data-testid="input-coApplicantFirstName" />
            {errors.coApplicantFirstName && <p className="text-sm text-red-500">{errors.coApplicantFirstName.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="coApplicantLastName">Co-Applicant's Last Name</Label>
            <Input id="coApplicantLastName" {...form.register("coApplicantLastName")} placeholder="Co-Applicant's Last Name" data-testid="input-coApplicantLastName" />
            {errors.coApplicantLastName && <p className="text-sm text-red-500">{errors.coApplicantLastName.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="coApplicantDob">Co-Applicant's Date of Birth</Label>
            <Input id="coApplicantDob" type="date" {...form.register("coApplicantDob")} data-testid="input-coApplicantDob" />
            {errors.coApplicantDob && <p className="text-sm text-red-500">{errors.coApplicantDob.message}</p>}
          </div>
          <div className="space-y-2">
            <Label>Co-Applicant's Gender</Label>
            <Controller
              control={control}
              name="coApplicantGender"
              render={({ field }) => (
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Male" id="co-male" />
                    <Label htmlFor="co-male">Male</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Female" id="co-female" />
                    <Label htmlFor="co-female">Female</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Non-Conforming" id="co-nc" />
                    <Label htmlFor="co-nc">Non-Conforming</Label>
                  </div>
                </RadioGroup>
              )}
            />
            {errors.coApplicantGender && <p className="text-sm text-red-500">{errors.coApplicantGender.message}</p>}
          </div>
        </div>
      </div>
    </div>
  );

  const Step2 = () => (
    <div className="space-y-8">
      <div className="space-y-4">
        <Label className="text-lg">Gender <span className="text-red-500">*</span></Label>
        <Controller
          control={control}
          name="gender"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Male" id="gender-male" />
                <Label htmlFor="gender-male">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Female" id="gender-female" />
                <Label htmlFor="gender-female">Female</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Non-Conforming" id="gender-nc" />
                <Label htmlFor="gender-nc">Non-Conforming</Label>
              </div>
            </RadioGroup>
          )}
        />
        {errors.gender && <p className="text-sm text-red-500">{errors.gender.message}</p>}
      </div>

      <div className="space-y-4">
        <Label className="text-lg">Marital Status <span className="text-red-500">*</span></Label>
        <Controller
          control={control}
          name="maritalStatus"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Married", "Single", "Separated", "Divorced", "Widowed", 
                "Domestic Partnership", "Rather Not Say"
              ].map((status) => (
                <div key={status} className="flex items-center space-x-2">
                  <RadioGroupItem value={status} id={`ms-${status}`} />
                  <Label htmlFor={`ms-${status}`}>{status}</Label>
                </div>
              ))}
            </RadioGroup>
          )}
        />
        {errors.maritalStatus && <p className="text-sm text-red-500">{errors.maritalStatus.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="annualIncome" className="text-lg">Annual Household Income <span className="text-red-500">*</span></Label>
        <Input 
          id="annualIncome" 
          type="number"
          {...form.register("annualIncome")} 
          placeholder="Annual Income (Numbers only)" 
          className="text-lg py-6"
          data-testid="input-annualIncome"
        />
        {errors.annualIncome && <p className="text-sm text-red-500">{errors.annualIncome.message}</p>}
      </div>
    </div>
  );

  const Step3 = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="streetAddress">Street Address <span className="text-red-500">*</span></Label>
        <Input id="streetAddress" {...form.register("streetAddress")} placeholder="Street Address" data-testid="input-streetAddress" />
        {errors.streetAddress && <p className="text-sm text-red-500">{errors.streetAddress.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2 md:col-span-1">
          <Label htmlFor="city">City <span className="text-red-500">*</span></Label>
          <Input id="city" {...form.register("city")} placeholder="City" data-testid="input-city" />
          {errors.city && <p className="text-sm text-red-500">{errors.city.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="state">State <span className="text-red-500">*</span></Label>
          <Controller
            control={control}
            name="state"
            render={({ field }) => (
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger>
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NY">New York</SelectItem>
                  <SelectItem value="NJ">New Jersey</SelectItem>
                  <SelectItem value="CT">Connecticut</SelectItem>
                  <SelectItem value="PA">Pennsylvania</SelectItem>
                  {/* Add more as needed */}
                </SelectContent>
              </Select>
            )}
          />
          {errors.state && <p className="text-sm text-red-500">{errors.state.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="zip">ZIP <span className="text-red-500">*</span></Label>
          <Input id="zip" {...form.register("zip")} placeholder="ZIP" maxLength={5} data-testid="input-zip" />
          {errors.zip && <p className="text-sm text-red-500">{errors.zip.message}</p>}
        </div>
      </div>

      <div className="space-y-2 md:w-1/2">
        <Label htmlFor="contactNumber">Contact Number <span className="text-red-500">*</span></Label>
        <Input id="contactNumber" type="tel" {...form.register("contactNumber")} placeholder="(555) 555-5555" data-testid="input-contactNumber" />
        {errors.contactNumber && <p className="text-sm text-red-500">{errors.contactNumber.message}</p>}
      </div>
    </div>
  );

  const Step4 = () => (
    <div className="space-y-8">
      <div className="space-y-2 md:w-1/2">
        <Label htmlFor="householdSize" className="text-lg">How Many People live in your household? <span className="text-red-500">*</span></Label>
        <Input 
          id="householdSize" 
          type="number" 
          min="1"
          {...form.register("householdSize")} 
          data-testid="input-householdSize"
        />
        {errors.householdSize && <p className="text-sm text-red-500">{errors.householdSize.message}</p>}
      </div>

      <div className="space-y-4">
        <Label className="text-lg">Your Highest Level of Education <span className="text-red-500">*</span></Label>
        <Controller
          control={control}
          name="education"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "None", "Primary", "Vocational", "High School/GED", 
                "College", "Bachelor's Degree", "Trade School", "Other"
              ].map((edu) => (
                <div key={edu} className="flex items-center space-x-2">
                  <RadioGroupItem value={edu} id={`edu-${edu}`} />
                  <Label htmlFor={`edu-${edu}`}>{edu}</Label>
                </div>
              ))}
            </RadioGroup>
          )}
        />
        {errors.education && <p className="text-sm text-red-500">{errors.education.message}</p>}
      </div>

      <div className="space-y-4">
        <Label className="text-lg">Rural Status <span className="text-red-500">*</span></Label>
        <Controller
          control={control}
          name="ruralStatus"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="I live in a rural area" id="rural-yes" />
                <Label htmlFor="rural-yes">I live in a rural area</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="I do not live in a rural area" id="rural-no" />
                <Label htmlFor="rural-no">I do not live in a rural area</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="I choose not to respond" id="rural-skip" />
                <Label htmlFor="rural-skip">I choose not to respond</Label>
              </div>
            </RadioGroup>
          )}
        />
        {errors.ruralStatus && <p className="text-sm text-red-500">{errors.ruralStatus.message}</p>}
      </div>

      <div className="space-y-4">
        <Label className="text-lg">English Proficiency <span className="text-red-500">*</span></Label>
        <Controller
          control={control}
          name="englishProficiency"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Yes, I'm fluent in English" id="eng-yes" />
                <Label htmlFor="eng-yes">Yes, I'm fluent in English</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="No, I'm not good with English" id="eng-no" />
                <Label htmlFor="eng-no">No, I'm not good with English</Label>
              </div>
            </RadioGroup>
          )}
        />
        {errors.englishProficiency && <p className="text-sm text-red-500">{errors.englishProficiency.message}</p>}
      </div>
    </div>
  );

  const Step5 = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className="text-lg">Are you a veteran? <span className="text-red-500">*</span></Label>
          <Controller
            control={control}
            name="veteran"
            render={({ field }) => (
              <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Yes" id="vet-yes" />
                  <Label htmlFor="vet-yes">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="No" id="vet-no" />
                  <Label htmlFor="vet-no">No</Label>
                </div>
              </RadioGroup>
            )}
          />
          {errors.veteran && <p className="text-sm text-red-500">{errors.veteran.message}</p>}
        </div>

        <div className="space-y-4">
          <Label className="text-lg">Are you currently in the military? <span className="text-red-500">*</span></Label>
          <Controller
            control={control}
            name="military"
            render={({ field }) => (
              <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Yes" id="mil-yes" />
                  <Label htmlFor="mil-yes">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="No" id="mil-no" />
                  <Label htmlFor="mil-no">No</Label>
                </div>
              </RadioGroup>
            )}
          />
          {errors.military && <p className="text-sm text-red-500">{errors.military.message}</p>}
        </div>
      </div>

      <div className="space-y-4">
        <Label className="text-lg">Your Race? <span className="text-red-500">*</span></Label>
        <Controller
          control={control}
          name="race"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
              {[
                "African American", "White Non-Hispanic", "Hispanic", 
                "American Indian/ Alaskan Native", "Hawaiian/Pacific Islander", 
                "Other Multiple Race/ Non-Hispanic", "Choose not to respond"
              ].map((race) => (
                <div key={race} className="flex items-center space-x-2">
                  <RadioGroupItem value={race} id={`race-${race}`} />
                  <Label htmlFor={`race-${race}`}>{race}</Label>
                </div>
              ))}
            </RadioGroup>
          )}
        />
        {errors.race && <p className="text-sm text-red-500">{errors.race.message}</p>}
      </div>

      <div className="space-y-4">
        <Label className="text-lg">How did you hear about us? (check all that apply)</Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            "Agency", "Email", "Social Media", "Realtor", "Workshop", 
            "Friend/Relative", "Lender", "Mailer", "Seminar", "HUD", 
            "Walk-In", "Word of Mouth", "Other"
          ].map((source) => (
            <div key={source} className="flex items-center space-x-2">
              <Controller
                control={control}
                name="referralSource"
                render={({ field }) => (
                  <Checkbox 
                    id={`source-${source}`} 
                    checked={field.value.includes(source)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        field.onChange([...field.value, source]);
                      } else {
                        field.onChange(field.value.filter((v) => v !== source));
                      }
                    }}
                  />
                )}
              />
              <Label htmlFor={`source-${source}`}>{source}</Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <Label className="text-lg">On what date would you like to attend the workshop? <span className="text-red-500">*</span></Label>
        <Controller
          control={control}
          name="workshopDate"
          render={({ field }) => (
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="March 14 and 21, 2026" id="date-1" />
                <Label htmlFor="date-1">March 14 and 21, 2026</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="April 11 and 18, 2026" id="date-2" />
                <Label htmlFor="date-2">April 11 and 18, 2026</Label>
              </div>
            </RadioGroup>
          )}
        />
        {errors.workshopDate && <p className="text-sm text-red-500">{errors.workshopDate.message}</p>}
      </div>
    </div>
  );

  const Step6 = () => (
    <div className="space-y-8 text-center">
      <div className="space-y-4 mb-8">
        <h2 className="text-2xl font-bold text-[#00844a]">Thank you for your interest in IMPACCT Brooklyn's First Time Home Buyer Program.</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          After completing this form, you will receive a link to register for the next workshop 5-10 business days before the scheduled session.
        </p>
        <p className="text-gray-600 max-w-2xl mx-auto font-medium">
          Please note that the Zoom registration is unique to you and cannot be transferred or shared with others.
        </p>
      </div>

      <Card className="bg-gray-50 border-gray-200 text-left">
        <CardContent className="p-6 space-y-4">
          <p className="text-sm text-gray-600 leading-relaxed">
            These programs are funded by Federal and State agencies, Private Funders and Individual Donors. We are required to collect demographic information in order to process your pre-registration. Information will be used solely to evaluate programs and the people to whom the program is serving. Personal information will never be shared and will be treated with strict confidentiality.
          </p>
          
          <div className="pt-4">
            <Controller
              control={control}
              name="consent"
              render={({ field }) => (
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="accept" id="consent-accept" />
                    <Label htmlFor="consent-accept" className="font-medium">I accept</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="reject" id="consent-reject" />
                    <Label htmlFor="consent-reject" className="font-medium">I do not accept</Label>
                  </div>
                </RadioGroup>
              )}
            />
            {errors.consent && <p className="text-sm text-red-500 mt-2">{errors.consent.message}</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Logo Area */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-full max-w-[200px] mb-6">
            {/* Placeholder for logo - using text for now or could generate an image */}
            <div className="bg-[#00844a] text-white p-4 text-center font-bold text-xl rounded">
              IMPACCT Brooklyn
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 text-center">First Time Home Buyer Registration</h1>
        </div>

        <ProgressIndicator currentStep={step} />

        <Card className="border-t-4 border-t-[#00844a] shadow-lg bg-white">
          <CardContent className="p-6 sm:p-10">
            {/* Top Notice - visible on all steps except maybe 6 where it's repeated differently */}
            {step < 6 && (
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded-r">
                <p className="text-sm text-blue-800">
                  After completing this form, you will receive a link to register for the next workshop 5-10 business days before the scheduled session.
                  <br />
                  <span className="font-semibold">Please note that the Zoom registration is unique to you and cannot be transferred or shared with others.</span>
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {step === 1 && <Step1 />}
                  {step === 2 && <Step2 />}
                  {step === 3 && <Step3 />}
                  {step === 4 && <Step4 />}
                  {step === 5 && <Step5 />}
                  {step === 6 && <Step6 />}
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-between mt-10 pt-6 border-t border-gray-100">
                {step > 1 ? (
                  <Button 
                    type="button" 
                    onClick={prevStep}
                    className="bg-[#00844a] hover:bg-[#006837] text-white min-w-[120px]"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" /> Previous
                  </Button>
                ) : <div></div>}

                {step < 6 ? (
                  <Button 
                    type="button" 
                    onClick={nextStep}
                    className="bg-[#00844a] hover:bg-[#006837] text-white min-w-[120px]"
                  >
                    Next <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    className="bg-[#00844a] hover:bg-[#006837] text-white min-w-[120px] font-bold text-lg px-8 py-6"
                    disabled={!isValid && watch("consent") !== "accept"}
                  >
                    Send Registration <CheckCircle2 className="w-5 h-5 ml-2" />
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
