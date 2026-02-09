# First Time Home Buyer Registration Form - Development Instructions

## Project Overview
Create a 6-step multi-page registration form for IMPACCT Brooklyn's First Time Home Buyer Program. The form must be fully self-contained HTML/CSS/JavaScript that can be dropped into an Elementor HTML widget and will submit data to Make.com via webhook.

---

## Technical Requirements

### 1. Technology Stack
- **Pure HTML5** - No external frameworks
- **Vanilla JavaScript** - No jQuery or other libraries
- **Inline CSS** - All styles must be in a `<style>` tag in the HTML
- **Single File** - Everything must be in one HTML file
- **No external dependencies** - Must work completely standalone

### 2. Webhook Integration
- **Webhook URL**: `https://hook.us2.make.com/oj3tblk9k0t7938wb65wf1a3viw2d58v`
- **Method**: POST
- **Content-Type**: application/json
- **Data Format**: JSON object with exact field names matching CSV header order (see Field Mapping section)

---

## Form Structure

### Progress Indicator
Create a 6-step progress indicator at the top of the form:
- Steps numbered 1 through 6
- Active step: Green background (#00844a), white text, rounded
- Inactive steps: White background, dark border, dark text
- Connected by horizontal gray lines

### Navigation Buttons
- **Step 1**: Only "Next" button (green, centered)
- **Steps 2-5**: "Previous" and "Next" buttons (green, centered, side by side)
- **Step 6**: "Previous" and "Send" buttons (green, centered, side by side)
- Button color: #00844a (green)
- Button hover: Darker green (#006837)
- White text, padding, rounded corners

---

## Step-by-Step Field Layout

### STEP 1: Personal Information & Co-Applicant
**Top Notice** (display on all steps):
```
After completing this form, you will receive a link to register for the next workshop 5-10 business days before the scheduled session.

Please note that the Zoom registration is unique to you and cannot be transferred or shared with others.
```

**Fields:**
1. **First Name** * (required)
   - Type: Text input
   - Placeholder: "First Name"
   - Two-column layout (left column)

2. **Last Name** * (required)
   - Type: Text input
   - Placeholder: "Last Name"
   - Two-column layout (right column)

3. **Email** * (required)
   - Type: Email input
   - Placeholder: "Email"
   - Validation: Must be valid email format
   - Two-column layout (left column)

4. **Date of Birth** * (required)
   - Type: Date input
   - Placeholder: "Date Of Birth"
   - Two-column layout (right column)

**Conditional Co-Applicant Section:**
Before co-applicant fields, add this text:
```
If you own or are looking to purchase a home with a co-applicant please fill out his/her information. If not leave it blank.
```

5. **Co-Applicant First Name** (optional - required if co-applicant exists)
   - Type: Text input
   - Placeholder: "Co-Applicant's First Name"
   - Two-column layout (left column)
   - Show only if user starts typing in any co-applicant field

6. **Co-Applicant Last Name** (optional - required if co-applicant exists)
   - Type: Text input
   - Placeholder: "Co-Applicant's First Name" [Note: Screenshot shows same placeholder]
   - Two-column layout (right column)

7. **Co-Applicant's DOB** (optional - required if co-applicant exists)
   - Type: Date input
   - Placeholder: "Co-Applicant's Date Of Birth"
   - Two-column layout (left column)

8. **Co-Applicant's Gender** (optional - required if co-applicant exists)
   - Type: Radio buttons
   - Options: Male, Female, Non-Conforming
   - Two-column layout (right column)

**Co-Applicant Logic:**
- Add a hidden checkbox field that tracks if co-applicant data exists
- If user enters ANY data in co-applicant fields, mark that co-applicant exists
- If co-applicant exists, all co-applicant fields become required
- Clear validation errors if user removes all co-applicant data

---

### STEP 2: Demographics & Income

**Fields:**
1. **Gender** * (required)
   - Type: Radio buttons (horizontal)
   - Options: Male, Female, Non-Conforming

2. **Marital Status** * (required)
   - Type: Radio buttons (vertical)
   - Options:
     - Married
     - Single
     - Separated
     - Divorced
     - Widowed
     - Domestic Partnership
     - Rather Not Say

3. **Annual Household Income** * (required)
   - Type: Number input
   - Placeholder: "Annual Income"
   - Full width
   - Format: Numbers only, no commas or dollar signs

---

### STEP 3: Address & Contact

**Fields:**
1. **Street Address** * (required)
   - Type: Text input
   - Placeholder: "Street Address"
   - Full width

2. **City** * (required)
   - Type: Text input
   - Placeholder: "City"
   - Three-column layout (left column, wider)

3. **State** * (required)
   - Type: Text input
   - Placeholder: "State"
   - Three-column layout (middle column, narrow)
   - Note: Consider making this a dropdown with US states

4. **ZIP** * (required)
   - Type: Text input
   - Placeholder: "ZIP"
   - Three-column layout (right column, medium)
   - Validation: 5 digits

5. **Contact Number** * (required)
   - Type: Tel input
   - Placeholder: "Contact Number"
   - Half width
   - Format: Allow flexible phone number entry

---

### STEP 4: Household & Education

**Fields:**
1. **How Many People live in your household?** * (required)
   - Type: Number input
   - Minimum: 1
   - Half width

2. **Your Highest Level of Education** * (required)
   - Type: Radio buttons (horizontal wrapping)
   - Options:
     - None
     - Primary
     - Vocational
     - High School/GED
     - College
     - Bachelor's Degree
     - Trade School
     - Other

3. **Rural Status** * (required)
   - Type: Radio buttons (vertical)
   - Options:
     - I live in a rural area
     - I do not live in a rural area
     - I choose not to respond

4. **English Proficiency** * (required)
   - Type: Radio buttons (vertical)
   - Options:
     - Yes, I'm fluent in English
     - No, I'm not good with English

---

### STEP 5: Military, Race & Workshop Date

**Fields:**
1. **Are you a veteran?** * (required)
   - Type: Radio buttons (vertical)
   - Options: Yes, No
   - Two-column layout (left column)

2. **Are you currently in the military?** * (required)
   - Type: Radio buttons (horizontal)
   - Options: Yes, No
   - Two-column layout (right column)

3. **Your Race?** * (required)
   - Type: Radio buttons (vertical)
   - Options:
     - African American
     - White Non-Hispanic
     - Hispanic
     - American Indian/ Alaskan Native
     - Hawaiian/Pacific Islander
     - Other Multiple Race/ Non-Hispanic
     - Choose not to respond

4. **How did you hear about us? (check all that apply)**
   - Type: Checkboxes (vertical)
   - Options:
     - Agency
     - Email
     - Social Media
     - Realtor
     - Workshop
     - Friend/Relative
     - Lender
     - Mailer
     - Seminar
     - HUD
     - Walk-In
     - Word of Mouth
     - Other
   - Note: Store selected values as comma-separated string

5. **On what date would you like to attend the workshop?**
   - Type: Radio buttons (vertical)
   - Options: Will vary by workshop schedule
   - Example: "March 14 and 21, 2026"
   - Note: Make this easily configurable for future dates

---

### STEP 6: Privacy Consent & Submission

**Content:**
Display large heading:
```
"Thank you for your interest in IMPACCT Brooklyn's First Time Home Buyer Program.
```

Then this text:
```
After completing this form, you will receive a link to register for the next workshop 5-10 business days before the scheduled session.

Please note that the Zoom registration is unique to you and cannot be transferred or shared with others.
```

**Privacy Statement:**
```
These programs are funded by Federal and State agencies, Private Funders and Individual Donors. We are required to collect demographic information in order to process your pre-registration. Information will be used solely to evaluate programs and the people to whom the program is serving. Personal information will never be shared and will be treated with strict confidentiality.
```

**Consent Field:**
- Type: Radio buttons (vertical)
- Options:
  - I accept
  - I do not accept
- Required to submit

**Validation:**
- User must select "I accept" to enable Send button
- If "I do not accept" is selected, show message: "You must accept the terms to submit the form"

---

## Field Mapping to CSV (EXACT ORDER)

**CRITICAL**: Data must be sent to Make in this exact order to match the CSV headers:

```javascript
{
  "ZIP": "",                              // Field from Step 3
  "City": "",                             // Field from Step 3
  "Date": "",                             // Current submission date (auto-generated)
  "Email": "",                            // Field from Step 1
  "State": "",                            // Field from Step 3
  "Gender": "",                           // Field from Step 2
  "Last Name": "",                        // Field from Step 1
  "First Name": "",                       // Field from Step 1
  "Your Race?": "",                       // Field from Step 5
  "Rural Status": "",                     // Field from Step 4
  "Date of Birth": "",                    // Field from Step 1
  "Contact Number": "",                   // Field from Step 3
  "Marital Status": "",                   // Field from Step 2
  "Street Address": "",                   // Field from Step 3
  "Are you a veteran?": "",               // Field from Step 5
  "Co-Applicant's DOB": "",               // Field from Step 1 (optional)
  "English Proficiency": "",              // Field from Step 4
  "Co-Applicant's Gender": "",            // Field from Step 1 (optional)
  "Co-Applicant Last Name": "",           // Field from Step 1 (optional)
  "No Label field_cf17a04": "",           // Hidden field - "Yes" if co-applicant exists, "" if not
  "Annual Household Income": "",          // Field from Step 2
  "Co-Applicant First Name": "",          // Field from Step 1 (optional)
  "Your Highest Level of Education": "",  // Field from Step 4
  "Are you currently in the military?": "", // Field from Step 5
  "How Many People live in your household?": "", // Field from Step 4
  "How did you hear about us? (check all that apply)": "", // Field from Step 5 (comma-separated)
  "On what date would you like to attend the workshop?": "" // Field from Step 5
}
```

**Important Notes:**
- "Date" field: Use current date in format "Month DD, YYYY" (e.g., "February 9, 2026")
- "No Label field_cf17a04": Set to "Yes" if any co-applicant data exists, otherwise empty string ""
- "How did you hear about us?": Combine multiple checkbox selections with commas (e.g., "Email, Social Media, Friend/Relative")
- Empty fields: Send as empty string "", never null or undefined

---

## Validation Requirements

### Per-Step Validation
Validate all required fields before allowing navigation to next step:

**Step 1:**
- First Name, Last Name, Email, Date of Birth are required
- Email must be valid format (contains @ and .)
- If ANY co-applicant field has data, ALL co-applicant fields become required

**Step 2:**
- Gender, Marital Status, Annual Household Income are required
- Annual Household Income must be numeric

**Step 3:**
- Street Address, City, State, ZIP, Contact Number are required
- ZIP must be 5 digits

**Step 4:**
- All fields required
- Household size must be at least 1

**Step 5:**
- Veteran status, Military status, Race are required
- Other fields are optional but should have defaults

**Step 6:**
- Must select "I accept" to submit

### Validation Display
- Show error messages in red below each invalid field
- Don't allow step progression until all required fields are valid
- On form submission, validate ALL steps again before sending

---

## JavaScript Functionality

### Core Functions Needed:

1. **Step Navigation**
```javascript
- showStep(stepNumber) - Display specified step, hide others
- nextStep() - Validate current step, move to next
- previousStep() - Move to previous step (no validation)
- updateProgressIndicator() - Update visual progress bar
```

2. **Co-Applicant Logic**
```javascript
- checkCoApplicantData() - Check if any co-applicant fields have data
- toggleCoApplicantRequired() - Make co-applicant fields required/optional
- clearCoApplicantErrors() - Remove validation errors if fields cleared
```

3. **Validation**
```javascript
- validateStep(stepNumber) - Validate all fields in a step
- validateEmail(email) - Check email format
- validateZIP(zip) - Check ZIP is 5 digits
- validatePhone(phone) - Basic phone validation
- showError(fieldId, message) - Display error message
- clearError(fieldId) - Remove error message
```

4. **Data Collection**
```javascript
- collectFormData() - Gather all form data in correct order
- formatDate() - Format current date as "Month DD, YYYY"
- getCheckboxValues(name) - Get comma-separated checkbox values
```

5. **Form Submission**
```javascript
- submitForm() - Validate all steps, collect data, send to webhook
- sendToMake(data) - POST JSON to Make webhook
- showThankYou() - Display success message
- showError() - Display submission error
```

---

## Styling Guidelines

### Color Scheme
- Primary Green: #00844a
- Hover Green: #006837
- Border Gray: #dddddd
- Text Gray: #666666
- Error Red: #dc3545
- White: #ffffff

### Typography
- Body Font: Arial, sans-serif
- Font Size: 16px base
- Label Font Weight: 500
- Heading Font Weight: 600

### Layout
- Maximum Width: 1200px
- Padding: 20px
- Field Margin: 15px bottom
- Border Radius: 4px for inputs and buttons
- Box Shadow: Light shadow for form container

### Responsive Design
- Stack two-column layouts on mobile (<768px)
- Full width fields on mobile
- Maintain readable font sizes
- Ensure buttons are easily tappable (min 44px height)

### Form Elements
- Input height: 45px
- Input padding: 12px
- Input border: 1px solid #dddddd
- Focus border: 2px solid #00844a
- Radio/Checkbox size: 18px
- Button height: 50px
- Button padding: 12px 30px

---

## After Submission

### Success Flow
1. Hide form
2. Show thank you message:
   ```
   Thank you for registering!
   
   You will receive a link to register for the next workshop 5-10 business days 
   before the scheduled session. Please check your email.
   
   If you have any questions, please contact IMPACCT Brooklyn.
   ```
3. Optional: Redirect to thank you page after 3 seconds

### Error Handling
If webhook submission fails:
1. Show error message: "There was an error submitting your form. Please try again or contact support."
2. Keep form data intact (don't clear fields)
3. Allow user to try submitting again
4. Log error to console for debugging

---

## Testing Checklist

Before delivery, test the following:

### Functionality
- [ ] All 6 steps display correctly
- [ ] Progress indicator updates properly
- [ ] Navigation between steps works
- [ ] Previous button goes back without validation
- [ ] Next button validates before proceeding
- [ ] Co-applicant fields appear/disappear correctly
- [ ] Co-applicant required validation works
- [ ] All field validations work
- [ ] Cannot submit without "I accept"
- [ ] Form data maps correctly to JSON
- [ ] Webhook receives data successfully
- [ ] Success message displays after submission

### Validation
- [ ] Email validation works
- [ ] ZIP code validation (5 digits)
- [ ] Phone number accepts valid formats
- [ ] Numeric fields only accept numbers
- [ ] Date fields work properly
- [ ] Radio button selection works
- [ ] Checkbox multiple selection works
- [ ] Error messages display correctly
- [ ] Error messages clear when fixed

### Visual
- [ ] Form displays correctly in Elementor
- [ ] Styling matches screenshots
- [ ] Progress indicator is visible
- [ ] All fields are properly aligned
- [ ] Buttons have correct colors
- [ ] Required asterisks (*) display
- [ ] Responsive design works on mobile
- [ ] Font sizes are readable
- [ ] Colors match brand

### Data
- [ ] All 27 fields map to CSV headers
- [ ] Field order matches CSV exactly
- [ ] Date auto-generates in correct format
- [ ] Co-applicant flag works correctly
- [ ] Multiple checkboxes combine correctly
- [ ] Empty fields send as empty strings
- [ ] JSON structure is valid

---

## Code Structure

The final deliverable should be structured as:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FTHB Registration</title>
    <style>
        /* All CSS styles here */
    </style>
</head>
<body>
    <div id="fthb-form-container">
        <!-- Progress Indicator -->
        <!-- Step 1 -->
        <!-- Step 2 -->
        <!-- Step 3 -->
        <!-- Step 4 -->
        <!-- Step 5 -->
        <!-- Step 6 -->
        <!-- Thank You Message (hidden initially) -->
    </div>

    <script>
        // All JavaScript here
        // - Global variables
        // - Step navigation functions
        // - Validation functions
        // - Data collection functions
        // - Webhook submission
        // - Event listeners
    </script>
</body>
</html>
```

---

## Additional Notes

1. **No External Resources**: Form must work without internet connection (except webhook call)
2. **Browser Compatibility**: Test in Chrome, Firefox, Safari, Edge
3. **Elementor Compatibility**: Ensure no conflicts with Elementor's CSS/JS
4. **Accessibility**: Include proper labels, ARIA attributes, keyboard navigation
5. **Performance**: Keep code lightweight, minimize repaints/reflows
6. **Security**: Sanitize inputs before sending (though Make handles this)
7. **Error Logging**: Console.log errors for debugging
8. **Comments**: Add comments explaining complex logic

---

## Webhook Submission Example

```javascript
async function submitForm() {
    // Collect all form data
    const formData = {
        "ZIP": document.getElementById('zip').value,
        "City": document.getElementById('city').value,
        "Date": formatCurrentDate(),
        // ... all other fields in exact order
    };

    try {
        const response = await fetch('https://hook.us2.make.com/oj3tblk9k0t7938wb65wf1a3viw2d58v', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            showThankYou();
        } else {
            showSubmissionError();
        }
    } catch (error) {
        console.error('Submission error:', error);
        showSubmissionError();
    }
}
```

---

## Questions for Clarification

Before starting development, please confirm:

1. Should the form clear after successful submission, or show thank you message?
2. Any specific workshop dates that should be hardcoded?
3. Should State be a dropdown or text input?
4. Any specific phone number format required (e.g., (555) 555-5555)?
5. Is there analytics tracking needed?
6. Should form data be saved to browser localStorage as user fills it out?

---

## Delivery Requirements

**Final deliverable must include:**
1. Complete HTML file with all code
2. Testing documentation showing all validations work
3. Screenshot of successful webhook test in Make
4. Instructions for adding to Elementor HTML widget
5. List of any assumptions made during development

---

This document provides complete specifications for building the IMPACCT Brooklyn First Time Home Buyer Registration Form. All field names, validation rules, styling, and functionality requirements are documented to ensure accurate replication of the existing form with improved co-applicant logic and reliable webhook integration.
