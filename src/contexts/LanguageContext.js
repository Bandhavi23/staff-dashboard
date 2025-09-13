import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  english: {
    // Language Selection
    selectLanguage: 'Select Language',
    continue: 'Continue',
    
    // Login/Signup
    staffLogin: 'Staff Login',
    staffSignup: 'Staff Signup',
    staffId: 'Staff ID',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    staffName: 'Staff Name',
    yearsOfExperience: 'Years of Experience',
    contactNo: 'Contact Number',
    department: 'Department',
    staffShift: 'Staff Shift',
    login: 'Login',
    signup: 'Signup',
    submit: 'Submit',
    alreadyHaveAccount: 'Already have an account? Login',
    dontHaveAccount: "Don't have an account? Signup",
    
    // Departments
    water: 'Water',
    road: 'Road',
    electricity: 'Electricity',
    sanitation: 'Sanitation',
    
    // Shifts
    morningShift: 'Morning Shift',
    nightShift: 'Night Shift',
    
    // Dashboard
    staffDashboard: 'Staff Dashboard',
    issuedWorks: 'Issued Works',
    completedWorks: 'Completed Works',
    profile: 'Profile',
    worksCompleted: 'Works Completed',
    aboutWorker: 'About Worker',
    signout: 'Sign Out',
    
    // Work Items
    issueDescription: 'Issue Description',
    location: 'Location',
    timeLimit: 'Time Limit',
    acceptWork: 'Accept Work',
    uploadImage: 'Upload Image',
    status: 'Status',
    completed: 'Completed',
    pending: 'Pending',
    inProgress: 'In Progress',
    
    // Messages
    loginSuccess: 'Login successful!',
    signupSuccess: 'Signup successful! Please login.',
    fillAllFields: 'Please fill all fields',
    passwordMismatch: 'Passwords do not match',
    workAccepted: 'Work accepted successfully!',
    workCompleted: 'Work marked as completed!',
  },
  
  telugu: {
    // Language Selection
    selectLanguage: 'భాష ఎంచుకోండి',
    continue: 'కొనసాగించు',
    
    // Login/Signup
    staffLogin: 'సిబ్బంది లాగిన్',
    staffSignup: 'సిబ్బంది సైన్అప్',
    staffId: 'సిబ్బంది ID',
    password: 'పాస్‌వర్డ్',
    confirmPassword: 'పాస్‌వర్డ్ నిర్ధారించండి',
    staffName: 'సిబ్బంది పేరు',
    yearsOfExperience: 'అనుభవ సంవత్సరాలు',
    contactNo: 'సంప్రదింపు నంబర్',
    department: 'విభాగం',
    staffShift: 'సిబ్బంది షిఫ్ట్',
    login: 'లాగిన్',
    signup: 'సైన్అప్',
    submit: 'సమర్పించు',
    alreadyHaveAccount: 'ఇప్పటికే ఖాతా ఉందా? లాగిన్',
    dontHaveAccount: 'ఖాతా లేదా? సైన్అప్',
    
    // Departments
    water: 'నీరు',
    road: 'రోడ్డు',
    electricity: 'విద్యుత్',
    sanitation: 'పరిశుభ్రత',
    
    // Shifts
    morningShift: 'ఉదయం షిఫ్ట్',
    nightShift: 'రాత్రి షిఫ్ట్',
    
    // Dashboard
    staffDashboard: 'సిబ్బంది డాష్‌బోర్డ్',
    issuedWorks: 'జారీ చేసిన పనులు',
    completedWorks: 'పూర్తి చేసిన పనులు',
    profile: 'ప్రొఫైల్',
    worksCompleted: 'పూర్తి చేసిన పనులు',
    aboutWorker: 'కార్మికుడి గురించి',
    signout: 'సైన్ అవుట్',
    
    // Work Items
    issueDescription: 'సమస్య వివరణ',
    location: 'స్థానం',
    timeLimit: 'సమయ పరిమితి',
    acceptWork: 'పని అంగీకరించు',
    uploadImage: 'చిత్రం అప్‌లోడ్ చేయండి',
    status: 'స్థితి',
    completed: 'పూర్తయింది',
    pending: 'పెండింగ్',
    inProgress: 'పురోగతిలో',
    
    // Messages
    loginSuccess: 'లాగిన్ విజయవంతం!',
    signupSuccess: 'సైన్అప్ విజయవంతం! దయచేసి లాగిన్ చేయండి.',
    fillAllFields: 'దయచేసి అన్ని ఫీల్డ్‌లను పూరించండి',
    passwordMismatch: 'పాస్‌వర్డ్‌లు సరిపోలలేదు',
    workAccepted: 'పని విజయవంతంగా అంగీకరించబడింది!',
    workCompleted: 'పని పూర్తయినట్లు గుర్తించబడింది!',
  },
  
  hindi: {
    // Language Selection
    selectLanguage: 'भाषा चुनें',
    continue: 'जारी रखें',
    
    // Login/Signup
    staffLogin: 'स्टाफ लॉगिन',
    staffSignup: 'स्टाफ साइनअप',
    staffId: 'स्टाफ ID',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    staffName: 'स्टाफ का नाम',
    yearsOfExperience: 'अनुभव के वर्ष',
    contactNo: 'संपर्क नंबर',
    department: 'विभाग',
    staffShift: 'स्टाफ शिफ्ट',
    login: 'लॉगिन',
    signup: 'साइनअप',
    submit: 'जमा करें',
    alreadyHaveAccount: 'पहले से खाता है? लॉगिन',
    dontHaveAccount: 'खाता नहीं है? साइनअप',
    
    // Departments
    water: 'पानी',
    road: 'सड़क',
    electricity: 'बिजली',
    sanitation: 'स्वच्छता',
    
    // Shifts
    morningShift: 'सुबह की शिफ्ट',
    nightShift: 'रात की शिफ्ट',
    
    // Dashboard
    staffDashboard: 'स्टाफ डैशबोर्ड',
    issuedWorks: 'जारी किए गए कार्य',
    completedWorks: 'पूर्ण किए गए कार्य',
    profile: 'प्रोफाइल',
    worksCompleted: 'पूर्ण किए गए कार्य',
    aboutWorker: 'कार्यकर्ता के बारे में',
    signout: 'साइन आउट',
    
    // Work Items
    issueDescription: 'समस्या विवरण',
    location: 'स्थान',
    timeLimit: 'समय सीमा',
    acceptWork: 'कार्य स्वीकार करें',
    uploadImage: 'छवि अपलोड करें',
    status: 'स्थिति',
    completed: 'पूर्ण',
    pending: 'लंबित',
    inProgress: 'प्रगति में',
    
    // Messages
    loginSuccess: 'लॉगिन सफल!',
    signupSuccess: 'साइनअप सफल! कृपया लॉगिन करें।',
    fillAllFields: 'कृपया सभी फील्ड भरें',
    passwordMismatch: 'पासवर्ड मेल नहीं खाते',
    workAccepted: 'कार्य सफलतापूर्वक स्वीकार किया गया!',
    workCompleted: 'कार्य पूर्ण के रूप में चिह्नित!',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('english');

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
