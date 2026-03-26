
import { DocumentCategory, DocumentType, FormField } from './types';

export const CATEGORIES: DocumentCategory[] = [
  {
    id: 'utility',
    title: 'Utility & Municipal',
    urduTitle: 'بجلی، پانی اور گیس',
    icon: 'Zap',
    description: 'WAPDA, Sui Gas, WASA related applications.'
  },
  {
    id: 'police',
    title: 'Police & Security',
    urduTitle: 'پولیس اور سیکیورٹی',
    icon: 'Shield',
    description: 'FIRs, Character Certificates, Tenant Registration.'
  },
  {
    id: 'admin',
    title: 'District Admin',
    urduTitle: 'ضلعی انتظامیہ',
    icon: 'Landmark',
    description: 'Birth, Death, Marriage, Divorce, Domicile.'
  },
  {
    id: 'academic',
    title: 'Academic & Jobs',
    urduTitle: 'تعلیم اور ملازمت',
    icon: 'GraduationCap',
    description: 'Scholarships, Migration, Job Applications.'
  },
  {
    id: 'legal',
    title: 'Legal & Affidavits',
    urduTitle: 'قانونی اور بیان حلفی',
    icon: 'Scale',
    description: 'Stamp paper formats, Agreements, Power of Attorney.'
  },
  {
    id: 'visa',
    title: 'Visa & Immigration',
    urduTitle: 'ویزا اور امیگریشن',
    icon: 'Plane',
    description: 'NOCs, Sponsorships, Cover Letters.'
  }
];

export const FORM_FIELDS_REGISTRY: Record<string, FormField> = {
  // Common
  fullName: { key: 'fullName', label: 'Full Name', urduLabel: 'پورا نام', placeholder: 'e.g., Muhammad Ali', urduPlaceholder: 'مثلاً: محمد علی', type: 'text' },
  cnic: { key: 'cnic', label: 'CNIC Number', urduLabel: 'شناختی کارڈ نمبر', placeholder: '35202-1234567-1', urduPlaceholder: '35202-1234567-1', type: 'text' },
  fatherName: { key: 'fatherName', label: 'Father/Husband Name', urduLabel: 'والد/شوہر کا نام', placeholder: 'e.g., Ahmed Khan', urduPlaceholder: 'مثلاً: احمد خان', type: 'text' },
  address: { key: 'address', label: 'Residential Address', urduLabel: 'موجودہ پتہ', placeholder: 'House #123, Street 4, Lahore', urduPlaceholder: 'مکان نمبر 123، گلی 4، لاہور', type: 'text' },
  recipientTitle: { key: 'recipientTitle', label: 'Recipient Designation', urduLabel: 'عہدہ وصول کنندہ', placeholder: 'e.g., The SHO / The XEN', urduPlaceholder: 'مثلاً: ایس ایچ او / ایکسیئن', type: 'text' },
  department: { key: 'department', label: 'Department Name', urduLabel: 'محکمہ کا نام', placeholder: 'e.g., WAPDA / Police Station Model Town', urduPlaceholder: 'مثلاً: واپڈا / تھانہ ماڈل ٹاؤن', type: 'text' },
  city: { key: 'city', label: 'City/District', urduLabel: 'شہر/ضلع', placeholder: 'e.g., Lahore', urduPlaceholder: 'مثلاً: لاہور', type: 'text' },
  incidentDate: { key: 'incidentDate', label: 'Incident Date', urduLabel: 'واقعہ کی تاریخ', placeholder: '', urduPlaceholder: '', type: 'date' },
  details: { key: 'details', label: 'Specific Details/Reason', urduLabel: 'تفصیلات/وجہ', placeholder: 'Describe the issue or request briefly...', urduPlaceholder: 'مسئلہ یا درخواست کی مختصر وضاحت کریں۔۔۔', type: 'textarea' },
  refNumber: { key: 'refNumber', label: 'Consumer/Ref Number', urduLabel: 'حوالہ/کنزیومر نمبر', placeholder: 'Reference ID from Bill', urduPlaceholder: 'بل سے حوالہ نمبر', type: 'text' },

  // Specific Dates
  birthDate: { key: 'birthDate', label: 'Date of Birth', urduLabel: 'تاریخ پیدائش', placeholder: '', urduPlaceholder: '', type: 'date' },
  deathDate: { key: 'deathDate', label: 'Date of Death', urduLabel: 'تاریخ وفات', placeholder: '', urduPlaceholder: '', type: 'date' },
  marriageDate: { key: 'marriageDate', label: 'Date of Marriage', urduLabel: 'تاریخ نکاح', placeholder: '', urduPlaceholder: '', type: 'date' },
  agreementDate: { key: 'agreementDate', label: 'Agreement Date', urduLabel: 'معاہدہ کی تاریخ', placeholder: '', urduPlaceholder: '', type: 'date' },
  joiningDate: { key: 'joiningDate', label: 'Joining Date', urduLabel: 'شمولیت کی تاریخ', placeholder: '', urduPlaceholder: '', type: 'date' },

  // Legal Parties & Details
  sellerName: { key: 'sellerName', label: 'Seller Name', urduLabel: 'فروخت کنندہ کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  sellerCnic: { key: 'sellerCnic', label: 'Seller CNIC', urduLabel: 'فروخت کنندہ کا شناختی کارڈ', placeholder: '35202-...', urduPlaceholder: '35202-...', type: 'text' },
  buyerName: { key: 'buyerName', label: 'Buyer Name', urduLabel: 'خریدار کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  buyerCnic: { key: 'buyerCnic', label: 'Buyer CNIC', urduLabel: 'خریدار کا شناختی کارڈ', placeholder: '35202-...', urduPlaceholder: '35202-...', type: 'text' },
  secondPartyName: { key: 'secondPartyName', label: 'Second Party Name', urduLabel: 'فریق دوئم کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  secondPartyCnic: { key: 'secondPartyCnic', label: 'Second Party CNIC', urduLabel: 'فریق دوئم کا شناختی کارڈ', placeholder: '35202-...', urduPlaceholder: '35202-...', type: 'text' },
  propertyDetails: { key: 'propertyDetails', label: 'Property/Vehicle Details', urduLabel: 'جائیداد/گاڑی کی تفصیل', placeholder: 'e.g., 5 Marla House at..., Honda Civic 2020 Reg...', urduPlaceholder: 'مثلاً: 5 مرلہ مکان واقع۔۔۔، ہونڈا سوک 2020۔۔۔', type: 'textarea' },
  saleAmount: { key: 'saleAmount', label: 'Sale Amount (PKR)', urduLabel: 'زر ثمن (قیمت)', placeholder: 'e.g., 5,000,000', urduPlaceholder: 'مثلاً: 50 لاکھ', type: 'text' },
  disownedName: { key: 'disownedName', label: 'Disowned Person Name', urduLabel: 'عاق شدہ کا نام', placeholder: 'Name of son/daughter', urduPlaceholder: 'بیٹے/بیٹی کا نام', type: 'text' },

  // Witnesses
  witness1Name: { key: 'witness1Name', label: 'Witness 1 Name', urduLabel: 'گواہ نمبر 1 کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  witness1Cnic: { key: 'witness1Cnic', label: 'Witness 1 CNIC', urduLabel: 'گواہ نمبر 1 کا شناختی کارڈ', placeholder: '35202-...', urduPlaceholder: '35202-...', type: 'text' },
  witness2Name: { key: 'witness2Name', label: 'Witness 2 Name', urduLabel: 'گواہ نمبر 2 کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  witness2Cnic: { key: 'witness2Cnic', label: 'Witness 2 CNIC', urduLabel: 'گواہ نمبر 2 کا شناختی کارڈ', placeholder: '35202-...', urduPlaceholder: '35202-...', type: 'text' },

  // Police & Security
  tenantName: { key: 'tenantName', label: 'Tenant Name', urduLabel: 'کرایہ دار کا نام', placeholder: 'e.g., Ali Raza', urduPlaceholder: 'مثلاً: علی رضا', type: 'text' },
  tenantCnic: { key: 'tenantCnic', label: 'Tenant CNIC', urduLabel: 'کرایہ دار کا شناختی کارڈ', placeholder: '35202-...', urduPlaceholder: '35202-...', type: 'text' },
  landlordName: { key: 'landlordName', label: 'Landlord Name', urduLabel: 'مالک مکان کا نام', placeholder: 'e.g., Umer Hayat', urduPlaceholder: 'مثلاً: عمر حیات', type: 'text' },
  employeeName: { key: 'employeeName', label: 'Employee Name', urduLabel: 'ملازم کا نام', placeholder: 'e.g., Rashid Minhas', urduPlaceholder: 'مثلاً: راشد منہاس', type: 'text' },
  employeeCnic: { key: 'employeeCnic', label: 'Employee CNIC', urduLabel: 'ملازم کا شناختی کارڈ', placeholder: '35202-...', urduPlaceholder: '35202-...', type: 'text' },
  firNumber: { key: 'firNumber', label: 'FIR Number', urduLabel: 'مقدمہ نمبر', placeholder: '123/24', urduPlaceholder: '123/24', type: 'text' },
  policeStation: { key: 'policeStation', label: 'Police Station', urduLabel: 'تھانہ', placeholder: 'Model Town', urduPlaceholder: 'ماڈل ٹاؤن', type: 'text' },
  vehicleRegNo: { key: 'vehicleRegNo', label: 'Vehicle Reg No', urduLabel: 'گاڑی کا نمبر', placeholder: 'LEA-1234', urduPlaceholder: 'LEA-1234', type: 'text' },
  chassisNo: { key: 'chassisNo', label: 'Chassis No', urduLabel: 'چیسز نمبر', placeholder: 'ABC123456', urduPlaceholder: 'ABC123456', type: 'text' },
  engineNo: { key: 'engineNo', label: 'Engine No', urduLabel: 'انجن نمبر', placeholder: 'XYZ789', urduPlaceholder: 'XYZ789', type: 'text' },
  itemLost: { key: 'itemLost', label: 'Lost Item', urduLabel: 'گمشدہ چیز', placeholder: 'e.g., iPhone 13, Wallet', urduPlaceholder: 'مثلاً: موبائل، پرس', type: 'text' },
  imei: { key: 'imei', label: 'IMEI (if mobile)', urduLabel: 'آئی ایم ای آئی', placeholder: '123456789012345', urduPlaceholder: '123456789012345', type: 'text' },

  // Utility
  currentReading: { key: 'currentReading', label: 'Current Meter Reading', urduLabel: 'موجودہ میٹر ریڈنگ', placeholder: '12345', urduPlaceholder: '12345', type: 'number' },
  oldOwnerName: { key: 'oldOwnerName', label: 'Old Owner Name', urduLabel: 'پرانے مالک کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  newOwnerName: { key: 'newOwnerName', label: 'New Owner Name', urduLabel: 'نئے مالک کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  totalAmount: { key: 'totalAmount', label: 'Total Amount', urduLabel: 'کل رقم', placeholder: '50000', urduPlaceholder: '50000', type: 'number' },
  currentLoad: { key: 'currentLoad', label: 'Current Load', urduLabel: 'موجودہ لوڈ', placeholder: '1kW', urduPlaceholder: '1kW', type: 'text' },
  requiredLoad: { key: 'requiredLoad', label: 'Required Load', urduLabel: 'مطلوبہ لوڈ', placeholder: '5kW', urduPlaceholder: '5kW', type: 'text' },
  appliances: { key: 'appliances', label: 'Appliances List', urduLabel: 'برقی آلات کی فہرست', placeholder: '2 ACs, 1 Motor...', urduPlaceholder: '2 اے سی، 1 موٹر...', type: 'text' },

  // Admin
  husbandName: { key: 'husbandName', label: 'Husband Name', urduLabel: 'شوہر کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  wifeName: { key: 'wifeName', label: 'Wife Name', urduLabel: 'بیوی کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  noticeDate: { key: 'noticeDate', label: 'Date of Notice', urduLabel: 'نوٹس کی تاریخ', placeholder: '', urduPlaceholder: '', type: 'date' },
  unionCouncil: { key: 'unionCouncil', label: 'Union Council', urduLabel: 'یونین کونسل', placeholder: 'UC-123', urduPlaceholder: 'UC-123', type: 'text' },
  grandfatherName: { key: 'grandfatherName', label: 'Grandfather Name', urduLabel: 'دادا کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  graveyardName: { key: 'graveyardName', label: 'Graveyard Name', urduLabel: 'قبرستان کا نام', placeholder: 'Miani Sahib', urduPlaceholder: 'میانی صاحب', type: 'text' },
  molviName: { key: 'molviName', label: 'Molvi/Nikah Khawan', urduLabel: 'مولوی/نکاح خواں', placeholder: 'Molvi Nazir Ahmed', urduPlaceholder: 'مولوی نذیر احمد', type: 'text' },

  // Academic
  studentName: { key: 'studentName', label: 'Student Name', urduLabel: 'طالب علم کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  classGrade: { key: 'classGrade', label: 'Class/Grade', urduLabel: 'جماعت', placeholder: '10th', urduPlaceholder: 'دہم', type: 'text' },
  rollNo: { key: 'rollNo', label: 'Roll Number', urduLabel: 'رول نمبر', placeholder: '123456', urduPlaceholder: '123456', type: 'text' },
  passingYear: { key: 'passingYear', label: 'Passing Year', urduLabel: 'پاس کرنے کا سال', placeholder: '2023', urduPlaceholder: '2023', type: 'number' },
  destinationBoard: { key: 'destinationBoard', label: 'Destination Board/Uni', urduLabel: 'منتقلی بورڈ/یونیورسٹی', placeholder: 'BISE Lahore', urduPlaceholder: 'لاہور بورڈ', type: 'text' },
  semester: { key: 'semester', label: 'Semester/Year', urduLabel: 'سمسٹر/سال', placeholder: '4th Semester', urduPlaceholder: 'چوتھا سمسٹر', type: 'text' },

  // Employment/Visa
  designation: { key: 'designation', label: 'Designation', urduLabel: 'عہدہ', placeholder: 'Manager', urduPlaceholder: 'منیجر', type: 'text' },
  salary: { key: 'salary', label: 'Monthly Salary', urduLabel: 'ماہانہ تنخواہ', placeholder: '50000', urduPlaceholder: '50000', type: 'number' },
  travelDates: { key: 'travelDates', label: 'Travel Dates', urduLabel: 'سفر کی تاریخیں', placeholder: '1st June - 15th June', urduPlaceholder: '1 جون - 15 جون', type: 'text' },
  visaPurpose: { key: 'visaPurpose', label: 'Purpose of Visit', urduLabel: 'سفر کا مقصد', placeholder: 'Tourism', urduPlaceholder: 'سیاحت', type: 'text' },
  
  // New Fields for expanded documents
  attorneyName: { key: 'attorneyName', label: 'Attorney Name', urduLabel: 'وکیل/مختار کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  attorneyCnic: { key: 'attorneyCnic', label: 'Attorney CNIC', urduLabel: 'وکیل/مختار کا شناختی کارڈ', placeholder: '35202-...', urduPlaceholder: '35202-...', type: 'text' },
  deceasedName: { key: 'deceasedName', label: 'Deceased Person Name', urduLabel: 'متوفی کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  inviterName: { key: 'inviterName', label: 'Inviter Name', urduLabel: 'دعوت دینے والے کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  inviterAddress: { key: 'inviterAddress', label: 'Inviter Address (Abroad)', urduLabel: 'دعوت دینے والے کا پتہ (بیرون ملک)', placeholder: 'Address in UK/USA/etc.', urduPlaceholder: 'بیرون ملک پتہ', type: 'text' },
  minorName: { key: 'minorName', label: 'Minor Name', urduLabel: 'نابالغ کا نام', placeholder: 'Name', urduPlaceholder: 'نام', type: 'text' },
  minorPassport: { key: 'minorPassport', label: 'Minor Passport No', urduLabel: 'نابالغ کا پاسپورٹ نمبر', placeholder: 'AB123456', urduPlaceholder: 'AB123456', type: 'text' },
};

export const DOCUMENTS: DocumentType[] = [
  // ==========================================
  // 1. Utility & Municipal
  // ==========================================
  {
    id: 'new-meter',
    categoryId: 'utility',
    title: 'New Meter Connection',
    urduTitle: 'نئے میٹر کی درخواست',
    description: 'Application for electricity, gas, or water connection (A&A Form context).',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'requiredLoad', 'details'],
    promptContext: 'Write an application for a new utility meter connection. Mention that the applicant has constructed a new house and fulfills all legal requirements. Include load requirement.'
  },
  {
    id: 'meter-repair',
    categoryId: 'utility',
    title: 'Meter Change/Repair',
    urduTitle: 'میٹر کی تبدیلی/مرمت',
    description: 'For burnt, stopped, or fast-running meters.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'refNumber', 'currentReading', 'incidentDate', 'details'],
    promptContext: 'Write an application to the SDO/XEN for the replacement or repair of a faulty meter. Mention the current reading, date fault noticed, and the specific issue (burnt/stopped/fast).'
  },
  {
    id: 'name-correction-bill',
    categoryId: 'utility',
    title: 'Correction of Name on Bill',
    urduTitle: 'بل پر نام کی درستگی',
    description: 'Change name after property purchase or inheritance.',
    requiredFields: ['recipientTitle', 'department', 'city', 'oldOwnerName', 'newOwnerName', 'fatherName', 'refNumber', 'address'],
    promptContext: 'Write an application for the change of name on the electricity/gas bill from the previous owner to the new owner (applicant) based on the sale deed or inheritance.'
  },
  {
    id: 'bill-installment',
    categoryId: 'utility',
    title: 'Bill Installment Request',
    urduTitle: 'بل کی اقساط',
    description: 'Request to pay a heavy bill in installments.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'refNumber', 'totalAmount', 'details'],
    promptContext: 'Write an application requesting to pay a heavy utility bill in installments due to financial constraints/medical emergency.'
  },
  {
    id: 'load-extension',
    categoryId: 'utility',
    title: 'Load Extension Application',
    urduTitle: 'لوڈ میں اضافہ',
    description: 'Upgrading from Single Phase to 3-Phase.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'refNumber', 'currentLoad', 'requiredLoad', 'appliances'],
    promptContext: 'Write an application for the extension of sanctioned load. Mention the addition of new appliances (ACs, etc.) requiring a load upgrade.'
  },
  {
    id: 'overbilling',
    categoryId: 'utility',
    title: 'Overbilling Complaint',
    urduTitle: 'زیادہ بل آنے کی شکایت',
    description: 'Complaint regarding wrong meter reading or excess billing.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'refNumber', 'address', 'details'],
    promptContext: 'Write a complaint letter about overbilling. Mention that the reading on the bill does not match the meter reading. Request a correction.'
  },

  // ==========================================
  // 2. Police & Security
  // ==========================================
  {
    id: 'character-cert',
    categoryId: 'police',
    title: 'Character Certificate Application',
    urduTitle: 'چال چلن سرٹیفکیٹ کی درخواست',
    description: 'Request for police character certificate for Visa/Job.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'visaPurpose'],
    promptContext: 'Write a formal application to the DPO/SSP for the issuance of a Police Character Certificate required for [Visa Purpose/Job]. State that the applicant has no criminal record.'
  },
  {
    id: 'tenant-registration',
    categoryId: 'police',
    title: 'Tenant Registration (Kiraya-dari)',
    urduTitle: 'کرایہ داری کا اندراج',
    description: 'Mandatory registration for landlords renting out property.',
    requiredFields: ['recipientTitle', 'policeStation', 'city', 'landlordName', 'tenantName', 'tenantCnic', 'address', 'agreementDate', 'details'],
    promptContext: 'Draft a Tenant Registration Form (Kiraya-dari) submission to the local Police Station. Include details of the landlord, tenant, and agreement date.'
  },
  {
    id: 'employee-registration',
    categoryId: 'police',
    title: 'Employee Registration',
    urduTitle: 'گھریلو ملازم کا اندراج',
    description: 'Registering maids, drivers, or guards with police.',
    requiredFields: ['recipientTitle', 'policeStation', 'city', 'fullName', 'fatherName', 'cnic', 'employeeName', 'employeeCnic', 'address', 'joiningDate', 'details'],
    promptContext: 'Draft an application for the registration of a domestic helper/employee at the local police station for security clearance purposes. Mention joining date.'
  },
  {
    id: 'fir-copy',
    categoryId: 'police',
    title: 'Copy of FIR Request',
    urduTitle: 'ایف آئی آر کی نقل',
    description: 'Requesting a certified copy of a previously registered FIR.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'firNumber', 'incidentDate', 'details'],
    promptContext: 'Write an application to the SHO requesting a certified copy of the FIR (First Information Report) No. [FIR Number] dated [Incident Date] for legal/insurance purposes.'
  },
  {
    id: 'vehicle-verification',
    categoryId: 'police',
    title: 'Vehicle Verification Request',
    urduTitle: 'گاڑی کی تصدیق',
    description: 'Checking if a used car is stolen or clear.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'vehicleRegNo', 'chassisNo', 'engineNo'],
    promptContext: 'Write an application to the Anti-Car Lifting Cell or Police for the verification of a vehicle to ensure it is not stolen or wanted in any criminal case.'
  },
  {
    id: 'loss-report',
    categoryId: 'police',
    title: 'Loss Report (Roznamcha)',
    urduTitle: 'گمشدگی کی رپورٹ',
    description: 'For lost Mobile, ID Card, or Wallet (Non-cognizable).',
    requiredFields: ['recipientTitle', 'policeStation', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'itemLost', 'incidentDate', 'imei', 'details'],
    promptContext: 'Draft an application for a Daily Diary (Roznamcha) entry regarding the loss of [Item Lost]. Mention that it was lost accidentally and is required for issuance of duplicate documents/SIM.'
  },
  {
    id: 'fir',
    categoryId: 'police',
    title: 'FIR Registration',
    urduTitle: 'ایف آئی آر کا اندراج',
    description: 'Application to register an FIR for theft or robbery.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'incidentDate', 'details'],
    promptContext: 'Write a formal application to the Station House Officer (SHO) for the registration of an FIR regarding a theft/robbery incident. Include details of stolen items.'
  },

  // ==========================================
  // 3. District Administration
  // ==========================================
  {
    id: 'birth-cert',
    categoryId: 'admin',
    title: 'Birth Certificate (Late Entry)',
    urduTitle: 'پیدائش کا سرٹیفکیٹ',
    description: 'Application for issuance/late entry of birth certificate.',
    requiredFields: ['recipientTitle', 'unionCouncil', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'birthDate', 'grandfatherName', 'details'],
    promptContext: 'Write an application to the Secretary Union Council for the registration and issuance of a Birth Certificate. Include date of birth and grandfather name. If late, mention reasons for delay.'
  },
  {
    id: 'death-cert',
    categoryId: 'admin',
    title: 'Death Certificate Application',
    urduTitle: 'موت کا سرٹیفکیٹ',
    description: 'Reporting a death to get the NADRA certificate.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'deathDate', 'graveyardName', 'details'],
    promptContext: 'Write an application for a death certificate, mentioning the reporting of death for NADRA certificate issuance. Include details of the deceased, date of death, and graveyard.'
  },
  {
    id: 'marriage-registration',
    categoryId: 'admin',
    title: 'Marriage Registration (Nikkah)',
    urduTitle: 'نکاح رجسٹریشن',
    description: 'Request for official computerised marriage certificate.',
    requiredFields: ['recipientTitle', 'department', 'city', 'husbandName', 'wifeName', 'marriageDate', 'molviName', 'details'],
    promptContext: 'Draft a formal application to the Secretary Union Council or relevant Department for the registration of marriage (Nikkah) and issuance of a Computerized Marriage Registration Certificate. Include date of marriage and name of Nikah Khawan.'
  },
  {
    id: 'divorce-cert',
    categoryId: 'admin',
    title: 'Divorce Effectiveness Cert',
    urduTitle: 'طلاق کا موثر سرٹیفکیٹ',
    description: 'Certificate needed after 90 days of divorce notice.',
    requiredFields: ['recipientTitle', 'unionCouncil', 'city', 'husbandName', 'wifeName', 'address', 'noticeDate'],
    promptContext: 'Write an application to the Chairman Arbitration Council / Union Council for the issuance of a Divorce Effectiveness Certificate confirming the divorce has become effective.'
  },
  {
    id: 'domicile',
    categoryId: 'admin',
    title: 'Domicile Application',
    urduTitle: 'ڈومیسائل کی درخواست',
    description: 'Cover letter for Domicile certificate issuance.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address'],
    promptContext: 'Write a formal application to the Deputy Commissioner for the issuance of a Domicile Certificate. Mention that all required documents are attached.'
  },

  // ==========================================
  // 4. Academic & Employment
  // ==========================================
  {
    id: 'school-leaving',
    categoryId: 'academic',
    title: 'School Leaving Certificate',
    urduTitle: 'سکول چھوڑنے کا سرٹیفکیٹ',
    description: 'Moving a child from one school to another.',
    requiredFields: ['recipientTitle', 'department', 'city', 'studentName', 'fatherName', 'cnic', 'address', 'classGrade', 'rollNo', 'details'],
    promptContext: 'Write an application to the Principal requesting the issuance of a School Leaving Certificate (SLC) as the student is moving to another city/school.'
  },
  {
    id: 'migration-cert',
    categoryId: 'academic',
    title: 'Board Migration Cert (NOC)',
    urduTitle: 'بورڈ مائیگریشن سرٹیفکیٹ',
    description: 'Moving from one Board to another.',
    requiredFields: ['recipientTitle', 'department', 'city', 'studentName', 'fatherName', 'cnic', 'address', 'rollNo', 'passingYear', 'destinationBoard'],
    promptContext: 'Write an application to the Secretary Board of Intermediate and Secondary Education (BISE) for the issuance of a Migration Certificate (NOC) to join [Destination Board].'
  },
  {
    id: 'degree-verification',
    categoryId: 'academic',
    title: 'Degree/Mark-sheet Verification',
    urduTitle: 'ڈگری/سند کی تصدیق',
    description: 'Verify documents for job or visa.',
    requiredFields: ['recipientTitle', 'department', 'city', 'studentName', 'fatherName', 'cnic', 'address', 'rollNo', 'passingYear', 'details'],
    promptContext: 'Write an application to the Controller of Examinations for the verification of Degree/Mark-sheet required for employment or higher studies.'
  },
  {
    id: 'bonafide-cert',
    categoryId: 'academic',
    title: 'Bonafide Student Certificate',
    urduTitle: 'بونافائیڈ سٹوڈنٹ سرٹیفکیٹ',
    description: 'Proof of being a student.',
    requiredFields: ['recipientTitle', 'department', 'city', 'studentName', 'fatherName', 'cnic', 'address', 'classGrade', 'semester'],
    promptContext: 'Write an application to the Principal/HOD requesting a Bonafide Student Certificate for the purpose of [Bus Pass/Bank Account/Scholarship].'
  },
  {
    id: 'fee-concession',
    categoryId: 'academic',
    title: 'Fee Concession',
    urduTitle: 'فیس معافی کی درخواست',
    description: 'Request for fee concession due to financial hardship.',
    requiredFields: ['recipientTitle', 'department', 'city', 'studentName', 'fatherName', 'cnic', 'address', 'classGrade', 'details'],
    promptContext: 'Write an application to the Principal requesting full or partial fee concession due to financial constraints/low income.'
  },
  {
    id: 'job-application',
    categoryId: 'academic',
    title: 'Govt Job Application',
    urduTitle: 'سرکاری ملازمت کی درخواست',
    description: 'Formal job application for BPS-01 to BPS-16.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'details'],
    promptContext: 'Write a formal job application for a vacant post. Highlight qualifications and request an interview opportunity.'
  },

  // ==========================================
  // 5. Legal & Affidavits
  // ==========================================
  {
    id: 'sale-agreement',
    categoryId: 'legal',
    title: 'Sale Agreement (Biana/Registry)',
    urduTitle: 'اقرار نامہ سودا (بیعانہ)',
    description: 'Stamp paper text for buying/selling property/vehicle.',
    requiredFields: ['sellerName', 'sellerCnic', 'buyerName', 'buyerCnic', 'propertyDetails', 'saleAmount', 'agreementDate', 'witness1Name', 'witness1Cnic', 'witness2Name', 'witness2Cnic'],
    promptContext: 'Draft a legal Sale Agreement (Iqrar Nama Biana) for the sale of property/vehicle formatted for Rs. 1200 Stamp Paper. Clearly state the total sale amount, advance payment, and transfer of possession. Explicitly include placeholders for Seller, Buyer, two Witnesses (Name/CNIC), and a dedicated section for Oath Commissioner / Notary Public attestation.'
  },
  {
    id: 'wasiat-nama',
    categoryId: 'legal',
    title: 'Will / Testament (Wasiat)',
    urduTitle: 'وصیت نامہ',
    description: 'Legal declaration of inheritance distribution.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'propertyDetails', 'details', 'witness1Name', 'witness1Cnic', 'witness2Name', 'witness2Cnic'],
    promptContext: 'Draft a legal Will (Wasiat Nama) formatted for Rs. 100 or Rs. 300 Stamp Paper. The testator declares that they are of sound mind and wishes to distribute their assets among heirs as detailed. Explicitly include placeholders for Testator signature, two Witnesses (Name/CNIC), and a dedicated section for Oath Commissioner / Notary Public attestation.'
  },
  {
    id: 'raza-mandi',
    categoryId: 'legal',
    title: 'Compromise Deed (Raza Mandi)',
    urduTitle: 'راضی نامہ / صلح نامہ',
    description: 'Agreement to settle disputes out of court.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'secondPartyName', 'secondPartyCnic', 'details', 'witness1Name', 'witness1Cnic', 'witness2Name', 'witness2Cnic'],
    promptContext: 'Draft a Compromise Deed (Sulah Nama / Raza Mandi) formatted for Rs. 100 or Rs. 300 Stamp Paper. Both parties agree to withdraw cases and live peacefully. State terms of settlement. Explicitly include placeholders for Party A, Party B, two Witnesses (Name/CNIC), and a dedicated section for Oath Commissioner / Notary Public attestation.'
  },
  {
    id: 'bezar-nama',
    categoryId: 'legal',
    title: 'Disinheritance Deed (Aaq Nama)',
    urduTitle: 'عاق نامہ / بیزار نامہ',
    description: 'Publicly disowning a disobedient family member.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'disownedName', 'details'],
    promptContext: 'Draft a Disinheritance Deed (Aaq Nama / Bezar Nama) formatted for Rs. 100 Stamp Paper. The deponent disowns their son/daughter due to disobedience and declares no responsibility for their debts or actions. Explicitly include placeholders for Deponent signature, two Witnesses (Name/CNIC), and a dedicated section for Oath Commissioner / Notary Public attestation.'
  },
  {
    id: 'hiba-nama',
    categoryId: 'legal',
    title: 'Gift Deed (Hiba Nama)',
    urduTitle: 'ہبہ نامہ',
    description: 'Legal document for gifting property to blood relative.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'recipientTitle', 'propertyDetails', 'witness1Name', 'witness1Cnic', 'witness2Name', 'witness2Cnic'],
    promptContext: 'Draft a Gift Deed (Hiba Nama) formatted for Rs. 1200 Stamp Paper. The donor gifts their property to a blood relative (Son/Daughter/Wife) out of love and affection without any exchange of money. Transfer possession immediately. Explicitly include placeholders for Donor, Donee, two Witnesses (Name/CNIC), and a dedicated section for Oath Commissioner / Notary Public attestation.'
  },
  {
    id: 'affidavit-name',
    categoryId: 'legal',
    title: 'Affidavit (Name Correction)',
    urduTitle: 'بیان حلفی (نام کی درستگی)',
    description: 'Stamp paper format for name correction.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'details'],
    promptContext: 'Draft a legal Affidavit (Hulf-nama) for name correction. The deponent declares that their correct name is [Name] but it was wrongly written in documents.'
  },
  {
    id: 'affidavit-unmarried',
    categoryId: 'legal',
    title: 'Affidavit of No Marriage',
    urduTitle: 'بیان حلفی (غیر شادی شدہ)',
    description: 'Unmarried certificate required for visas.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'witness1Name', 'witness1Cnic'],
    promptContext: 'Draft an Affidavit declaring that the deponent is single and has never been married. Often required for visa purposes. Include witness details.'
  },
  {
    id: 'affidavit-support',
    categoryId: 'legal',
    title: 'Affidavit of Support',
    urduTitle: 'بیان حلفی (مالی کفالت)',
    description: 'Financial guarantee for a student/relative.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'studentName', 'witness1Name', 'witness1Cnic', 'details'],
    promptContext: 'Draft an Affidavit of Financial Support where the sponsor guarantees to bear all educational and living expenses of the student/dependent. Include witness details.'
  },
  {
    id: 'affidavit-loss',
    categoryId: 'legal',
    title: 'Affidavit for Loss of Docs',
    urduTitle: 'بیان حلفی (گمشدگی کاغذات)',
    description: 'Sworn statement for lost Degree/CNIC.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'itemLost', 'details'],
    promptContext: 'Draft an Affidavit stating that the deponent has lost their original document [Item Lost] and despite best efforts, it could not be found.'
  },
  {
    id: 'rent-agreement',
    categoryId: 'legal',
    title: 'Rent Agreement',
    urduTitle: 'کرایہ نامہ',
    description: 'Standard residential rent agreement template.',
    requiredFields: ['landlordName', 'tenantName', 'address', 'agreementDate', 'witness1Name', 'witness1Cnic', 'witness2Name', 'witness2Cnic', 'details'],
    promptContext: 'Draft a standard Rent Agreement (Tenancy Agreement) formatted for Rs. 1200 Stamp Paper. Include Landlord, Tenant, Rent Amount, Duration, and standard clauses. Explicitly include placeholders for Landlord, Tenant, two Witnesses (Name/CNIC), and a dedicated section for Oath Commissioner / Notary Public attestation.'
  },
  {
    id: 'general-power-of-attorney',
    categoryId: 'legal',
    title: 'General Power of Attorney',
    urduTitle: 'مختار نامہ عام',
    description: 'Broad legal representation for property and legal matters.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'attorneyName', 'attorneyCnic', 'details', 'witness1Name', 'witness1Cnic', 'witness2Name', 'witness2Cnic'],
    promptContext: 'Draft a General Power of Attorney (Mukhtar-e-Aam) formatted for Stamp Paper. The principal appoints the attorney to manage all their affairs, including property, legal cases, and government dealings. Include standard legal clauses, witness sections, and attestation.'
  },
  {
    id: 'special-power-of-attorney',
    categoryId: 'legal',
    title: 'Special Power of Attorney',
    urduTitle: 'مختار نامہ خاص',
    description: 'Legal representation for a single specific task (e.g., selling a car).',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'attorneyName', 'attorneyCnic', 'details', 'witness1Name', 'witness1Cnic'],
    promptContext: 'Draft a Special Power of Attorney (Mukhtar-e-Khas) for a specific task mentioned in the details (e.g., selling a vehicle or property). The power is limited only to that specific act. Include witness sections.'
  },
  {
    id: 'succession-cert',
    categoryId: 'legal',
    title: 'Succession Certificate Application',
    urduTitle: 'جانشینی سرٹیفکیٹ کی درخواست',
    description: 'Application to DC/Court for legal heirs of a deceased person.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'deceasedName', 'deathDate', 'details'],
    promptContext: 'Write a formal application for a Succession Certificate (Warasat Nama). Mention the deceased person, date of death, and the list of legal heirs. State that the certificate is needed for bank accounts/property transfer.'
  },
  {
    id: 'affidavit-change-name',
    categoryId: 'legal',
    title: 'Affidavit (Change of Name)',
    urduTitle: 'بیان حلفی (تبدیلی نام)',
    description: 'For official name change in Gazette/NADRA.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'details'],
    promptContext: 'Draft an Affidavit for a complete change of name. The deponent declares they are changing their name from [Old Name] to [New Name] for all future purposes. Mention that this will be published in the Gazette.'
  },
  {
    id: 'indemnity-bond',
    categoryId: 'legal',
    title: 'Indemnity Bond',
    urduTitle: 'انڈیمنٹی بانڈ',
    description: 'Guarantee to compensate for any loss (common for govt. claims).',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'address', 'details', 'witness1Name', 'witness1Cnic', 'witness2Name', 'witness2Cnic'],
    promptContext: 'Draft an Indemnity Bond formatted for Stamp Paper. The deponent guarantees to indemnify the department/authority against any future claims or losses related to the request mentioned in the details.'
  },

  // ==========================================
  // 6. Visa & Immigration
  // ==========================================
  {
    id: 'noc-visa',
    categoryId: 'visa',
    title: 'NOC from Employer',
    urduTitle: 'این او سی برائے ویزا',
    description: 'Employer objection certificate for travel.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'designation', 'salary', 'travelDates', 'department', 'address'],
    promptContext: 'Draft a No Objection Certificate (NOC) from the employer stating that the employee [Name] has permission to travel abroad for [Purpose] and is expected to resume duty after leave.'
  },
  {
    id: 'visa-cover-letter',
    categoryId: 'visa',
    title: 'Visa Cover Letter (Tourist)',
    urduTitle: 'ویزا کور لیٹر (سیاحت)',
    description: 'Statement of purpose for tourist visa.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'visaPurpose', 'travelDates', 'details'],
    promptContext: 'Write a Cover Letter for a Tourist Visa Application. Explain the purpose of the visit, travel dates, and strong ties to Pakistan (job/family) to ensure return.'
  },
  {
    id: 'visa-cover-letter-business',
    categoryId: 'visa',
    title: 'Visa Cover Letter (Business)',
    urduTitle: 'ویزا کور لیٹر (کاروبار)',
    description: 'Professional travel context for business meetings.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'visaPurpose', 'travelDates', 'details'],
    promptContext: 'Write a professional Cover Letter for a Business Visa. Mention the company name, the nature of business meetings/conferences, and who will bear the expenses.'
  },
  {
    id: 'sponsorship',
    categoryId: 'visa',
    title: 'Sponsorship Letter',
    urduTitle: 'سپانسرشپ لیٹر',
    description: 'Sponsorship letter for family visit visa.',
    requiredFields: ['recipientTitle', 'department', 'city', 'fullName', 'fatherName', 'cnic', 'address', 'details'],
    promptContext: 'Write a Sponsorship Letter for a family visit visa. The sponsor accepts full financial responsibility for the visitor during their stay.'
  },
  {
    id: 'invitation-letter',
    categoryId: 'visa',
    title: 'Invitation Letter (Family Visit)',
    urduTitle: 'دعوت نامہ (فیملی وزٹ)',
    description: 'Inviting relatives from abroad to visit Pakistan or vice versa.',
    requiredFields: ['inviterName', 'inviterAddress', 'fullName', 'fatherName', 'cnic', 'address', 'travelDates', 'details'],
    promptContext: 'Write a formal Invitation Letter for a family visit. The inviter [Inviter Name] invites [Full Name] to visit them. Mention the relationship and duration of stay.'
  },
  {
    id: 'noc-minor-travel',
    categoryId: 'visa',
    title: 'NOC for Minor Travel',
    urduTitle: 'نابالغ کے سفر کا این او سی',
    description: 'Parental consent when a child travels with one parent.',
    requiredFields: ['fullName', 'fatherName', 'cnic', 'minorName', 'minorPassport', 'travelDates', 'details'],
    promptContext: 'Draft a No Objection Certificate (NOC) / Parental Consent letter for a minor traveling abroad. The non-traveling parent declares they have no objection to the child traveling with the other parent/guardian.'
  }
];
